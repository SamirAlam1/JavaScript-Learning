let age = 23;
let score = undefined;

// console.log(typeof age) // number
// console.log(typeof (score)) // number

let valueInNumber = Number(score);
// console.log(typeof valueInNumber) // number
// console.log(valueInNumber)

// "33" => 33
// "33abc" => NaN
// true => 1; false => 0

let isLoggedIn = "samir";

let booleanIsLoggedIn = Boolean(isLoggedIn);
// console.log(booleanIsLoggedIn); // true

// 1 => true; 0 => false
// "" => false
// "samir" => true

let someNumber = 33;

let stringNumber = String(someNumber);
// console.log(stringNumber) // "33"
// console.log(typeof stringNumber) // string

// ********************** Operations ***********************

let value = 3;
let negValue = -value;
// console.log(negValue); // -3

// console.log(3 + 2) // 5
// console.log(3 - 2) // 1
// console.log(3 * 2) // 6
// console.log(3 ** 2) // 9
// console.log(3 / 2) // 1.5
// console.log(3 % 2) // 1

let str1 = "Hello";
let str2 = "Samir";

let str3 = str1 + str2;
// console.log(str3); // "HelloSamir"

// console.log("1" + 2); // "12"
// console.log(1 + "2"); // "12"
// console.log("1" + 2 + 2); // "122"
// console.log(1 + 2 + "2"); // "32"

// EMCA Script follows left to right execution for operations. So, in the first case, it will convert 2 into string and then concatenate with "1" and then again concatenate with 2. In the second case, it will add 1 and 2 first and then convert the result into string and concatenate with "2".


// console.log((3 + 4) * 5 % 3); // 2

// console.log(+true); // 1
// console.log(+false); // 0
// console.log(+""); // 0

let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100;
gameCounter++;
console.log(gameCounter); // 101


// Link to Study : https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_Precedence
// Documentation Link : https://tc39.es/ecma262/multipage/abstract-operations.html#sec-type-conversion