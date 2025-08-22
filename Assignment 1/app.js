// Write a program in which you have to create your own biodata details are: your name, email, city,
// education, occupation, phone number, institute name etc. Using template literals and variable using let
// and const and final output is shown in document.write() same as in below:

const ame = "Anas Iqbal";
const email = "anasiqbal@example.com";   
const city = "Karachi";
const education = "Bachelor's in Software Engineering";
const occupation = "Software Engineer";
const phoneNumber = "+92 300 1234567";
const instituteName = "Jawan Pakistan";

document.write(`
    <h1>Biodata</h1>
    <p><strong>Name:</strong> ${ame}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>City:</strong> ${city}</p>
    <p><strong>Education:</strong> ${education}</p>
    <p><strong>Occupation:</strong> ${occupation}</p>
    <p><strong>Phone Number:</strong> ${phoneNumber}</p>
    <p><strong>Institute Name:</strong> ${instituteName}</p>

    `);



// Q2 

//  For var
// reinitialize (allowed)
// reassign (allowed)
// hoisting (allowed)
// blockscope (not allowed)

console.log(a); // undefined cuz of hoisting

var a = "Mohammad";   // declare + initialize
var abc;              // declare without value
var a = "faraz";      // re-declaration allowed
console.log(a);       // "faraz"

var a = "Muhammad";   // again redeclare
console.log(a);       // "Muhammad"

// Function scope with var
function testVar() {
    var x = "Inside function";
    console.log(x);   // I can access x heere
}
testVar();

// console.log(x); // Error x not defined outside function


// For let

// reinitialize (not allowed)
// reassign (allowed)
// hoisting (not allowed)
// blockscope (allowed)

let b = "Iqbal";        // declare + initialize
b = "Hammad";          // reassignment allowed
console.log(b);

// let b = "Anas"; // re-declaration not allowed

// Block scope
{
    let blockVar = "Inside block";
    console.log(blockVar);  // working here
}
// console.log(blockVar);  // not accessible outside block


// const
// reinitialize (not allowed)
// reassign (not allowed)
// hoisting (not allowed)
// blockscope (✅)

const c = "Asad";
console.log(c);       
// c = "New Value";   // not allowed 
// const c = "Again"; // not allowed 

// Block scope
{
    const blockConst = "Inside const block";
    console.log(blockConst); // works here
}
// console.log(blockConst);  // not allowed 