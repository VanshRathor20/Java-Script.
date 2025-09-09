"use strict"; // treat all js code as new version

// alert(3+3)  // we are using nodejs, not browser

// premitive data types

let name = "vansh"; // string
let age = 22; // int
let boolean = true; // boolean  give true or false
let float = 3.12; // floating number
//null => standalone value (representation of null value)
// undefined => let name; variable is decelared but not assign the value
//symbol => uniquness

// objects
// console.log(typeof null); // object

// console.log(typeof undefined); // undefined

// data type conversion
let score = "23";
// both the methods are same
// console.log(typeof score);
// console.log(typeof score); // as a method

let valueNumber = Number(score);
// console.log(typeof valueNumber);

// "33"=> 33
// "33abc"=>NaN
// true=> 1, false=>0
//""=>false
//"vansh"=> true

// let sumNumber=33
// let stringNumber=String(sumNumber)
// console.log(typeof stringNumber);
// console.log(stringNumber);

//*****************Operations********************* */

let value = 3;
let negvalue = -value;
console.log(negvalue);

console.log("1" + 2);
console.log(1 + "2");
console.log("1" + "2");
console.log("1" + 2 + 2);
console.log(1 + 2 + "2");
console.log(((3 + 4) * 5) % 3);

//*********************Comparison************ */
//  console.log("2">1);
//   console.log("02" > 1);
//== check values
let id=Symbol(123)
let anotherId=Symbol(123)
console.log(id===anotherId);

//==== check values or data types

// primitime data types

// int
// boolean
// string
// null
// undefined
// symbol
// BigInt


// non premitive types= reference
// arrays["vansh","yash","tannu"],object{name:"vansh",age:23},function (){}

