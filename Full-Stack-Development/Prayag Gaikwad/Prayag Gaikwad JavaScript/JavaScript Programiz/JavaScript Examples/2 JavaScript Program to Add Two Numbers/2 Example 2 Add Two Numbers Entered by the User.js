const readline = require('node:readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// store input numbers
rl.question('Enter the first number: ', (firstInput) => {
    rl.question('Enter the second number: ', (secondInput) => {
        const num1 = parseInt(firstInput, 10);
        const num2 = parseInt(secondInput, 10);

        rl.close();

        // add two numbers
        const sum = num1 + num2;

        // display the sum
        console.log(`The sum of ${num1} and ${num2} is ${sum}`);
    });
});