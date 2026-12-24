//Switch is the better version of else if ladder or nested if

let browserName = 'ie';
//key will match with the case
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

if (marks > 90){

}
//Conditional Switch case
let marks = 91;
let flag = true;
switch (flag) {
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