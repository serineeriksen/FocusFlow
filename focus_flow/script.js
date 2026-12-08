// FOCUSFLOW - timer

// Timer variables
let focusTime = 25 * 60;
let breakTime = 5 * 60;
let timeLeft = focusTime;
let timer = null;

const display = document.getElementById("timer-display");

// Progress circle
const progressCircle = document.getElementById("progress-circle");
const radius = 120;
const circumference = 2 * Math.PI * radius;
progressCircle.style.strokeDasharray = circumference;

// Update the timer display and progress circle
function updateDisplay() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    display.textContent = minutes + ":" + seconds;

    let totalTime = currentMode === "focus" ? focusTime : breakTime;
    let progress = timeLeft / totalTime;

    progressCircle.style.strokeDashoffset =
        circumference * (1 - progress);
}

// Start, pause and reset the timer
function startTimer() {

    if (timer !== null || timeLeft <= 0) {
        return;
    }

    timer = setInterval(function () {

        timeLeft--;
        updateDisplay();

        if (timeLeft === 0) {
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

// Switch between focus and break mode
let currentMode = "focus";

function changeMode(mode) {

    pauseTimer();
    currentMode = mode;

    document.getElementById("timer-label").textContent =
        mode === "focus" ? "TIME TO FOCUS" : "TIME FOR A BREAK";

    document.getElementById("focus-btn").classList.remove("active");
    document.getElementById("break-btn").classList.remove("active");

    if (mode === "focus") {
        timeLeft = focusTime;
        document.getElementById("focus-btn").classList.add("active");
    } else {
        timeLeft = breakTime;
        document.getElementById("break-btn").classList.add("active");
    }

    updateDisplay();
}

// Timer button event listeners
document.getElementById("start-btn").addEventListener("click", startTimer);
document.getElementById("pause-btn").addEventListener("click", pauseTimer);
document.getElementById("reset-btn").addEventListener("click", resetTimer);

updateDisplay();

// Custom timer settings 
function applySettings() {
    let newFocus = Number(document.getElementById("focus-input").value);
    let newBreak = Number(document.getElementById("break-input").value);

    if (!Number.isInteger(newFocus) || !Number.isInteger(newBreak) ||
        newFocus < 1 || newBreak < 1) {
        alert("Please enter valid whole minutes.");
        return;
    }

    focusTime = newFocus * 60;
    breakTime = newBreak * 60;

    resetTimer();
}

document.getElementById("apply-btn").addEventListener("click", applySettings);

// To-do list elements
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const taskProgressBar = document.getElementById("task-progress-bar");

// Add, complete and delete tasks
function addTask() {
    let taskText = taskInput.value.trim();
    if (taskText === "") {
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.textContent = taskText;

    li.appendChild(checkbox);
    li.appendChild(span);

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "x";
    deleteBtn.classList.add("delete-btn");

    li.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateTaskCounter();

    });

    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
        } else {
            span.style.textDecoration = "none";
        }
        updateTaskCounter();
    });
    taskList.appendChild(li);
    taskInput.value = "";
    updateTaskCounter();
}

addTaskBtn.addEventListener("click", addTask);

// Update task counter and progress bar
function updateTaskCounter() {
    let totalTasks = taskList.children.length;
    let completedTasks = taskList.querySelectorAll("input:checked").length;
    taskCounter.textContent = completedTasks + " of " + totalTasks + " tasks completed ";
    let percentage = 0;
    if (totalTasks > 0) {
        percentage = (completedTasks / totalTasks) * 100;
    }
    taskProgressBar.style.width = percentage + "%";
}

// Initialize Lucide icons
lucide.createIcons();

// Dark and light mode
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    let isDark = document.body.classList.contains("dark-mode");
    if (isDark) {
        themeToggle.innerHTML = '<i data-lucide="sun"></i>';
    } else {
        themeToggle.innerHTML = '<i data-lucide="moon"></i>';
    }
    lucide.createIcons();
});