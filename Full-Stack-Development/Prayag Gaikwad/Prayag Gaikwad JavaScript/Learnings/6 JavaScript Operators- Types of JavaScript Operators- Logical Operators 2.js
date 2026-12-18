// ==========================================
// 4. Nullish Coalescing (??) — 2 Number Examples
// ==========================================

// Example 1: Left side is 0 (not null or undefined), so ?? keeps 0 unlike ||
const deliveryFee = 0;
const standardFee = 40;
console.log(deliveryFee ?? standardFee); // 0 — 0 is not nullish, so 0 is kept

// Example 2: Left side is null, so ?? falls back to the right-hand number
const savedQuantity = null;
const fallbackQuantity = 1;
console.log(savedQuantity ?? fallbackQuantity); // 1 — null is nullish, so 1 is returned


// ==========================================
// 5. Logical AND Assignment (&&=) — 2 Number Examples
// ==========================================

// Example 1: Left value is non-zero (truthy), so it updates to the right-hand number
let activeBonus = 100;
activeBonus &&= 250;
console.log(activeBonus); // 250 — 100 is truthy, so activeBonus becomes 250

// Example 2: Left value is 0 (falsy), so it stays 0
let remainingCredits = 0;
remainingCredits &&= 50;
console.log(remainingCredits); // 0 — 0 is falsy, so remainingCredits stays 0


// ==========================================
// 6. Logical OR Assignment (||=) — 2 Number Examples
// ==========================================

// Example 1: Left value is 0 (falsy), so it assigns the right-hand number
let minOrderAmount = 0;
minOrderAmount ||= 199;
console.log(minOrderAmount); // 199 — 0 is falsy, so minOrderAmount becomes 199

// Example 2: Left value is non-zero (truthy), so it keeps its existing number
let maxRetries = 3;
maxRetries ||= 5;
console.log(maxRetries); // 3 — 3 is truthy, so maxRetries stays 3


// ==========================================
// 7. Nullish Coalescing Assignment (??=) — 2 Number Examples
// ==========================================

// Example 1: Left value is 0 (not nullish), so ??= leaves it unchanged
let rewardPoints = 0;
rewardPoints ??= 20;
console.log(rewardPoints); // 0 — 0 is not null or undefined, so rewardPoints stays 0

// Example 2: Left value is undefined (nullish), so ??= assigns the right-hand number
let targetSteps;
targetSteps ??= 8000;
console.log(targetSteps); // 8000 — targetSteps is undefined, so it becomes 8000