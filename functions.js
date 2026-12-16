document.addEventListener('DOMContentLoaded', () => {
//Main list of colonies
    const colonies = {
        'georgia': 'Georgia',
        'south-carolina': 'South Carolina', 
        'north-carolina': 'North Carolina', 
        'virginia': "Virginia", 
        'maryland': "Maryland",
        'delaware': "Delaware",
        "pennsylvania": "Pennsylvania",
        "new-jersey": "New Jersey",
        "new-york": "New York",
        "connecticut": "Connecticut",
        "rhode-island": "Rhode Island",
        "massachusetts": "Massachusetts",
        "new-hampshire": "New Hampshire"

    };

    //Define Variables:
    const checkBtn = document.getElementById('check-answers-btn');
    const resetBtn = document.getElementById('reset-btn');
    const scoreDisplay = document.getElementById('score-display');
    const gradeDisplay = document.getElementById('grade-display');
    const allInputs = document.querySelectorAll('.input-row input');

    const timerDisplay = document.getElementById('timer-display');
    const bestTimeDisplay = document.getElementById('best-time-display');
    let seconds = 0;
    let timerInterval = null;

    const savedBest = localStorage.getItem('bestColoniesTime');
    if (savedBest && bestTimeDisplay) {
        bestTimeDisplay.textContent = "Best Time: " + savedBest;
    }

    function startTimer() {
        if (timerInterval) return;
        timerInterval = setInterval(() => {
            seconds += 1;
            if (timerDisplay) timerDisplay.textContent = "Time: " + seconds;
        }, 1000);
    }

    allInputs.forEach(input =>{
        const colonyKey = input.parentElement.dataset.colony;
        const matchingPin = document.querySelector('.map-pin[data-colony="' + colonyKey + '"]');
        input.addEventListener('focus', () =>{
            if (matchingPin) matchingPin.classList.add("active")
        });
        input.addEventListener('blur', () =>{
            if (matchingPin) matchingPin.classList.remove("active")
        })

    });

    function stopTimer() {
        clearInterval(timerInterval);
        timerInterval = null;

    }

    allInputs.forEach(input => {
        input.addEventListener('input', startTimer);
    });

    //Defines a on event function
    function checkAnswer() {
        let correctCount = 0
        const totalQuestions = Object.keys(colonies).length;

        allInputs.forEach(input => {
            let correctionSpan = input.parentElement.querySelector(".correction-text");
            const parentId = input.parentElement.dataset.colony;
            const statusIcon = input.parentElement.querySelector('.status-icon');

            const userAnswer = input.value.trim().toLowerCase();
            const correctAnswer = colonies[parentId].toLowerCase();

            statusIcon.classList.remove('correct', 'incorrect');

            //Checks if the user answer is equivalent to the set correct answer
            if (userAnswer == correctAnswer) {
                correctCount += 1;
                statusIcon.classList.add('correct');
                input.disabled = true;
                if (correctionSpan) correctionSpan.remove();
            }

            else {
                statusIcon.classList.add('incorrect');
                if (!correctionSpan) {
                    correctionSpan = document.createElement("span");
                    correctionSpan.className = 'correction-text';
                    input.parentElement.appendChild(correctionSpan)
                }
            correctionSpan.textContent = colonies[parentId];
            }
        });


                    if (totalQuestions == correctCount) {
                stopTimer();
                const currentBest = localStorage.getItem('bestColoniesTime');
                if (!currentBest || seconds < Number(currentBest)) {
                    localStorage.setItem("bestColoniesTime", String(seconds));
                    if (bestTimeDisplay) bestTimeDisplay.textContent = "Best Time: " + seconds;
                }
            }
        
        scoreDisplay.textContent = correctCount + "/" + totalQuestions;
        
        //Percent Formula
        const percentage = (correctCount/totalQuestions) * 100;

        //Conditional that checks your grade and gives output
        let grade = "";
        if (percentage == 100) {
            grade = "Great Job! You Mastered the 13 colonies!"
        }

        else if (percentage >= 85) {
            grade = "Nice Try! Keep Practicing to Improve!"
        }

        else {
            grade = "You Need to Spend Some More Time Studying!"
        }
        gradeDisplay.textContent = grade;
    }

    //Define a on event function
    function resetQuiz() {
        allInputs.forEach(input => {
            const correctionSpan = input.parentElement.querySelector('.correction-text');
            if (correctionSpan) {
                correctionSpan.remove();
            }
            input.value = "";
            input.disabled = false;
            const statusIcon = input.parentElement.querySelector('.status-icon');
            statusIcon.classList.remove('correct', 'incorrect');
        });

        scoreDisplay.textContent = "0 / 13";
        gradeDisplay.textContent = "";

        stopTimer();
        seconds = 0
        if (timerDisplay) timerDisplay.textContent = "Time: 0s" 
    }


    const showAnswersBtn = document.getElementById('show-answers-btn');

    if (showAnswersBtn) {
        showAnswersBtn.addEventListener("click", () => {
            stopTimer();
            allInputs.forEach(input => {
                const parentId = input.parentElement.dataset.colony;
                let correctionSpan = input.parentElement.querySelector('.correction-text');
                if (!correctionSpan) {
                    correctionSpan = document.createElement('span');
                    correctionSpan.className = 'correction-text';
                    input.parentElement.appendChild(correctionSpan);
                }
                correctionSpan.textContent = colonies[parentId];
                input.disabled = true;
            });
        });
    }

    //Function call based on onscreen events (click)
    checkBtn.addEventListener('click', checkAnswer);
    resetBtn.addEventListener('click', resetQuiz);




});