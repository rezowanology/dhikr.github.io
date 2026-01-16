const countEl = document.getElementById('count');
const tasbihDoneEl = document.getElementById('tasbih-done');
const spiritualGoalEl = document.getElementById('spiritual-goal');
const incrementBtn = document.getElementById('increment-btn');
const resetBtn = document.getElementById('reset-btn');
const setBtn = document.getElementById('set-btn');
const successMessageEl = document.getElementById('success-message');

let count = 0;
let tasbihDone = 0;
let spiritualGoal = 0;

// Update Display Info
function updateInfo() {
    const maxVal = document.getElementById('max-count').value || 0;
    const cycleVal = document.getElementById('cycle-count').value || 0;
    document.getElementById("set-cnt").textContent = maxVal;
    document.getElementById("set-cycle").textContent = cycleVal;
}

function setValues() {
    const maxCount = parseInt(document.getElementById('max-count').value);
    const cycleCount = parseInt(document.getElementById('cycle-count').value);

    if (maxCount > 0 && cycleCount > 0) {
        successMessageEl.textContent = 'Goal set successfully';
        incrementBtn.disabled = false;
        resetBtn.disabled = false;
        updateInfo();
        setTimeout(() => successMessageEl.textContent = '', 2000);
    } else {
        successMessageEl.textContent = 'Enter valid numbers';
    }
}

function reset() {
    count = 0;
    tasbihDone = 0;
    spiritualGoal = 0;
    countEl.textContent = 0;
    tasbihDoneEl.textContent = 0;
    spiritualGoalEl.textContent = 0;
    incrementBtn.disabled = true;
    resetBtn.disabled = true;
    document.getElementById('max-count').value = '';
    document.getElementById('cycle-count').value = '';
    updateInfo();
}

incrementBtn.addEventListener('click', () => {
    const maxCount = parseInt(document.getElementById('max-count').value);
    const cycleCount = parseInt(document.getElementById('cycle-count').value);
    
    count++;
    countEl.textContent = count;

    if (count >= maxCount) {
        tasbihDone++;
        tasbihDoneEl.textContent = tasbihDone;
        count = 0;
        countEl.textContent = count;

        if (tasbihDone % cycleCount === 0) {
            spiritualGoal++;
            spiritualGoalEl.textContent = spiritualGoal;
            successMessageEl.textContent = 'Goal Reached! SubhanAllah';
            
            // Subtle haptic feel: Disable button briefly
            incrementBtn.disabled = true;
            setTimeout(() => {
                successMessageEl.textContent = '';
                incrementBtn.disabled = false;
            }, 2500);
        }
    }
});

setBtn.addEventListener('click', setValues);
resetBtn.addEventListener('click', reset);