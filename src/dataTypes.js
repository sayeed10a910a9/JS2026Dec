// 2 kinds of data types

//1. primitive data types
// Predefined data types or memory is fixed
//number
//string
//boolean
//null
//undefined
//bigint


//2. Non Primitive data types or Reference data types
//Objects
//Arrays
//Map,List,Set
//Classes
//Interfaces

//What is a variable?
//Variable is where we store the values

//How do we declare variables

// 3 keywords or identifiers to declare a variable

// var, let, const
// var - can declare the duplicate variables
//Hoisting

// console.log(a);
// var a = 100;



let a = 10;
a = 20;
console.log(a);

//Const is used for constant values
const months = 12;
const days = 365;
const pi = 3.14;
const appURL = 'www.gmail.com'
console.log(x);

// number
//1 byte = 8 bits
//8 bytes = 64 bits
let count = 100;
let bill = 533.89;
console.log(typeof bill);

//string
// a collection of characters
//Size - 2 bytes for each character + 2 bytes of buffer

let employeeName = 'john';
// 8 + 2 = 10 bytes
console.log(typeof employeeName);

//boolean
// true or false
// Size - 4 bytes
let isactive = true;
console.log(typeof isactive);

//Undefined
//0 bytes
let amount = undefined;
console.log(typeof amount);

//Null
//0 bytes
let discount = null;
console.log(typeof discount);

let age = 30;
//maximum value a number data type can hold
console.log(Number.MAX_SAFE_INTEGER);
//9007199254740991

let id = 9007199254740993;
console.log(id);

//bigint - data type - can be used to hold larger data values
let id1 = 9007199254740993n;
console.log(id1);
console.log(typeof id1);

//scientic calc, transaction ids, twitter, linked id
//cannot mix normal numbers and bigint numbers
console.log(id1 + 10n);