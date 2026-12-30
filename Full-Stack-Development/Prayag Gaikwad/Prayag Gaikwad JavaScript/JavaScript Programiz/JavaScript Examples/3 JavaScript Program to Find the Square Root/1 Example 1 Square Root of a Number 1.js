const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
    const rl = readline.createInterface({ input, output });

    try {
        const rawInput = await rl.question('Enter the number: ');
        const trimmed = rawInput.trim();

        if (trimmed === '') {
            console.log('No number was entered.');
        } else {
            const number = Number(trimmed);

            if (Number.isNaN(number)) {
                console.log(`"${rawInput}" is not a valid number.`);
            } else if (number < 0) {
                console.log('Cannot calculate the real square root of a negative number.');
            } else {
                const result = Math.sqrt(number);
                console.log(`The square root of ${number} is ${result}`);
            }
        }
    } finally {
        rl.close();
    }
}

main();