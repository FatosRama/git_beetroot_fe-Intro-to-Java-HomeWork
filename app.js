// 1. Request a three-digit number from a user and display it backward. You will need the % operator (the remainder in division) for this task.

let userInput = prompt("Enter a three digit number: ")*1;
let getFirstVal = (userInput - (userInput%100))/100;
let getSecVal = ((userInput%100) - (userInput%10))/10;
let getLastVal = userInput%10;

alert(`The backward number is: ${getLastVal}${getSecVal}${getFirstVal}`);

// 2. Request current time from a user (hh:mm), and display how many hours and minutes are left until tomorrow.

let userInputHour = prompt("Enter the current time (hh)")*1;
let userInputMin = prompt("Enter the current time (mm)")*1;

const fullDay = 1440;

let convHourToMin = userInputHour * 60;
let sumMin = convHourToMin + userInputMin;

let findDifTime = fullDay - sumMin;
let findHourTime = (findDifTime -(findDifTime%60))/60;
let findMinTime = findDifTime%60;

alert(`Only ${findHourTime} hours and ${findMinTime} minutes left until tomorrow`);

// 3. Request a three-digit number from a user and type out its second digit. Use the % operator (the remainder in division) for this task.

let userInput = prompt("Enter a 3 digit number");

let findSecDigit = ((userInput%100) - (userInput%10))/10;

alert(`Your second digit is: ${findSecDigit}`);

// 4. Request a five-digit number from a user and move the last digit to the beginning (so if the user typed in 12345, the result should be 51234).

let userInput = prompt("Enter a 5 digit number: ");

let getFirstVal = (userInput - (userInput%10000))/10000;
let getSecVal = ((userInput%10000)-(userInput%1000))/1000;
let getThirdVal = ((userInput%1000)-(userInput%100))/100;
let getFourthVal = ((userInput%100)-(userInput%10))/10;
let getFifthVal = userInput%10;

alert(`Pushed the last digit to the beginning: ${getFifthVal}${getFirstVal}${getSecVal}${getThirdVal}${getFourthVal}`)

// 5. Request a number and display the middle digit. For example, 58673 -> 6. Note, that the length of the number can be odd.

let userInput = prompt("Enter any  odd digit number: ");

let findMiddDig = (userInput.length-1)/2;

alert(`The middle digit is: ${userInput[findMiddDig]}`)



// 6. Request a year from a user and check whether it is a leap year. A leap year is either divisible by 400 or by 4, and not divisible by 100.

let userInput = prompt("Enter a year: ");

let isLeapYr = Boolean(userInput%4);

let giveAnswer = (isLeapYr && "Its not Leap Year ") || (!isLeapYr && "Its Leap Year");

alert(giveAnswer);



// 
// 7. Request a date (dd:mm:yy) and put out the one that goes after it. Pay attention to the start of a new month, new year, and also leap years.

let userInputDD = prompt("Enter the day (DD): ")*1;
let userInputMM = prompt("Enter the month (MM): ")*1;
let userInputYY = prompt("Enter the year (YY): ")*1;

let isLeapYear = (!(userInputYY & 3) && (userInputYY % 25 || !(userInputYY & 15))) + 0;
let febDays = 28 + isLeapYear;

let is30Day = (userInputMM==4) + (userInputMM==6) + (userInputMM==9) + (userInputMM==11);
let baseDays = 31 - is30Day;
let daysInMonth = baseDays - (userInputMM==2) * (baseDays - febDays);

const isLastDay = (userInputDD == daysInMonth) + 0;

const nextDay = (userInputDD % daysInMonth) + 1;
const nextMonth = (userInputMM + isLastDay - 1) % 12 + 1;
const nextYear = userInputYY + (userInputMM==12 && isLastDay);

alert(`Next date is: ${nextDay}:${nextMonth}:${nextYear}`);
