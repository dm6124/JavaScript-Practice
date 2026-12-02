function clique() {

    let temp = document.getElementById("temp")
    let temp1 = document.getElementById("temp1")
    let button = document.getElementById("button")
    let box1;

    let box = Number(document.getElementById("inputBox").value)

    if (temp.checked) {
        box1 = Math.ceil((box - 32) * (5 / 9))
        document.getElementById("dummy").textContent = "You're Temperature: " + box1
    }
    else if (temp1.checked) {
        box1 = Math.ceil((box * 9 / 5) + 32)
        document.getElementById("dummy").textContent = "You're Temperature: " + box1
    }
}