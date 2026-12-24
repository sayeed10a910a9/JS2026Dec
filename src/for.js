//For loop
// 3 parts
// Initialization
// Condition check to continue the loop or exit the loop
// Increment or decrement

for (let num = 1; num <= 100; num++) {
    console.log('Number is', num);
    if (num === 40){
        console.log('Stop the loop');
        break;
    }
}

// can we convert for loop to a while loop
let num = 1;
for (; num <= 100;) {
    console.log('Number is', num);
    num =  num + 1;
}

//Use cases
// While - when you are not certain about the number of iterations
// Submitted a process - 15 mins,
// while loop and check that until the process is success
// refresh button
// 1. Ecommerce Sites - searching for an item
// display of the required item can be available on 1st page or any page
// Infinite scrolling
// Calendar - booking a flight



//For - when the iterations are fixed, go with For loop
// Months dropdown - 12 months
// gender dropdown - male/female
// Static web table - cricket scorecard
// 11 players