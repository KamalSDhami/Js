const course = {
    courseName: 'JavaScript',
    price: '999',
    courseInstructor: 'kamal',
}
//Object destructring 

// course.courseInstructor  
const {courseInstructor}= course   //or
const {courseInstructor: instructor}= course  //or 
console.log(courseInstructor);


//Api
// {
//     "name":"kamal",
//     "coursename": 'js in hindi',
//     "price": 'free',
// }

// [
//     {},
//     {},
//     {}
// ]
// https://randomuser.me/
// https://jsonformatter.org/