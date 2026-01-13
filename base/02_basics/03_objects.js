// Singleton : when declare though constructore it become singletone
//object.create

// Object Literals

const mySym = Symbol("key1")
const JsUser = {
    'Full Name': "kamal Singh Dhami",
    name: "kamal",
    age: 20,
    email: 'kamalsdhami@outlook.com',
    location: "Dehradoon",
    isLoggedIn: false,
    lastLoginDays: ['Monday', 'Saturday'],
    [mySym]: 'mykey1' //store symbol inside []
}
console.log(JsUser.email)
// console.log(JsUser[email])// Invalid 
console.log(JsUser['email'])
console.log(JsUser['Full Name'])
console.log(JsUser[mySym]);


JsUser.email = "dhami8990@gmail.com"
// Object.freeze(JsUser)
JsUser.email = "abc@gmail.com"
console.log(JsUser)

JsUser.greeting = function(){
    console.log("hello Js User");
}

JsUser.greeting2 = function(){
    console.log(`hello Js User, ${this.name}`);
}

JsUser.greeting()
JsUser.greeting2()