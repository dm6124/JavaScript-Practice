function updateClock() {
    let time = new Date().toLocaleTimeString();

    document.getElementById("clock").textContent = time;
}

updateClock();
setInterval(updateClock, 1000);
