{
    // Day-of-week switch statement using strict equality (===) matching on integer literals.
    // Convention used here: 1 = Sunday ... 7 = Saturday.
    const rawInput = prompt("Enter a day number (1 = Sunday, 2 = Monday ... 7 = Saturday):");

    let dayNumber;
    if (rawInput === null) {
        dayNumber = null;
    } else if (typeof rawInput === "string") {
        const cleaned = rawInput.trim();
        const num = cleaned === "" ? NaN : Number(cleaned);
        dayNumber = Number.isInteger(num) ? num : NaN;
    } else {
        dayNumber = NaN;
    }

    let dayName;
    switch (dayNumber) {
        case 1:
            dayName = "Sunday";
            break;
        case 2:
            dayName = "Monday";
            break;
        case 3:
            dayName = "Tuesday";
            break;
        case 4:
            dayName = "Wednesday";
            break;
        case 5:
            dayName = "Thursday";
            break;
        case 6:
            dayName = "Friday";
            break;
        case 7:
            dayName = "Saturday";
            break;
        case null:
            dayName = "Prompt Cancelled";
            break;
        default:
            dayName = "Invalid Day";
    }

    console.log(dayName);
}