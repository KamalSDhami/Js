const tinderUser = new Object() //singelton object
// const tinderUser = {} // non singleton object

tinderUser.id = '2345';
tinderUser.name = 'ayush';
tinderUser.isLoggedIn = false;


// console.log(tinderUser);
const regularUser = {
    email: "some@gmail.com",
    fullname:{
        userfullname:{
            firstname: "kamal",
            lastname: "dhami"
        }
    }
}
console.log(regularUser.fullname.userfullname)


//optional changing : ?



const obj1 = {1:'a', 2:'b'}
const obj2 = {3:'c', 4:'d'}
const obj3 = {...obj1, ...obj2}
const obj4 = Object.assign({},obj1, obj2)
const obj5 = Object.assign(obj1, obj2)
console.log(obj3)
console.log(obj4)
console.log(obj5)


const users=[
    {
        id:1,
        email:"xyz@gmail.com"
    },{
        id:2,
        email:"abc@gmail.com"
    }
]
console.log(users[1].email);
console.log(tinderUser)

console.log(Object.keys(tinderUser));//[ 'id', 'name', 'isLoggedIn' ]
console.log(typeof Object.keys(tinderUser));
console.log(Object.entries(tinderUser));//[ [ 'id', '2345' ], [ 'name', 'ayush' ], [ 'isLoggedIn', false ] ]
console.log(tinderUser.hasOwnProperty('id'));
