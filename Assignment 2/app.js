// Q1: Write a program of a basic mark sheet using JavaScript involves let, const variables to
// store marks for different subjects and then calculating the total marks, percentage, and grade
// based on those marks. Using template literals and variable using let and const and final
// output is shown in document.write().
let Urdu = 85; 
let Mathematics = 90;    
let Chemistry = 78; 
let Physics = 88; 
let Biology = 92;
let English = 80; 
let ComputerScience = 95;

const ObtMArks =  Urdu + Mathematics + Chemistry + Physics + Biology + English + ComputerScience; 
const TotalMarks = 700;
const Percentage = (ObtMArks / TotalMarks) * 100;
let Grde;

if (Percentage >= 90) {
    Grde = 'A+';
}
else if (Percentage >= 80) {
    Grde = 'A';
}
else if (Percentage >= 70) {
    Grde = 'B';
}
else if (Percentage >= 60) {
    Grde = 'C';}
else if (Percentage >= 50) {
    Grde = 'D';
}
else {
    Grde = 'F';}
document.write(`
    <h1>Mark Sheet</h1>
    <p>Name: Anas Iqbal</p>
    <p>Class: 10th</p>
    <p>Roll Number: 8087</p>
    <p>Subjects and Marks:</p>
    <ul>
        <li>Urdu: ${Urdu}</li>
        <li>Mathematics: ${Mathematics}</li>
        <li>Chemistry: ${Chemistry}</li>
        <li>Physics: ${Physics}</li>
        <li>Biology: ${Biology}</li>
        <li>English: ${English}</li>
        <li>Computer Science: ${ComputerScience}</li>
    </ul>
    <p>Obtained Marks: ${ObtMArks} / ${TotalMarks}</p>
    <p>Percentage: ${Percentage.toFixed(2)}%</p>
    <p>Grade: ${Grde}</p>
`);

