// FOCUSFLOW - TIMER 

let focusTime = 25 * 60;
let breakTime = 5 * 60;

let timeLeft = focusTime;

let timer = null;
 
const display = document.getElementById("timer-display");

function updateDisplay() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    display.textContent = minutes + ":" + seconds;

}

function startTimer() {

    if (timer !== null) {
        return;
    }

    timer = setInterval(function() {

        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            pauseTimer();
            alert("Time is up!");
        }
    }, 1000);
}

function pauseTimer() {

    clearInterval(timer);

    timer = null;
}

function resetTimer() {

    pauseTimer();

    timeLeft = currentMode === "focus" ? focusTime : breakTime;

    updateDisplay();
}

let currentMode = "focus";

function changeMode(mode) {
    pauseTimer();
    currentMode = mode;
    if (mode === "focus") {
        timeLeft = focusTime;
    } else {
        timeLeft = breakTime;
    }

    updateDisplay();
} 

document.getElementById("start-btn").addEventListener("click", startTimer);
document.getElementById("pause-btn").addEventListener("click", pauseTimer);
document.getElementById("reset-btn").addEventListener("click", resetTimer);

updateDisplay();
