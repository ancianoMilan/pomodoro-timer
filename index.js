
const body = document.body;
const timer = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const settingsBtn = document.getElementById('settingsBtn');
const settingsModal = document.querySelector('.settingsModal');
const timerButton = document.getElementById('timerButton');
const breakButton = document.getElementById('breakButton');
const breakTimer = document.getElementById('breakTimer');
const minutesDuration = document.getElementById('minutesDuration');
const breakMinutesDuration = document.getElementById('breakMinutesDuration');
const overlay = document.getElementById('overlay');
const theme = document.getElementById('theme');
const savedTheme = localStorage.getItem('background');
const confirmBtn = document.getElementById('confirmBtn');
const cancelBtn = document.getElementById('cancelBtn');
const confirmationModalContainer = document.querySelector('.confirmationModalContainer')
const confirmationModalText = document.getElementById('confirmationModalText')
// When loading
let timeLeft = parseInt(localStorage.getItem('minutesDuration')) || 1500; // seconds
let breakTimeLeft = parseInt(localStorage.getItem('breakMinutesDuration')) || 300; // seconds
updateTimer();

if (localStorage.getItem('minutesDuration')){
    minutesDuration.value = localStorage.getItem('minutesDuration');
    updateTimer();
}else{
    minutesDuration.value = 1500;
    updateTimer();
}
if(localStorage.getItem('breakMinutesDuration')) {
    breakMinutesDuration.value = localStorage.getItem('breakMinutesDuration');
    updateBreakTimer();
}else{
    breakMinutesDuration.value = 300;
    updateBreakTimer();
}
if(savedTheme){
    body.classList.add(`theme-${savedTheme}`);
    theme.value = savedTheme;
}

// Functions
let breakClock;
let clock;
let currentMode = "work";
function updateTitle(){
    if(currentMode === "work"){
        document.title = `Pomodoro Timer || ${timer.innerText}`;
    } else{
        document.title = `Pomodoro Timer || ${breakTimer.innerText}`
    }
}
function updateTimer(){
    const minutes = Math.floor(timeLeft / 60);
    const seconds = Math.floor(timeLeft % 60);
    timer.innerHTML = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}
function updateBreakTimer() {
    const minutes = Math.floor(breakTimeLeft / 60);
    const seconds = Math.floor(breakTimeLeft % 60);
    breakTimer.innerHTML = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}
function startUI(){
    startBtn.classList.add('hidden');
    pauseBtn.classList.remove('hidden');
    timer.style.opacity = "1";
    breakTimer.style.opacity = '1';
}
function resetUI(){
    startBtn.classList.remove('hidden');
    pauseBtn.classList.add('hidden');
    timer.style.opacity = "1";
    breakTimer.style.opacity = "1";
}
function modeSwitch(){
    clearInterval(clock);
    clearInterval(breakClock);
    timeLeft = parseInt(localStorage.getItem('minutesDuration')) || parseInt(minutesDuration.value);
    breakTimeLeft = parseInt(localStorage.getItem('breakMinutesDuration')) || parseInt(breakMinutesDuration.value);
    updateBreakTimer();
    updateTimer();
    resetUI();
}
function breakMode(){
    modeSwitch();
    currentMode = "break";
    breakTimer.classList.remove('hidden');
    timer.classList.add('hidden');
    timerButton.classList.remove('active');
    breakButton.classList.add('active');
}
function workMode(){
    modeSwitch();
    currentMode = "work";
    breakTimer.classList.add('hidden');
    timer.classList.remove('hidden');
    timerButton.classList.add('active');
    breakButton.classList.remove('active');
}
function startTimer(){
    if(currentMode === "work"){
        clock = setInterval(() =>{
        timeLeft--;
        updateTimer();
        updateTitle();
        if(timeLeft === 0){
            alert("Time's up!");
            clearInterval(clock);
            clock = null;
            timeLeft = parseInt(localStorage.getItem('minutesDuration')) || 1500;
            updateTimer();
            resetUI();
            updateTitle();
        }
        }, 1000);
        startUI();
    } else if(currentMode === "break"){
        breakClock = setInterval(() => {
            breakTimeLeft--;
            updateBreakTimer();
            updateTitle();
            if(breakTimeLeft === 0){
                alert("Break time's done!");
                clearInterval(breakClock);
                breakClock = null
                breakTimeLeft = parseInt(localStorage.getItem('breakMinutesDuration')) || 300;
                updateBreakTimer();
                resetUI();
                updateTitle();
            }
        }, 1000)
        startUI();
    }
}
function pauseTimer(){
    if(currentMode === "work"){
        clearInterval(clock);
        startBtn.classList.remove('hidden');
        pauseBtn.classList.add('hidden');
        timer.style.opacity = "0.7";
    }else if(currentMode === "break"){
        clearInterval(breakClock);
        startBtn.classList.remove('hidden');
        pauseBtn.classList.add('hidden');
        breakTimer.style.opacity = "0.7";
    }
    
}
function resetTimer(){
    if(currentMode === 'work'){
        clearInterval(clock);
        clock = null;
        timeLeft = parseInt(localStorage.getItem('minutesDuration')) || 1500;
        updateTimer();
        resetUI();
        updateTitle();
        
    }else if(currentMode === 'break'){
        clearInterval(breakClock);
        breakClock = null;
        breakTimeLeft = parseInt(localStorage.getItem('breakMinutesDuration')) || 300;
        updateBreakTimer();
        resetUI();
        updateTitle();
    }
}

// Event listeners
minutesDuration.addEventListener('change', () => {
    clearInterval(clock);
    resetUI();
    timeLeft = parseInt(minutesDuration.value);  // value is already seconds
    updateTimer(); // updates display to MM:SS
    overlay.classList.toggle("hidden");
    updateTitle()
    localStorage.setItem('minutesDuration', minutesDuration.value);
    
});
breakMinutesDuration.addEventListener('change', () => {
    breakTimeLeft = parseInt(breakMinutesDuration.value);
    clearInterval(breakClock);
    resetUI();
    updateBreakTimer();
    overlay.classList.toggle("hidden");
    updateTitle();
    localStorage.setItem('breakMinutesDuration', breakMinutesDuration.value);
});
timerButton.addEventListener('click', () => {
    if(breakClock){
        confirmationModalContainer.classList.remove('hidden');
        confirmationModalText.innerText = "Break mode is still running. Do you want to switch to work mode?";
    } else if(!breakClock){
        workMode();
        updateTitle();
        
    }
});
breakButton.addEventListener('click', () => {
    if(clock){
        confirmationModalContainer.classList.remove('hidden');
        confirmationModalText.innerText = "Work mode is still running. Do you want to switch to break mode?";

    } else if(!clock){
        breakMode();
        updateTitle();
    }
});
confirmBtn.addEventListener('click', () => {
    if(currentMode === "work"){
        breakMode();
        clock = null;
        updateTitle();
        confirmationModalContainer.classList.add('hidden');
       
    } else{
        workMode();
        breakClock = null;
        updateTitle();
        confirmationModalContainer.classList.add('hidden');
    }
});
cancelBtn.addEventListener('click', () => {
    confirmationModalContainer.classList.add('hidden');
})
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
settingsBtn.addEventListener("click", () => {
  overlay.classList.toggle("hidden"); // show modal
});
theme.addEventListener('change', () => {
    body.classList.forEach(cls => {
        if(cls.startsWith('theme-')){
            body.classList.remove(cls);
        }
    })  
    body.classList.add(`theme-${theme.value}`);
    overlay.classList.add('hidden');
    localStorage.setItem('background', theme.value);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !overlay.classList.contains("hidden")) {
    overlay.classList.add("hidden");
  }
});
overlay.addEventListener("click", (e) => {
  if (!e.target.closest(".settingsModal")) {
    overlay.classList.add("hidden");
  }
});
confirmationModalContainer.addEventListener('click', (e) => {
    if (e.target === confirmationModalContainer) {
        confirmationModalContainer.classList.add('hidden');
    }
});
