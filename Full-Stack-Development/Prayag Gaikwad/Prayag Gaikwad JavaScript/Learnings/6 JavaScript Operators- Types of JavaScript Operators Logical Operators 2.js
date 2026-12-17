// ==========================================
// 1. && (Logical AND)
// ==========================================

// Example 1: "Aarav" && "Dashboard Ready"
// Step 1: Evaluate left side ("Aarav"). Non-empty strings are truthy in JavaScript.
// Step 2: Since "Aarav" is truthy, evaluate and return the right side ("Dashboard Ready").
console.log("Aarav" && "Dashboard Ready"); // Output: Dashboard Ready

// Example 2: "" && "Dashboard Ready"
// Step 1: Evaluate left side (""). Empty string is falsy in JavaScript.
// Step 2: Stop early (short-circuit) and return "" without evaluating "Dashboard Ready".
console.log("" && "Dashboard Ready"); // Output: ""


// ==========================================
// 2. || (Logical OR)
// ==========================================

// Example 1: "" || "Guest User"
// Step 1: Evaluate left side (""). Empty string is falsy, so || cannot stop here.
// Step 2: Evaluate and return the right side ("Guest User").
console.log("" || "Guest User"); // Output: Guest User

// Example 2: "UPI" || "Card"
// Step 1: Evaluate left side ("UPI"). Non-empty string is truthy.
// Step 2: Stop early (short-circuit) and return "UPI" without checking "Card".
console.log("UPI" || "Card"); // Output: UPI


// ==========================================
// 3. ! (Logical NOT)
// ==========================================

// Example 1: !""
// Step 1: Check truthiness of empty search query "" -> falsy.
// Step 2: Flip boolean value with ! -> true (meaning "search box is empty").
console.log(!""); // Output: true

// Example 2: !"Priya"
// Step 1: Check truthiness of non-empty name "Priya" -> truthy.
// Step 2: Flip boolean value with ! -> false.
console.log(!"Priya"); // Output: false


// ==========================================
// 4. ?? (Nullish Coalescing)
// ==========================================

// Example 1: "" ?? "Default Bio"
// Step 1: Check if left side ("") is null or undefined -> false ("" is a deliberate empty string, not nullish).
// Step 2: Keep and return ""; ignore fallback "Default Bio".
console.log("" ?? "Default Bio"); // Output: ""

// Example 2: null ?? "Mumbai"
// Step 1: Check if left side (null) is null or undefined -> true.
// Step 2: Fall back to and return "Mumbai".
console.log(null ?? "Mumbai"); // Output: Mumbai

// Example 3: undefined ?? "Light Theme"
// Step 1: Check if left side (undefined) is null or undefined -> true.
// Step 2: Fall back to and return "Light Theme".
console.log(undefined ?? "Light Theme"); // Output: Light Theme


// ==========================================
// 5. &&=, ||=, ??= (Logical Assignment)
// ==========================================

// Example 1: nickname ||= "Anonymous"
// Step 1: Start with nickname = "" (falsy).
// Step 2: Because nickname is falsy, ||= assigns "Anonymous" to nickname.
let nickname = "";
nickname ||= "Anonymous";
console.log("||=:", nickname); // Output: ||= : Anonymous

// Example 2: deliveryNote ??= "Leave at gate"
// Step 1: Start with deliveryNote = "" (not null or undefined).
// Step 2: Because deliveryNote is not nullish, ??= does not overwrite it; stays "".
let deliveryNote = "";
deliveryNote ??= "Leave at gate";
console.log("??=:", deliveryNote); // Output: ??= : ""

// Example 3: sessionStatus &&= "Verified"
// Step 1: Start with sessionStatus = "Logged In" (truthy).
// Step 2: Because sessionStatus is truthy, &&= updates sessionStatus to "Verified".
let sessionStatus = "Logged In";
sessionStatus &&= "Verified";
console.log("&&=:", sessionStatus); // Output: &&= : Verified


// ==========================================
// 6. Short-Circuiting (&& and ||)
// ==========================================

// Example 1: "" && (statusBanner = "VIP Offer Active")
// Step 1: statusBanner starts as "Standard Plan".
// Step 2: Left side is "" (falsy), so && skips (statusBanner = "VIP Offer Active").
// Step 3: statusBanner remains "Standard Plan".
let statusBanner = "Standard Plan";
"" && (statusBanner = "VIP Offer Active");
console.log("Status banner:", statusBanner); // Output: Status banner: Standard Plan

// Example 2: "" || null || "Bengaluru Hub"
// Step 1: First operand "" is falsy -> move to next operand.
// Step 2: Second operand null is falsy -> move to next operand.
// Step 3: "Bengaluru Hub" is truthy (and last) -> assign "Bengaluru Hub" to selectedHub.
const selectedHub = "" || null || "Bengaluru Hub";
console.log("Selected hub:", selectedHub); // Output: Selected hub: Bengaluru Hub


// ==========================================
// 7. !! (Double NOT Boolean Conversion)
// ==========================================

// Example 1: !!"orders@shop.in"
// Step 1: Inner !"orders@shop.in" coerces truthy email string to false.
// Step 2: Outer ! flips false to strict boolean true (has email).
console.log(!!"orders@shop.in"); // Output: true

// Example 2: !!""
// Step 1: Inner !"" coerces falsy empty coupon code to true.
// Step 2: Outer ! flips true to strict boolean false (no coupon code).
console.log(!!""); // Output: false


// ==========================================
// 8 & 9. Short-Circuiting Helper Functions
// ==========================================

let apiCalls = 0;
function fetchWelcomeCoupon() {
    // Runs only when called: increments apiCalls by 1 and returns "WELCOME50".
    apiCalls += 1;
    return "WELCOME50";
}

// Step A: "" is falsy -> && skips fetchWelcomeCoupon(). Result is "", apiCalls stays 0.
console.log("" && fetchWelcomeCoupon()); // Output: ""

// Step B: "NewUser" is truthy -> && calls fetchWelcomeCoupon(). Result is "WELCOME50", apiCalls becomes 1.
console.log("NewUser" && fetchWelcomeCoupon()); // Output: WELCOME50

// Step C: "SAVE20" is truthy -> || skips fetchWelcomeCoupon(). Result is "SAVE20", apiCalls stays 1.
console.log("SAVE20" || fetchWelcomeCoupon()); // Output: SAVE20

// Step D: "" is not null/undefined -> ?? skips fetchWelcomeCoupon(). Result is "", apiCalls stays 1.
console.log("" ?? fetchWelcomeCoupon()); // Output: ""

// Step E: null is nullish -> ?? calls fetchWelcomeCoupon(). Result is "WELCOME50", apiCalls becomes 2.
console.log(null ?? fetchWelcomeCoupon()); // Output: WELCOME50

// Step F: Prints total times fetchWelcomeCoupon() actually executed (2).
console.log("Total API helper calls:", apiCalls); // Output: Total API helper calls: 2