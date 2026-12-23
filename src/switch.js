//Switch is the better version of else if ladder or nested if

let browserName = 'ie';

switch (browserName) {
    case 'chrome':
        console.log('chrome is launched');
        break;
    case 'firefox':
        console.log('firefox is launched');
        break;
    case 'edge':
        console.log('edge is launched');
        break;
    case 'safari':
        console.log('safari is launched');
        break;
    default:
        console.log('provide the correct browser name');
        break;
    case 'ie':
        console.log('ie is launched');
        break;
}

//Conditional Switch case
let marks = 61;
switch (true) {
    case marks > 90:
        console.log('Grade is A+');
        break;
    case marks > 80:
        console.log('Grade is A');
        break;
    case marks > 70:
        console.log('Grade is B');
        break;
    case marks > 60:
        console.log('Grade is C');
        break;
    default:
        console.log('Fail');
        break;
}