let count = 0

function decrease() {
    count = count - 1
    document.getElementById("p1").textContent = "Count: " + count
}

function reset() {
    count=0
    document.getElementById("p1").textContent = "Count: " + count
}

function increase() {
    count = count + 1
    document.getElementById("p1").textContent = "Count: " + count
}   