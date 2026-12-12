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


ROOT = Path(__file__).resolve().parents[2]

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

# Strip JS line/block comments and HTML comments before checking JS behaviour.
JS_LINE_COMMENT = re.compile(r"//[^\n]*")
JS_BLOCK_COMMENT = re.compile(r"/\*.*?\*/", re.DOTALL)
HTML_COMMENT = re.compile(r"<!--.*?-->", re.DOTALL)
WHITESPACE_RUN = re.compile(r"\s+")


class FormMarkup(HTMLParser):
    """Collect the forms, buttons, email inputs, stylesheet links, and scripts."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.forms: list[dict[str, str | None]] = []
        self.buttons: list[dict[str, str | None]] = []
        self.inputs: list[dict[str, str | None]] = []
        self.links: list[dict[str, str | None]] = []
        self.scripts: list[str] = []
        self._script_chunks: list[str] = []
        self.in_script = False
        self.in_head = False
        self.style_in_head = False
        self.style_tags_total = 0
        self.style_tags_in_head = 0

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
        elif tag == "style":
            self.style_tags_total += 1
            if self.in_head:
                self.style_tags_in_head += 1
                self.style_in_head = True
        elif tag == "script":
            self.in_script = True
            self._script_chunks = []

    def handle_data(self, data: str) -> None:
        if self.in_script:
            self._script_chunks.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "head":
            self.in_head = False
        elif tag == "style":
            self.style_in_head = False
        elif tag == "script" and self.in_script:
            self.scripts.append("".join(self._script_chunks))
            self._script_chunks = []
            self.in_script = False


def require(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def normalize_text(value: str) -> str:
    return WHITESPACE_RUN.sub(" ", HTML_COMMENT.sub(" ", value)).strip().lower()


def strip_js_comments(script_text: str) -> str:
    without_block = JS_BLOCK_COMMENT.sub(" ", script_text)
    return JS_LINE_COMMENT.sub(" ", without_block)


def is_disabled_attr(attrs: dict[str, str | None]) -> bool:
    if "disabled" not in attrs:
        return False
    val = attrs["disabled"]
    # Boolean attribute in HTML (`disabled` or `disabled=""` or `disabled="disabled"`)
    return val is None or val.strip().lower() in ("", "disabled", "true")


def read_page(relative_path: str) -> tuple[str, FormMarkup]:
    path = ROOT / relative_path
    require(path.is_file(), f"Missing expected file: {relative_path}")
    source = path.read_text(encoding="utf-8")
    parser = FormMarkup()
    parser.feed(source)
    parser.close()
    return source, parser


def assert_form_has_no_native_destination(
    path: str, expected_form_id: str
) -> tuple[str, FormMarkup]:
    source, markup = read_page(path)
    matching = [form for form in markup.forms if form.get("id") == expected_form_id]
    require(
        len(matching) == 1,
        f"{path}: expected exactly one form with id={expected_form_id!r}",
    )
    form = matching[0]
    require(not form.get("action"), f"{path}: form must not have a native action")
    require(
        (form.get("method") or "").strip().lower() != "post",
        f"{path}: native POST is forbidden",
    )

    clean_scripts = "\n".join(strip_js_comments(s) for s in markup.scripts)
    require(
        not NETWORK_APIS.search(clean_scripts),
        f"{path}: network submission API found in inline script of a local-only form demo",
    )
    return source, markup


def _find_submit_handler_block(scripts: list[str]) -> str | None:
    listener_pattern = re.compile(
        r"""addEventListener\s*\(\s*["']submit["']\s*,\s*(?:async\s*)?\([^)]*\)\s*=>\s*\{"""
        r"""|addEventListener\s*\(\s*["']submit["']\s*,\s*(?:async\s*)?function\b[^{]*\{"""
    )
    for raw_script in scripts:
        script = strip_js_comments(raw_script)
        match = listener_pattern.search(script)
        if not match:
            continue
        brace_start = script.find("{", match.end() - 1)
        if brace_start < 0:
            continue
        depth = 0
        for idx in range(brace_start, len(script)):
            ch = script[idx]
            if ch == "{":
                depth += 1
            elif ch == "}":
                depth -= 1
                if depth == 0:
                    return script[brace_start + 1 : idx]
    return None


def assert_fail_closed_local_handler(
    path: str,
    expected_form_id: str,
    notice_terms: tuple[str, ...],
    confirmation_terms: tuple[str, ...],
) -> None:
    source, markup = assert_form_has_no_native_destination(path, expected_form_id)
    normalized_text = normalize_text(source)

    for phrase in notice_terms:
        require(
            normalize_text(phrase) in normalized_text,
            f"{path}: missing demo disclosure phrase {phrase!r}",
        )

    submit_buttons = [
        button
        for button in markup.buttons
        if (button.get("type") or "").strip().lower() == "submit"
    ]
    require(submit_buttons, f"{path}: no explicit submit button found")
    require(
        any(is_disabled_attr(button) for button in submit_buttons),
        f"{path}: submit button must start disabled in static HTML",
    )

    handler_body = _find_submit_handler_block(markup.scripts)
    require(handler_body is not None, f"{path}: local submit handler is not registered")

    prevent_match = re.search(r"\bpreventDefault\s*\(\s*\)", handler_body)
    reset_match = re.search(r"\.reset\s*\(\s*\)", handler_body)
    enable_match = re.search(r"\.disabled\s*=\s*false\b", handler_body)

    require(prevent_match is not None, f"{path}: submit handler must call preventDefault()")
    require(reset_match is not None, f"{path}: submit handler must call .reset()")
    require(
        reset_match.start() > prevent_match.start(),
        f"{path}: submit handler must reset form after preventDefault()",
    )
    if enable_match is not None:
        require(
            enable_match.start() > reset_match.start(),
            f"{path}: submit button must only be re-enabled after .reset()",
        )

    for phrase in confirmation_terms:
        require(
            normalize_text(phrase) in normalized_text,
            f"{path}: missing accurate local-only confirmation {phrase!r}",
        )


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
    source, markup = assert_form_has_no_native_destination(
        NEWSLETTER_PAGE, "newsletter-form"
    )
    normalized_text = normalize_text(source)
    require(
        "no subscription is created" in normalized_text,
        "Newsletter: missing no-subscription disclosure",
    )
    require(
        "no information is sent" in normalized_text,
        "Newsletter: missing no-send disclosure",
    )
    require(
        any((item.get("type") or "").strip().lower() == "email" for item in markup.inputs),
        "Newsletter: email field must use type=email",
    )
    subscribe_buttons = [
        button
        for button in markup.buttons
        if (button.get("type") or "").strip().lower() == "button"
        and is_disabled_attr(button)
    ]
    require(len(subscribe_buttons) == 1, "Newsletter: expected one inert disabled button")
    require(
        re.search(
            r"<button\b[^>]*>\s*Subscribe\s*</button>",
            HTML_COMMENT.sub(" ", source),
            re.IGNORECASE,
        ),
        "Newsletter: visible Subscribe label not found",
    )
    stylesheet_links = [(link.get("href") or "").strip() for link in markup.links]
    require(
        "../Intermediate CSS Files/2 Creating an Email Newsletter.css" in stylesheet_links,
        "Newsletter: expected relative stylesheet path not found",
    )
    require(markup.style_tags_total > 0, "Newsletter: inline style block not found")
    require(
        markup.style_tags_total == markup.style_tags_in_head,
        "Newsletter: every inline style block must be inside head",
    )

    css_path = ROOT / NEWSLETTER_CSS
    require(css_path.is_file(), f"Newsletter stylesheet missing: {NEWSLETTER_CSS}")
    css = css_path.read_text(encoding="utf-8")
    require(
        re.search(
            r"""input\s*\[\s*type\s*=\s*["']?email["']?\s*\]""",
            css,
            re.IGNORECASE,
        ),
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