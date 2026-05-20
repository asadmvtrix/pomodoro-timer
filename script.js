let timeLeft = 25 * 60;
let timerId = null;
let isRunning = false;
let isFocusMode = true;

const timeDisplay = document.getElementById("time-display");
const statusText = document.getElementById("status-text");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const focusInput = document.getElementById("focus-input");
const breakInput = document.getElementById("break-input");
const historyList = document.getElementById("history-list");
const alarmSound = document.getElementById("alarm-sound");
const appBody = document.getElementById("app-body");

// Run these when page loads
checkNewDay();
loadHistory();

function updateScreen() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    // Add a zero if seconds is less than 10
    if (seconds < 10) {
        seconds = "0" + seconds;
    }
    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    timeDisplay.innerText = minutes + ":" + seconds;
}

function switchMode() {
    alarmSound.play();
    
    if (isFocusMode) {
        // Switch to break
        saveToHistory();
        isFocusMode = false;
        timeLeft = breakInput.value * 60;
        statusText.innerText = "Take a Break";
        appBody.style.backgroundColor = "#dcfce3"; // light green
    } else {
        // Switch to focus
        isFocusMode = true;
        timeLeft = focusInput.value * 60;
        statusText.innerText = "Ready to Focus";
        appBody.style.backgroundColor = "#fee2e2"; // light red
    }
    updateScreen();
}

startBtn.addEventListener("click", function() {
    if (isRunning) {
        // Pause it
        clearInterval(timerId);
        isRunning = false;
        startBtn.innerText = "Resume";
        appBody.style.backgroundColor = "#f3f4f6"; // gray when paused
    } else {
        // Start it
        isRunning = true;
        startBtn.innerText = "Pause";
        
        if (isFocusMode) {
            appBody.style.backgroundColor = "#fee2e2"; 
        } else {
            appBody.style.backgroundColor = "#dcfce3";
        }

        timerId = setInterval(function() {
            timeLeft--;
            updateScreen();

            if (timeLeft < 0) {
                switchMode();
            }
        }, 1000);
    }
});

resetBtn.addEventListener("click", function() {
    clearInterval(timerId);
    isRunning = false;
    isFocusMode = true;
    timeLeft = focusInput.value * 60;
    
    startBtn.innerText = "Start";
    statusText.innerText = "Ready to Focus";
    appBody.style.backgroundColor = "#f3f4f6";
    updateScreen();
});

// History Functions
function checkNewDay() {
    let savedDate = localStorage.getItem("pomodoroDate");
    let today = new Date().toLocaleDateString();

    if (savedDate !== today) {
        localStorage.removeItem("pomodoroHistory");
        localStorage.setItem("pomodoroDate", today);
    }
}

function saveToHistory() {
    let historyArray = JSON.parse(localStorage.getItem("pomodoroHistory"));
    if (!historyArray) {
        historyArray = [];
    }

    let now = new Date();
    let timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let text = "✓ " + focusInput.value + ":00 focus — " + timeString;
    
    historyArray.push(text);
    localStorage.setItem("pomodoroHistory", JSON.stringify(historyArray));
    
    loadHistory();
}

function loadHistory() {
    let historyArray = JSON.parse(localStorage.getItem("pomodoroHistory"));
    historyList.innerHTML = ""; // clear list

    if (!historyArray || historyArray.length === 0) {
        historyList.innerHTML = "<li>No sessions yet.</li>";
        return;
    }

    // loop backwards to show newest first
    for (let i = historyArray.length - 1; i >= 0; i--) {
        let li = document.createElement("li");
        li.innerText = historyArray[i];
        historyList.appendChild(li);
    }
}