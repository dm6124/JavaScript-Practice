let elapsedTime = 0;
let startTime = 0;
let isRunning = false;
let intervalId = 0;

function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        isRunning = true;
        intervalId = setInterval(update, 10)
    }
}

function pause() {
    if (isRunning) {
        clearInterval(intervalId)
        isRunning = false;
    }
}

function reset() {
    elapsedTime = 0;
    startTime = 0;
    isRunning = false;
    clearInterval(intervalId)
    document.getElementById("clock").textContent = "00:00:00:00"
}

function update() {
    elapsedTime = Date.now() - startTime;
    let Hours = Math.floor(((elapsedTime / 1000) / 60) / 60);
    let Minutes = Math.floor(((elapsedTime / 1000) / 60) % 60);
    let Seconds = Math.floor((elapsedTime / 1000) % 60);
    let MilliSeconds = Math.floor((elapsedTime % 1000) / 10);
    Hours = String(Hours).padStart(2, "0");
    Minutes = String(Minutes).padStart(2, "0");
    Seconds = String(Seconds).padStart(2, "0");
    document.getElementById("clock").textContent = `${Hours}:${Minutes}:${Seconds}:${MilliSeconds}`;



}