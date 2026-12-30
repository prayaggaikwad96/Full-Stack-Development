const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function swapWithXor() {
    const rl = readline.createInterface({ input, output });

    try {
        let a = Number(await rl.question('Enter the first variable: '));
        let b = Number(await rl.question('Enter the second variable: '));

        if (!Number.isInteger(a) || !Number.isInteger(b)) {
            console.log('Please enter valid integers for bitwise XOR swapping.');
            return;
        }

        a = a ^ b;
        b = a ^ b;
        a = a ^ b;

        console.log(`The value of a after swapping: ${a}`);
        console.log(`The value of b after swapping: ${b}`);
    } finally {
        rl.close();
    }
}

swapWithXor();