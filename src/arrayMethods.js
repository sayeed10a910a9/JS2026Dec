let numbers = [10,20,10,40,10,60];// Index starts with 0
  //            0  1  2  3  4  5
//Index of - gives the index of the first occurence of element
console.log(numbers.indexOf(10));

//At - gives the element at the index
console.log(numbers.at(4));

// last index of the element
console.log(numbers.lastIndexOf(10));

//Includes
console.log(numbers.includes(40));

//Push - will add the element at the end
numbers.push(300);
console.log(numbers);

//Pop - will remove the element from the end
numbers.pop();
console.log(numbers);

//Shift - will remove the element at the begining
numbers.shift();
console.log(numbers);

//Unshift - will add the element at the begining
numbers.unshift(500);
console.log(numbers);

//Splice

let counts = [10,20,30,40,50,60];
//             0  1  2  3  4  5 
//counts.splice(2);// starting from 2nd index,will remove all the elements
//console.log(counts);

//counts.splice(2,3)// starting from 2nd index, will remove 3 elements
//console.log(counts);

//counts.splice(2,3,600)//starting from 2nd index, will remove 3 elements and adds 600 in the array
//console.log(counts);

//Slice - copies the elements into a new array - starting from 1st index to 5th-1 index
let newCounts = counts.slice(1,6);
console.log(counts);
console.log(newCounts);

//Concat - concatenates 2 arrays
let num1 = [10,20,30];
let num2 = [40,50,60];
let result = num1.concat(num2);
console.log(result);

//Few methods that needs knowledge about functions - arrow functions

//Sort - sorts the array in ascending order

let grades = [60,50,10,20];// descending order(big to small values) - 60,50,20,10
console.log(grades.sort());// arrange in the ascending order(small to big values) - 10,20,50,60
grades.reverse();//reverse the array and arranges into descending order
console.log(grades);
//Sort and do the reverse - descending order


//Join - joins all the elements in the array with the join operator
let dataValues = [11,12,13,14,15];
let resultValues = dataValues.join('/');
console.log(dataValues);
console.log(resultValues);
console.log(typeof resultValues);