const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function swapWithArithmetic() {
    const rl = readline.createInterface({ input, output });

    try {
        let a = Number(await rl.question('Enter the first variable: '));
        let b = Number(await rl.question('Enter the second variable: '));

        if (!Number.isFinite(a) || !Number.isFinite(b)) {
            console.log('Please enter valid finite numbers.');
            return;
        }

        a = a + b;
        b = a - b;
        a = a - b;

        console.log(`The value of a after swapping: ${a}`);
        console.log(`The value of b after swapping: ${b}`);
    } finally {
        rl.close();
    }
}

swapWithArithmetic();