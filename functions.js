document.addEventListener('DOMContentLoaded', () => {
//Main list of colonies
    const colonies = {
        'georgia': 'Georgia',
        'south-carolina': 'South Carolina', 
        'north-carolina': 'North carolina', 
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


    //Defines a on event function
    function checkAnswer() {
        let correctCount = 0
        allInputs.forEach(input => {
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
            }

            else {
                statusIcon.classList.add('incorrect');
            }
        });

        const totalQuestions = Object.keys(colonies).length;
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
            input.value = "";
            input.disabled = false;
            const statusIcon = input.parentElement.querySelector('.status-icon');
            statusIcon.classList.remove('correct', 'incorrect');
        });

        scoreDisplay.textContent = "0 / 13";
        gradeDisplay.textContent = "";
    }

    //Function call based on onscreen events (click)
    checkBtn.addEventListener('click', checkAnswer);
    resetBtn.addEventListener('click', resetQuiz);




});