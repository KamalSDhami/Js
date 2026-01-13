let s1 = "Hello" + 'World'
const name = 'kamal'
const repoCount = 50 ;

console.log(name + repoCount + "Value");
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);


const gameName = new String ('kamal-s-dhami');

console.log(gameName[0]);
console.log(gameName.__proto__);


console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('m'));

console.log("************ substring ***********")
const newString = gameName.substring(0,4);
console.log(newString);

console.log("************ slice ***********")
const anotherString = gameName.slice(-16,4);
console.log(anotherString);

console.log("************ trim ***********")
const newStringOne = "       kamal         "
console.log(newStringOne);
console.log(newStringOne.trim());


const url = "https://kamaldhami.in/kamal%20home"
console.log(url.replace('%20', '-'))
console.log(url.includes('kamal'))//check if value exist 
console.log(gameName.split('-'))