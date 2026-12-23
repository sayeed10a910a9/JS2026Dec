//Conditional Blocks or Statements which decides the flow of code execution
//if (conditional expression) true or false
//else

// If else
let age = 10;

if (age > 18) {//10 > 18 -> false
    console.log('eligible for voting');
}
else {
    console.log('not eligible for voting');
}

//Else if ladder
// multiple conditions to check
//let marks = 51;
if (marks > 90) {
    console.log('Grade is A+');
}
else if (marks > 80) {
    console.log('Grade is A');
}
else if (marks > 70) {
    console.log('Grade is B');
}
else {
    console.log('Fail');
}

//Multiple If
//let marks = 91;
let age1 = 30;
if (marks > 90) {
    console.log('Grade is A+');
}

if (age1 > 30) {
    console.log('major');
}

if (marks > 70) {
    console.log('Grade is B');
}

else {
    console.log('Grade is A');
}

//Nested If
let marks = 51;
if (marks > 70) {
    if (marks > 80) {
        if (marks > 90) {
            console.log('marks are in between 90 - 100');
        } else {
            console.log('marks are in between 80 - 90');
        }
    }
    else {
        console.log('Marks in between 70 - 80');
    }
}
else {
    console.log('Fail');
}
