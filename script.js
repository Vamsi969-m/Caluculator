const display =document.getElementById("display");

function showNumber(number){
    display.value+=number;
}

function calculate(){
    display.value = eval(display.value);
}

function clearDisplay(){
    display.value = "";
}

console.log("JavaScript is Connected");