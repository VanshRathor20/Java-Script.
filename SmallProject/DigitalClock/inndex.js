const clock = document.querySelector("#clock");

// setInterval js k EVENTS ko handle karta hai
setInterval(function(){
    let date = new Date();

    console.log(date.toLocaleTimeString);
    clock.innerHTML=date.toLocaleTimeString();
},1000);
   