const display = document.getElementById("display")
function showValue(input){
    display.value += input
}
function Clear(){
    display.value = "";
}
function calculates(){
    try{
        display.value = eval(display.value);
    }

    catch(error){
        display.value="Error"
    }
}