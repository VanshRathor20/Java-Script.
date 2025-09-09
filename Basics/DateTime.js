console.log(Date())

const myDate=new Date()
console.log(myDate.toString())
console.log(myDate.toISOString())
console.log(myDate.toUTCString())


// const userDate=new Date(2025,2,20)

const userDate = new Date("02-20-2025");
console.log(userDate.toDateString())

let tiemStamp=Date.now()
console.log(tiemStamp)
console.log(Math.floor(myDate.getTime() / 1000));  // to get time in seconds  
  