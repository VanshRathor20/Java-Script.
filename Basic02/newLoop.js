const obj = {
  //objects are not itterable using for_of loop
  game1: "NFS",
  game2: "BHMI",
  game3: "spiderman",
};
for (const i in obj) {
  // to iterate over object using for_in loop
  console.log(obj[i]);
}



const map = new Map();        //iterate over map using for_of loop
map.set("IN", "INDIA");
map.set("USA", "unites state of america");
map.set("FR", "france");
for (const [key, value] of map) {
  console.log(key, ":-", value);
}



// iterate over array using for_each loop
const arr=["vansh","yash","tannu"]
arr.forEach(element => {
    console.log(element)
});