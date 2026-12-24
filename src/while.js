// Loops
// an output that can be replicated using some patterns

//Loops help us to optimize the code by repeating the same pattern multiple times
// While Loop
// Do while
//For loop
// For of
// For in
// print 1 to 100 numbers
// Start from 1
// Increment by 1
//Ends at 10
console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);
console.log(6);
console.log(7);
console.log(8);
console.log(9);
console.log(100);

//break can be applied only to loops, we cannot add break to ifelse
let num = 1;// Initialization
while(num <= 100){// condition to exit the loop or continue the loop
    console.log(num);
    //if the number is 50, i want to stop the loop
    if (num === 50){
        console.log('number is ',num+ ' stop it');
        break;// break will exit the complete while loop
    }
    num = num + 1;// increment the number by 1
}

console.log('end of while loop');

while(true){
    console.log('in while loop');
}
