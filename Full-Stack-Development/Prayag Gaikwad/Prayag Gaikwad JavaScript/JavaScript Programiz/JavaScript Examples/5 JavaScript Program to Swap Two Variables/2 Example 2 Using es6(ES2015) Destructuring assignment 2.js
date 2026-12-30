const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function swapVariables() {
    const rl = readline.createInterface({ input, output });

    try {
        let a = await rl.question('Enter the first variable: ');
        let b = await rl.question('Enter the second variable: ');

        [a, b] = [b, a];

        console.log(`The value of a after swapping: ${a}`);
        console.log(`The value of b after swapping: ${b}`);
    } finally {
        rl.close();
    }
}

swapVariables();