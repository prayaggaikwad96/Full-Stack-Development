const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function calculateArea() {
    const rl = readline.createInterface({ input, output });

    try {
        const baseValue = Number(await rl.question('Enter the base of a triangle: '));
        const heightValue = Number(await rl.question('Enter the height of a triangle: '));

        if (
            !Number.isFinite(baseValue) ||
            !Number.isFinite(heightValue) ||
            baseValue <= 0 ||
            heightValue <= 0
        ) {
            console.log('Please enter valid positive numbers for base and height.');
            return;
        }

        const areaValue = (baseValue * heightValue) / 2;
        console.log(`The area of the triangle is ${areaValue}`);
    } finally {
        rl.close();
    }
}

calculateArea();