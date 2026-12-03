#!/usr/bin/env python3
"""Regression checks for local-only HTML form demonstrations.

This intentionally uses only the Python standard library so it can run on a
clean GitHub Actions runner without installing project dependencies.
"""
from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parents[1]

REGISTRATION_PAGES = (
    "Full-Stack-Development/Prayag Gaikwad/Prayag Gaikwad CSS/Practice/12 Login Page 2- Creating Moments, Creating Memories.html",
    "Full-Stack-Development/Prayag Gaikwad/Prayag Gaikwad CSS/Practice/13 Login Page 3- Creating Moments, Creating Memories 2.html",
    "Full-Stack-Development/Prayag Gaikwad/Prayag Gaikwad CSS/Practice/14 Login Page 4.html",
)
INQUIRY_PAGES = (
    "Full-Stack-Development/Prayag Gaikwad/Prayag Gaikwad CSS/Learnings/443 CSS Vincent van Gogh Image- Starry Night.html",
    "Full-Stack-Development/Prayag Gaikwad/Prayag Gaikwad CSS/Learnings/452 CSS Nikola Tesla Image- Inventions.html",
)
NEWSLETTER_PAGE = (
    "Full-Stack-Development/Prayag Gaikwad/Prayag Gaikwad CSS/Projects/"
    "Intermediate Projects/Intermediate CSS HTML Programs/2 Creating an Email Newsletter.html"
)
NEWSLETTER_CSS = (
    "Full-Stack-Development/Prayag Gaikwad/Prayag Gaikwad CSS/Projects/"
    "Intermediate Projects/Intermediate CSS Files/2 Creating an Email Newsletter.css"
)

NETWORK_APIS = re.compile(
    r"\b(?:fetch\s*\(|XMLHttpRequest|sendBeacon\s*\(|WebSocket\s*\(|"
    r"EventSource\s*\(|axios\s*\.|\$\.ajax\s*\()",
    re.IGNORECASE,
)


class FormMarkup(HTMLParser):
    """Collect the forms, buttons, email inputs, and stylesheet links."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.forms: list[dict[str, str | None]] = []
        self.buttons: list[dict[str, str | None]] = []
        self.inputs: list[dict[str, str | None]] = []
        self.links: list[dict[str, str | None]] = []
        self.in_head = False
        self.style_in_head = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag == "head":
            self.in_head = True
        elif tag == "form":
            self.forms.append(values)
        elif tag == "button":
            self.buttons.append(values)
        elif tag == "input":
            self.inputs.append(values)
        elif tag == "link":
            self.links.append(values)
        elif tag == "style" and self.in_head:
            self.style_in_head = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "head":
            self.in_head = False


def require(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def read_page(relative_path: str) -> tuple[str, FormMarkup]:
    path = ROOT / relative_path
    require(path.is_file(), f"Missing expected file: {relative_path}")
    source = path.read_text(encoding="utf-8")
    parser = FormMarkup()
    parser.feed(source)
    parser.close()
    return source, parser


def assert_form_has_no_native_destination(path: str, expected_form_id: str) -> tuple[str, FormMarkup]:
    source, markup = read_page(path)
    matching = [form for form in markup.forms if form.get("id") == expected_form_id]
    require(len(matching) == 1, f"{path}: expected exactly one form with id={expected_form_id!r}")
    form = matching[0]
    require(not form.get("action"), f"{path}: form must not have a native action")
    require((form.get("method") or "").lower() != "post", f"{path}: native POST is forbidden")
    require(
        not NETWORK_APIS.search(source),
        f"{path}: network submission API found in a local-only form demo",
    )
    return source, markup


def assert_fail_closed_local_handler(
    path: str,
    expected_form_id: str,
    notice_terms: tuple[str, ...],
    confirmation_terms: tuple[str, ...],
) -> None:
    source, markup = assert_form_has_no_native_destination(path, expected_form_id)
    lowered = source.lower()

    for phrase in notice_terms:
        require(phrase.lower() in lowered, f"{path}: missing demo disclosure phrase {phrase!r}")

    submit_buttons = [
        button
        for button in markup.buttons
        if (button.get("type") or "").lower() == "submit"
    ]
    require(submit_buttons, f"{path}: no explicit submit button found")
    require(
        any("disabled" in button for button in submit_buttons),
        f"{path}: submit must start disabled in static HTML",
    )

    listener_index = source.find('addEventListener("submit"')
    if listener_index < 0:
        listener_index = source.find("addEventListener('submit'")
    require(listener_index >= 0, f"{path}: local submit handler is not registered")
    prevent_index = source.find("preventDefault()", listener_index)
    reset_index = source.find(".reset()", listener_index)
    enable_index = source.find(".disabled = false", listener_index)
    require(prevent_index > listener_index, f"{path}: submit handler must prevent native submission")
    require(reset_index > prevent_index, f"{path}: submit handler must clear entered values")
    require(enable_index > reset_index, f"{path}: submit button may only be enabled after handler setup")

    for phrase in confirmation_terms:
        require(phrase.lower() in lowered, f"{path}: missing accurate local-only confirmation {phrase!r}")


def test_registration_pages() -> None:
    for path in REGISTRATION_PAGES:
        assert_fail_closed_local_handler(
            path,
            "signup-form",
            ("Demo only:", "No account is created", "no credentials are sent"),
            ("No account was created", "no credentials were sent"),
        )


def test_inquiry_pages() -> None:
    for path in INQUIRY_PAGES:
        assert_fail_closed_local_handler(
            path,
            "commission-form",
            ("Demo only:", "does not send"),
            ("Nothing was sent or stored",),
        )


def test_newsletter_page() -> None:
    source, markup = assert_form_has_no_native_destination(NEWSLETTER_PAGE, "newsletter-form")
    lowered = source.lower()
    require("no subscription is created" in lowered, "Newsletter: missing no-subscription disclosure")
    require("no information is sent" in lowered, "Newsletter: missing no-send disclosure")
    require(
        any((item.get("type") or "").lower() == "email" for item in markup.inputs),
        "Newsletter: email field must use type=email",
    )
    subscribe_buttons = [
        button for button in markup.buttons
        if "subscribe" in " ".join(button.values()).lower()
    ]
    require(subscribe_buttons, "Newsletter: Subscribe control not found")
    require(
        any((button.get("type") or "").lower() == "button" and "disabled" in button for button in subscribe_buttons),
        "Newsletter: Subscribe must remain an inert disabled button",
    )
    stylesheet_links = [link.get("href") or "" for link in markup.links]
    require(
        "../Intermediate CSS Files/2 Creating an Email Newsletter.css" in stylesheet_links,
        "Newsletter: expected relative stylesheet path not found",
    )
    require(not re.search(r"[A-Za-z]:\\\\", source), "Newsletter: machine-specific Windows path remains")
    require(markup.style_in_head, "Newsletter: inline style block must be inside head")

    css_path = ROOT / NEWSLETTER_CSS
    require(css_path.is_file(), f"Newsletter stylesheet missing: {NEWSLETTER_CSS}")
    css = css_path.read_text(encoding="utf-8")
    require(
        re.search(r"input\s*\[\s*type\s*=\s*email\s*\]", css, re.IGNORECASE),
        "Newsletter CSS must style email inputs",
    )


def main() -> int:
    tests = (
        ("registration demos", test_registration_pages),
        ("inquiry demos", test_inquiry_pages),
        ("newsletter demo", test_newsletter_page),
    )
    failed = 0
    for label, test in tests:
        try:
            test()
            print(f"PASS: {label}")
        except AssertionError as error:
            failed += 1
            print(f"FAIL: {label}: {error}", file=sys.stderr)
    if failed:
        print(f"{failed} form-demo safety test group(s) failed.", file=sys.stderr)
        return 1
    print("All local-only form-demo safety checks passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
