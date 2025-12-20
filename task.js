const form = document.querySelector("#form");
const button = document.querySelector(".btn");
const result = document.querySelector("#result");

button.addEventListener("click", () => {    
    const height = document.querySelector("#height");
    const heightValue = parseInt(height.value) / 100;
    const weight = document.querySelector("#weight");
    const weightValue = parseInt(weight.value);
    const index = weightValue / Math.pow(heightValue, 2);
    result.innerHTML = checkIndex(index);

});

function checkIndex(index) {
    if (index < 18.5) {
        return `Your BMI index is ${index.toFixed(2)}.<br>You are underweight.`;
    } else if (index < 25) {
        return `Your BMI index is ${index.toFixed(2)}.<br>Your weight is normal`;
    } else if (index < 30) {
        return `Your BMI index is ${index.toFixed(2)}.<br>You are overweight`;
    } else {
        return `Your BMI index is ${index.toFixed(2)}.<br>You are obese`;
    }
}


