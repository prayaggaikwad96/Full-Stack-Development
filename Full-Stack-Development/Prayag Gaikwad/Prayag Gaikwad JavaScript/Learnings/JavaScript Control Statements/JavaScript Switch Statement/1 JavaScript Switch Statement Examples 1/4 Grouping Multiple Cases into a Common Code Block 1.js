let studentGrade = 'A';
let result;

switch (studentGrade) {
    case 'A':
    case 'B':
    case 'C':
        result = "Grade is very good.";
        break;
    case 'D':
        result = "Grade is poor.";
        break;
    default:
        result = "No grade is achieved.";
}

console.log(result);  