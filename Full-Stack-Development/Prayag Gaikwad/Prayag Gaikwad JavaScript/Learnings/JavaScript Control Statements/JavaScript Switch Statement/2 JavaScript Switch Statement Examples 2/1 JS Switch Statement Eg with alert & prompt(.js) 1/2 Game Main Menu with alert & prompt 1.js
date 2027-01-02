{
    // Game main menu switch with integer-validated prompt input.
    // Menu-driven switch statement using strict equality (===) matching on integer literals.
    const rawInput = prompt("1) Play\n2) Settings\n3) About\n4) Exit\n\nEnter Your Choice:");

    let opt;
    if (rawInput === null) {
        opt = null;
    } else {
        const cleaned = rawInput.trim();
        const num = cleaned === "" ? NaN : Number(cleaned);
        opt = Number.isInteger(num) ? num : NaN;
    }

    switch (opt) {
        case 1:
            alert("Starting game...");
            break;
        case 2:
            alert("Opening settings...");
            break;
        case 3:
            alert("Game v1.0 - About");
            break;
        case 4:
            alert("Exiting game...");
            break;
        case null:
            alert("Menu cancelled.");
            break;
        default:
            alert("Invalid choice. Please enter a number from 1 to 4.");
    }
}