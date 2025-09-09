// Array
const arr=new Array(1,2,3,4);
// console.log(arr)

// const arr2=[1,2,3,4,5,6,7,8,9]
// console.log(arr2)
// console.log(arr2[3])
// console.table([arr,arr2])

// Arrays operation
arr.push(5)
arr.push(8)
arr.push(79)

arr.pop()
// console.log(arr)

arr.unshift(4)
arr.unshift(34)
arr.shift()
console.log(arr)


console.log(arr.includes(3))
console.log(arr.includes(9))
console.log(arr.indexOf(5))  

//slice
console.log("original",arr)

console.log(arr.slice(1,4))
console.log("slice ", arr);

//splice

console.log(arr.splice(1,4));
console.log("splice ", arr);

// array inside array
const marvel=["thor","ironman","spiderman"]
const dc=["batman","superman","flash"]
marvel.push(dc)
console.log(marvel)

const heroes=marvel.concat(dc) // old method to add two array
console.log(heroes)


const newHeroes=[...marvel,...dc]   // spread method
console.log(newHeroes)


let score =100
let score2 =200
let score3 =300
console.log(Array.of(score,score2,score3))