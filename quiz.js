let currentIndex = 0;
let locked = false;
let autoNext;

function loadQuestion() {
    locked = false;
    clearTimeout(autoNext);

    const q = questions[currentIndex];
    document.getElementById("question").innerText = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((text, index) => {
        const div = document.createElement("div");
        div.className = "option";
        div.innerText = text;
        div.onclick = () => selectAnswer(div, index);
        optionsDiv.appendChild(div);
    });

    updateProgress();
}

function selectAnswer(element, index) {
    if (locked) return;
    locked = true;

    const q = questions[currentIndex];
    const allOptions = document.querySelectorAll(".option");

    allOptions[q.correct].classList.add("correct");
    if (index !== q.correct) {
        element.classList.add("wrong");
    }

    autoNext = setTimeout(nextQuestion, 3000);
}

function nextQuestion() {
    if (currentIndex < questions.length - 1) {
        currentIndex++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion();
    }
}

function updateProgress() {
    const text = `Câu ${currentIndex + 1} / ${questions.length}`;
    document.getElementById("progressText").innerText = text;

    const percent = ((currentIndex + 1) / questions.length) * 100;
    document.getElementById("progressFill").style.width = percent + "%";
}

loadQuestion();
