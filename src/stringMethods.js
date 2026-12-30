let phone = 'Iphone 18 pro max 18';
console.log(phone.length);

//uppercase
console.log(phone.toUpperCase());

//lowercase
console.log(phone.toLowerCase());

console.log(phone.includes('19 pro'));

let newPhone = phone.slice(2,8);
console.log(newPhone);

//Replace
console.log(phone.replace('18','19'));

console.log(phone.replaceAll('18','19'));

//web applications, junk chars like spaces or / or ^ $
console.log(phone.replaceAll(' ',''));

//Split
let products = 'Imac-iphone-ipad';
let result = products.split('-')// split will return as an array
console.log(result);
console.log(result[0]);
console.log(result[2]);
let results = products.split('');// will split the string into each character
console.log(results);
