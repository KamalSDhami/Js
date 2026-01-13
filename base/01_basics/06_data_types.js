//data is classify into 2 catagory on the bases of how they are stored and use in memory 
// primitive 
// 7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt.
const score = 100;
const scoreValue = 100.3;

const isLoggdIn = false  
const outsideTemp = null;
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log ( id === anotherId); //false

const bigNumber = 3423834567n;



//non premitive (reference type)
//Array, Objects, functions
const heros = [ "shaktiman", "naagraj", "doga"];

let myObj = {
    name: 'kamal',
    age: 22,
}

const myfunction = function(){
    console.log("hello");
}

console.log(typeof score);
console.log(typeof heros);
console.log(typeof bigNumber)



// ++++++++++++++++++++++++++++[  Memory  ]+++++++++++++++++++++++++++++++


// Stack (Primitive), Heap (Non-Primitive)

console.log("old", "*")
let myYoutubename = 'kamalsinghdhami'
let anothername = myYoutubename;
anothername = 'kamal';
console.log(anothername);
console.log(myYoutubename);


let user = {
    email: "kamalsdhami@outlook.com",
    upi: "abc@ybl"
}
let userTwo = user;
userTwo.email = "dhami8990@gmail.com"

console.log(userTwo.email);
console.log(user.email);