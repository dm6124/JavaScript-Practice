const PI = 3.14159

function circle(){
    let radius = Number(document.getElementById("inputBox").value)
    let formula = 2 * PI * radius
    document.getElementById("myPara").textContent = formula
   
    
}