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
            console.log("Starting game...");
            break;
        case 2:
            console.log("Opening settings...");
            break;
        case 3:
            console.log("Game v1.0 - About");
            break;
        case 4:
            alert("Exiting game...");
            break;
        case null:
            console.log("Menu cancelled.");
            break;
        default:
            console.log("Invalid choice. Please enter a number from 1 to 4.");
    }
}