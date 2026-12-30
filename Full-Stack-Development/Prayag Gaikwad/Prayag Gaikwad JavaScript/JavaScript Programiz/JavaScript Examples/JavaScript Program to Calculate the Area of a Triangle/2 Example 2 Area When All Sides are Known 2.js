const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function calculateHeronArea() {
    const rl = readline.createInterface({ input, output });

    try {
        const side1 = Number(await rl.question('Enter side1: '));
        const side2 = Number(await rl.question('Enter side2: '));
        const side3 = Number(await rl.question('Enter side3: '));

        const validNumbers =
            Number.isFinite(side1) &&
            Number.isFinite(side2) &&
            Number.isFinite(side3) &&
            side1 > 0 &&
            side2 > 0 &&
            side3 > 0;

        const validTriangle =
            side1 + side2 > side3 &&
            side1 + side3 > side2 &&
            side2 + side3 > side1;

        if (!validNumbers || !validTriangle) {
            console.log('Please enter three valid side lengths that form a triangle.');
            return;
        }

        const s = (side1 + side2 + side3) / 2;
        const areaValue = Math.sqrt(
            s * (s - side1) * (s - side2) * (s - side3)
        );

        console.log(`The area of the triangle is ${areaValue}`);
    } finally {
        rl.close();
    }
}

calculateHeronArea();