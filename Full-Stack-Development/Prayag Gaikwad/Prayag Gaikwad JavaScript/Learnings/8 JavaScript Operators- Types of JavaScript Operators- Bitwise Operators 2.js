// ==========================================
// 1. Bitwise AND (&) — 2 Number Examples
// ==========================================

// Example 1: 3 (011) & 1 (001) = 001 -> 1
const a1 = 3;
const b1 = 1;
console.log(a1 & b1); // 1 — only the rightmost bit is 1 in both numbers

// Example 2: 5 (101) & 3 (011) = 001 -> 1
const a2 = 5;
const b2 = 3;
console.log(a2 & b2); // 1 — only bit 0 is 1 in both 5 and 3


// ==========================================
// 2. Bitwise OR (|) — 2 Number Examples
// ==========================================

// Example 1: 5 (101) | 3 (011) = 111 -> 7
const c1 = 5;
const d1 = 3;
console.log(c1 | d1); // 7 — bits 0, 1, and 2 are 1 in at least one operand

// Example 2: 8 (1000) | 2 (0010) = 1010 -> 10
const c2 = 8;
const d2 = 2;
console.log(c2 | d2); // 10 — combines bit 3 (8) and bit 1 (2)


// ==========================================
// 3. Bitwise XOR (^) — 2 Number Examples
// ==========================================

// Example 1: 5 (101) ^ 3 (011) = 110 -> 6
const e1 = 5;
const f1 = 3;
console.log(e1 ^ f1); // 6 — bits 1 and 2 differ; bit 0 is 1 in both so it becomes 0

// Example 2: 6 (110) ^ 6 (110) = 000 -> 0
const e2 = 6;
const f2 = 6;
console.log(e2 ^ f2); // 0 — identical bits always produce 0 in XOR


// ==========================================
// 4. Bitwise NOT (~) — 2 Number Examples
// ==========================================

// Example 1: Inverts all 32 bits of 5 -> -(5 + 1) = -6
const g1 = 5;
console.log(~g1); // -6 — inverts all bits (two's complement gives -(n + 1))

// Example 2: Inverts all 32 bits of -10 -> -(-10 + 1) = 9
const g2 = -10;
console.log(~g2); // 9 — flips sign bit and remaining bits to give 9


// ==========================================
// 5. Left Shift (<<) — 2 Number Examples
// ==========================================

// Example 1: Shifts 5 (101) left by 1 bit -> 1010 = 10
const h1 = 5;
console.log(h1 << 1); // 10 — equivalent to multiplying 5 by 2^1

// Example 2: Shifts 3 (11) left by 2 bits -> 1100 = 12
const h2 = 3;
console.log(h2 << 2); // 12 — equivalent to multiplying 3 by 2^2


// ==========================================
// 6. Sign-Propagating Right Shift (>>) — 2 Number Examples
// ==========================================

// Example 1: Shifts -10 right by 1 bit while keeping the negative sign -> -5
const j1 = -10;
console.log(j1 >> 1); // -5 — preserves the sign bit on the left

// Example 2: Shifts 16 (10000) right by 2 bits -> 100 = 4
const j2 = 16;
console.log(j2 >> 2); // 4 — equivalent to floor division of 16 by 2^2


// ==========================================
// 7. Zero-Fill Right Shift (>>>) — 2 Number Examples
// ==========================================

// Example 1: Shifts -10 right by 1 bit and fills leading bits with 0 -> unsigned 2147483643
const k1 = -10;
console.log(k1 >>> 1); // 2147483643 — fills leftmost bit with 0, turning a negative into unsigned 32-bit

// Example 2: Shifts 12 (1100) right by 1 bit -> 110 = 6
const k2 = 12;
console.log(k2 >>> 1); // 6 — for non-negative numbers, matches >> 1