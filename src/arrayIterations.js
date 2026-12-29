let phones = ['apple','pixel','samsung','oppo'];
// console.log(phones);

// console.log(phones[0]);
// console.log(phones[1]);
// console.log(phones[2]);
// console.log(phones[3]);

//For loops
// Modern JS
// For of
// For in

// for (let index = 0; index < phones.length; index++) {
//     console.log(phones[index]);
// }
let phones1 = ['apple','pixel','samsung','oppo'];//100
// For of - simplfiled version of For loop
//Each iteration will be done for each element in the array
// for (let element of phones) {// element is direct value of
//     //console.log(element);
//     console.log('My phone is ', element);
// }

//For in - index
for (let key in phones1) {// variable is index
    console.log('My phone is',phones1[key]);
    if (phones1[key] === 'samsung'){
        console.log('break the loop');
        break;
    }
}

// use case
//select a country - India
// if it is matching with India