function rollDice(){
    let num = Math.floor(Math.random() * 6) + 1
    document.getElementById("number").textContent = "The Number is :" +  num
}