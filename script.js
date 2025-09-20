let timer;
let isRunning = false;
let seconds = 0, minutes = 0, hours = 0;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

// Format time as 00:00:00
function formatTime(h, m, s) {
  return (
    (h < 10 ? "0" : "") + h + ":" +
    (m < 10 ? "0" : "") + m + ":" +
    (s < 10 ? "0" : "") + s
  );
}

// Start timer
startBtn.addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      seconds++;
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      display.textContent = formatTime(hours, minutes, seconds);
    }, 1000);
  }
});

// Pause timer
pauseBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
});

// Reset timer
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  seconds = 0; minutes = 0; hours = 0;
  display.textContent = "00:00:00";
  laps.innerHTML = "";
});

// Lap record
lapBtn.addEventListener("click", () => {
  if (isRunning) {
    const lapTime = formatTime(hours, minutes, seconds);
    const li = document.createElement("li");
    li.textContent = "Lap: " + lapTime;
    laps.appendChild(li);
  }
});
