// singe data value
// Store by value
let x = 10;
x = 20;

// Arrays - collection of data or multiple data values
// Store by Reference
// Arrays are non primitive data type and type is object
// Works on Indexing
//Indexing starts with 0
// Same data type values - Homogenous Array
// different data type values - Heterogenous Array

// Declare the array and initialize some values
let num = [10,20,30,40,60,70,80];// 4 elements - 0,1,2,3
console.log('Size of the array',num.length);// default property
console.log('Lowest Index',0);
console.log('Highest Index',num.length-1);

// let employees = ['rajesh', 'suresh', 'ramesh'];

// let phones = [];// empty array


// Add the values or Update the values 

let num1 = [10,20,30,40,60,70,80];
// num1[0] = 100;// updating the 0th index of the array
// console.log(num1);

// num1[6] = 120;
// console.log(num1[6]);

// num1[7] = 500;
// console.log(num1);
// console.log(num1.length);

num1[15] = 900;
console.log(num1);

console.log(typeof num1);

//heterogenerous Array
let empData = ['ramesh',30,true,9654657668,undefined];
console.log(empData[1]);
console.log(empData);