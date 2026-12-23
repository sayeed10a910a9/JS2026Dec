let employeeName = 'john';
let age = 10;

// My name is john
console.log('My Name is '+ employeeName);
console.log('My age is '+ age);
//Concatenation of string type with any other type - results in a string
console.log('My Name is ',employeeName);
console.log('My age is ', age);

console.log('10' + 10);
//Arithmetic Operators
console.log('10' - 10);
console.log('10' * 10);


//Concatenation always happens from the left side

let num1 = 10;
let num2 = 20;
let empolyee1 = 'rahul';
let employee2 = 'raj';

console.log(num1 + num2 + empolyee1);// 30rahul

console.log(num1 + empolyee1 + num2);// 10rahul20

console.log(empolyee1+employee2+num1+num2);//rahulraj1020

console.log(empolyee1+employee2+(num1+num2));//rahulraj30