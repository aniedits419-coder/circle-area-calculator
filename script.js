// Code for the Circular Area
const submitBtn = document.getElementById("submitBtn");
const disp = document.getElementById("disp")
const display = document.getElementById("display")
const input = document.getElementById("input")

console.log("Circular Area")
// main logic starts here
submitBtn.addEventListener("click", function () {

    if (input.value === "" || input.value <= 0) {
        display.innerText = `Enter a valid radius first`
    }
    else {
        let rad = Number(input.value)
        let pi = Math.PI
        let square = Math.pow(rad, 2)
        let result = pi * square
        let finalResult = result.toFixed(2)
        display.innerText = `Your total Circle area is: ${finalResult}`
    }
    input.addEventListener("keydown" , function(event){
        if(event.key==="Enter"){
            submitBtn.click()
        }
    })
})