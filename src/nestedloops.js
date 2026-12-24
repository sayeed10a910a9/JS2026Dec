// For loops can be nested
// Outer For loop
// Inner For loop

// Table -> rows and cells

// Row 1 -> c1, c2, c3, c4
// R2 -> c1, c2, c3, c4
// R5 -> c1, c2, c3, c4

// Example
// 00 01 02 03 04 05
// 10 11 12 13 14 15
// 20 21 22 23 24 25
// 30 31 32 33 34 35
// 40 41 42 43 44 45

console.log('hello'); // along with hello it is also printing a new line
process.stdout.write('hello');// this will print the exact output without a new line
process.stdout.write(10+'');// accepts only strings

//web tables to read or get the text

for(let i = 0; i <= 5; i++){//0
    for (let j = 0 ; j <=5; j++){//2
        process.stdout.write(i+''+j+' ');//00 01 02 03 04 05
    }
    console.log('');
}

// 000 001 002 003 004 005
// 100 101
// 500 501
