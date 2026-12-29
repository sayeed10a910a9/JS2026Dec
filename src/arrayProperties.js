// What is the default property available in arrays?

let numbers = [1,2,3,4,5];
console.log(numbers.length);

//Can we create our own properties in the arrays?
//yes

//Use negative index or strings
// except positive index - it will be treated as property

numbers[-1] = 100;// create a property called -1 and value is 100
// properties will always be present as key value pairs
//key : -1
//value : 100

console.log(numbers);

numbers['age'] = 30;
console.log(numbers);

console.log(numbers['age']);// accessing the property with []
console.log('dot',numbers.age);// accessing with .
console.log(Object.getOwnPropertyNames(numbers));