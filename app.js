const { hasPassingGrade } = require('./utils.js');

const studentName = "Keith Lorenz M. Recede";
const grades = [88, 85, 90, 89, 92];
const studentDetails = {
    major: "Information Technology",
    year: 4
};

const calculateAverage = (numbers) => {
    const sum = numbers.reduce((total, num) => total + num, 0);
    return sum / numbers.length;
};

const averageGrade = calculateAverage(grades);

console.log(`Student: ${studentName}`);
console.log(`Major: ${studentDetails.major}`);
console.log(`Year: ${studentDetails.year}`);
console.log(`Grades: [${grades.join(', ')}]`);
console.log(`Average Grade: ${averageGrade.toFixed(2)}`);
console.log(`===========================`);

if (hasPassingGrade(averageGrade)) {
    console.log("Congratulations! You have a passing average.");
} else {
    console.log("You need to improve your average grade.");
}