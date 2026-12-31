const expression = 'apple';
switch (expression) {
    case 'orange':
        console.log('I prefer orange.');
        break;
    case 'watermelon':
        console.log('I prefer watermelon too!');
        break;
    case 'apple':
        console.log('An apple a day keeps the doctor away.');
        break;
    default:
        console.log("Sorry, we are out of &{expression}");
}  