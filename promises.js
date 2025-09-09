const promises1 = new Promise(function (resolve, reject) {
  // Do an ayync taks
  setTimeout(function () {
    console.log("Async task is complete");
    resolve();
  }, 1000);
});

//resolve ka connect h .then k saath
promises1.then(function () {
  console.log("promise consume");
});

new Promise(function (resolve, reject) {
  setTimeout(function () {
    console.log("Async task 2");
    resolve();
  }, 1000);
}).then(function () {
  console.log("promises consumed 2");
});

const promises3 = new Promise(function (resolve, reject) {
  setTimeout(function () {
    // console.log(first)
    resolve({ userName: "vansh", email: "chai@gmail.com" });
  }, 1000);
}).then(function (user) {
  console.log(user);
});

const promises4 = new Promise(function (resolve, reject) {
  setTimeout(function () {
    let error = true;
    if (!error) {
      resolve({ name: "vansh rathor", pasword: "123" });
    } else {
      reject("ERROR: Something went wrong");
    }
  }, 1000);
});
promises4
  .then((user) => {
    console.log(user);
    return user.name;
  })
  .then((name) => {
    console.log(name);
  }).catch(function(err){
    console.log(err)
  }).finally(()=>{
    console.log("always executed")
  })

  const promises5=new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=true;
        if(!error){
            resolve({userName:"javascript",password:"12456"})
        }else{
            reject("Error: JS went wrong")
        }
    },1000)
  });
async function consumePromiseFive(){
    try{
        const response = await promises5;
        console.log(response);
    }catch(err){
        console.log(err)
    }
}
consumePromiseFive()


// async function getAllUser() {
//     const response=await fetch("https://jsonplaceholder.typicode.com/users")
//     const data=response.json()    
//     console.log(data)
// }
// // getAllUser()
// fetch("https://jsonplaceholder.typicode.com/users");
// .then(()=>{
//     return res.jasong
// }) 

