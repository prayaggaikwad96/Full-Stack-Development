const role = "editor";
const action = "publish";

switch (role) {
    case "admin":
        console.log("Admin access granted for:", action);
        break;

    case "editor":
        switch (action) {
            case "draft":
            case "edit":
                console.log("Editor can create or update content.");
                break;
            case "publish":
                console.log("Editor submitted content for review.");
                break;
            default:
                console.log("Editor cannot perform this action.");
                break;
        }
        break; // Exits the outer `case "editor"`

    case "viewer":
        console.log("Viewer has read-only access.");
        break;

    default:
        console.log("Unknown role.");
        break;
}