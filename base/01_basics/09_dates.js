let myDate = new Date()
console.log(myDate);
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toLocaleString());
console.log(myDate.toLocaleDateString());
console.log(myDate.toLocaleTimeString());

console.log("============ mydate =============");

let myCreatedDate = new Date(2023,0,12)
let myCreatedDate1 = new Date("2023-01-12")
let myCreatedDate2 = new Date("01-14-2023")

console.log(myCreatedDate.toDateString());
console.log(myCreatedDate1.toDateString());
console.log(myCreatedDate2.toDateString());

console.log("++++++++++++[ time stamp ] +++++++++++");

let myTimeStamp = Date.now()
console.log(myTimeStamp);
console.log(myCreatedDate.getTime());
console.log(Math.floor(Date.now()/1000));


let newDate = new Date();
console.log(newDate);
console.log(newDate.getMonth() +1);
console.log(newDate.getDate());

newDate.toLocaleString('default',{
    weekday: "long",
    timeZone: 'Asia/Kolkata'
})
