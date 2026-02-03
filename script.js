const input = document.getElementById("input");
const highlight = document.getElementById("highlight");
const wordCountDisplay = document.getElementById("wordCount");
const message = document.getElementById("message");
const timeLeftDisplay = document.getElementById("timeLeft");
const levelDisplay = document.getElementById("level");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

/* ================= LEVEL DATA ================= */
const levels = [
    {
        time: 45,
        texts: [
            "JavaScript is the language of the web.",
            "JavaScript helps create dynamic web pages.",
            "JavaScript runs directly inside the browser.",
            "JavaScript improves user interaction.",
            "JavaScript is essential for frontend development."
        ]
    },
    {
        time: 33,
        texts: [
            "JavaScript powers modern interactive web applications.",
            "Asynchronous JavaScript enables non-blocking operations.",
            "JavaScript frameworks simplify complex UI development.",
            "JavaScript enhances performance through efficient execution.",
            "JavaScript supports scalable application architectures."
        ]
    },
    {
        time: 25,
        texts: [
            "Advanced JavaScript concepts include closures, hoisting, and prototypal inheritance.",
            "Efficient JavaScript code requires memory optimization and event loop understanding.",
            "JavaScript engines optimize execution using just-in-time compilation."
        ]
    }
];

let level = 0;              // 0 = Level 1
let successCount = 0;
let timer = null;
let timeLeft = 0;
let started = false;
let levelCleared = false;
let currentText = "";

/* ================= INIT ================= */
loadNewScript();

/* ================= EVENTS ================= */
startBtn.addEventListener("click", startTest);
resetBtn.addEventListener("click", resetTest);

/* ================= LOAD SCRIPT ================= */
function loadNewScript() {
    const levelData = levels[level];

    currentText = levelData.texts[successCount % levelData.texts.length];

    // ✅ SHOW THE SCRIPT ON SCREEN
    document.getElementById("quote").textContent = currentText;

    timeLeft = levelData.time;
    timeLeftDisplay.textContent = timeLeft;
    levelDisplay.textContent = level + 1;

    input.value = "";
    input.disabled = true;
    highlight.innerHTML = "";
    wordCountDisplay.textContent = 0;
    message.textContent = "";

    started = false;
    levelCleared = false;
}


/* ================= START TEST ================= */
function startTest() {
    clearInterval(timer);

    input.disabled = false;
    input.focus();
    started = true;

    timer = setInterval(() => {
        timeLeft--;
        timeLeftDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            input.disabled = true;
            started = false;
            message.textContent = "⏰ Time’s up! Try again.";
        }
    }, 1000);
}

/* ================= INPUT HANDLER ================= */
input.addEventListener("input", () => {
    if (!started) return;

    const typedText = input.value;
    const typedWords = typedText.trim() === "" ? [] : typedText.trim().split(/\s+/);
    const targetWords = currentText.split(" ");

    wordCountDisplay.textContent = typedWords.length;
    renderTypingHighlight(typedWords, targetWords);

    // 🔒 STRICT SUCCESS CHECK (case + punctuation)
    const allWordsTyped = typedWords.length === targetWords.length;
    const lastWordCompleted =
        input.value.endsWith(" ") || typedText.trim().length === currentText.length;

    if (
        allWordsTyped &&
        lastWordCompleted &&
        typedText.trim() === currentText
    ) {
        clearInterval(timer);
        input.disabled = true;
        started = false;
        levelCleared = true;
        message.textContent = "🎉 Congrats! You got it.";
    }
});

/* ================= HIGHLIGHT ================= */
function renderTypingHighlight(typedWords, targetWords) {
    highlight.innerHTML = "";

    typedWords.forEach((word, index) => {
        const span = document.createElement("span");
        span.textContent = word;

        const isLastWord = index === typedWords.length - 1;
        const endsWithSpace = input.value.endsWith(" ");

        if (
            targetWords[index] &&
            word !== targetWords[index] &&
            (!isLastWord || endsWithSpace)
        ) {
            span.classList.add("wrong");
        }

        highlight.appendChild(span);
        highlight.appendChild(document.createTextNode(" "));
    });
}

/* ================= RESET ================= */
function resetTest() {
    clearInterval(timer);

    if (levelCleared) {
        successCount++;

        // After 5 successes → next level
        if (successCount === 5 && level < levels.length - 1) {
            level++;
            successCount = 0;
            message.textContent = `🎯 Level ${level + 1} unlocked!`;
        }
    }

    loadNewScript();
}
