const form = document.querySelector("form");

//height & weight yaha pr define nahi krenge warna emty value chali jayegi

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector("#height").value);
  const weight = parseInt(document.querySelector("#weight").value);
  const results = document.querySelector("#results");

  if (height === "" || height < 0 || isNaN(height)) {
    results.innerHTML = "Please give a walid height";
  } else if (weight === "" || weight < 0 || isNaN(weight)) {
    results.innerHTML = "Please give a walid weight";
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);

    // both methods are same
    // results.innerHTML = `<span>${bmi}</span>`;
    
    results.innerHTML = `${bmi}`;
    
    if(bmi<18.6){
        results.textContent="Under Weight"
    }
    else if(bmi<18.8 && 24.9){
         results.textContent = "Normal Weight";
    }
    else{
         results.textContent = "Over Weight";
    }
    
  }
});
