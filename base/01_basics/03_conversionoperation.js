let score = "33";
let incorrect_num = "33a"
let incorrect_num2 = null
let incorrect_num3 = undefined

console.log("Score")
console.log ( typeof score);
console.log(typeof score);

console.log("\incorrect_numer")
let valueInNumber = Number (score);
console.log(typeof valueInNumber); //Number  
console.log(valueInNumber); //33

console.log("\incorrect_numer2")
let valueInNumber2 = Number (incorrect_num);
console.log(typeof valueInNumber2); //Number  
console.log(valueInNumber2); //NaN

console.log("\incorrect_numer3")
let valueInNumber3 = Number (incorrect_num2);
console.log(typeof valueInNumber3); //Number  
console.log(valueInNumber3); //NaN

console.log("\incorrect_numer4")
let valueInNumber4 = Number (incorrect_num3);
console.log(typeof valueInNumber4); //Number  
console.log(valueInNumber4); //NaN

/*
"33" -> 33
"33abc" => NaN
true => 1; false => 0 
*/
let isLoggedIn = 1 
let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn);

let isLoggedIn2 = ''
let booleanIsLoggedIn2 = Boolean(isLoggedIn2)
console.log(booleanIsLoggedIn2);

let isLoggedIn3 = 'kamal'
let booleanIsLoggedIn3 = Boolean(isLoggedIn3)
console.log(booleanIsLoggedIn3);

/* 
 1 => true
 '' => false
 'kamal' => true 
*/

let someNumber = 33;
let stringNumber = String(someNumber);
console.log(stringNumber);
console.log(typeof stringNumber);

