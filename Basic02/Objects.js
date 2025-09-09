// OBJECTS

//agar constructor se => singleton (Object.create)

//objects literals
const mySym=Symbol ("key1");    
const user={
    name:"vansh",
    age:21,
    email:"vanshrathor@gmail.com",
    id:432,
    "fullname":"vansh rathor",
    mySym:"my new key"
}

// console.log(user.name);  //vansh
// console.log(user["name"]); //vansh
// console.log(user["fullname"]);  //vansh rathor
// console.log(user.mySym);  //my new key
// console.log(typeof mySym);   //symbol
// console.log(user[mySym]);   //undefined
// console.log(typeof[mySym]);  //object

// // change the value 
// user.age=432
// Object.freeze(user)
// user.age=98765432
// console.log(user.age);


// Jsuser.greeting=function(){
//     console.log("hello JS user");
// }

// Jsuser.greetingTwo=function(){
//     console.log(`Hello Js user ${this.name}`);
    
// }

// console.log(Jsuser.greeting());
// console.log(Jsuser.greetingTwo());


//object de-structure
const course={
    courseName:"javascript",
    price:"free",
    courseTeacher:"vansh"
}

console.log(course.courseTeacher)
const {courseTeacher}=course
console.log(courseTeacher)

//jason file formate
// {
//     "name":"vansh",
//     "height":"5`6",
//     "class":"btech 3rd year",
//     "clg":"iimt"
// }
// [
//     {}
//     {}
//     {}
// ]




