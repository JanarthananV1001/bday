
const recap = document.getElementById("recap");

const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");
const continueBtn = document.getElementById("continueBtn");

const intro = document.getElementById("intro");
const mainPage = document.getElementById("mainPage");

// Every click reveals the next item.
const memories = [

    "So long, yet felt so short.",

    "We first meet on Christmas, by a random hindi bloke's invitation",

    '"WELCOME" you said, then through SG\'s invitation you arrived at RGS',

    "RGS, wow, what a memory.",

    'I was only there to help with SG\'s chat, but ya taught me OwO properly, rather than..."Owo cf all"',

    "And then, we started talking everyday, tea after tea after tea",

    "Slowly I got to know more and more pups because of ya, and I actually enjoyed discord for the second time ever",

    "The issue with [REDACTED] and [REDACTED] were a nuisance, but nonetheless, good tea~",

    "Though the new year did start off with a bang...not in the best way. Rip. Hey, at least we got NGH!",

    "Though y'all rebuilt it! And made it fun again, until of course, another pup had to be [REDACTED]",

    "I remember the January holidays, where I talked to [REDACTED] and gave him therapy XD",

    "Though things got very sad for ya, you seemed to have bounced back, making OwO paradise your new paradise!!",

    "There again, I met new pups that are still ever so close to meeeee, we had a tonna chats, events, games, etc etc etc",

    "Thennn oh, this funny part, for a moment, I had actually thought the only reason ya kept me 'round was to eventually call and see if I was [REDACTED] TwT welp, at least that's confirmed",

    "Then ya became admin, and woo woo waa waa you became the OWNER!?",

    "And amidst all this, the group study ya had, and then the vynny and prateek tea, big ones of that. Remember how much we just milked those guys, and then just often nights we sharescreen and spill~",

    "Did I forget about the Venom tea? Goodness, that was something. I saw a fucking dick. Well, at least it was worth the OwO....and tea ig.....what a weirdo he was.",

    "And just when I thought he was a weirdo Cubic shows up literally out of NOWHERE??? LIKE WHAT? WHY? I gen thought you had set it up T~T",

    "And the issue between [REDACTED] and very unexpectedly, [REDACTED] too, that put ya down hard too. Can't believe it still, but hey, at least got married on....feb 20th!",

    "Then, you had finished with the boards, and finally JEE mission had started. Woof.",

    "Somewhere in the middle, you also had more misfortune with [REDACTED], ya felt veryyy sad bout it too. Reasonably so...",

    "But hey, despite all that struggle, ya managed to focus on studies! Ya even listened to me when I asked you to make a new sep acc! Jussst for me (kinda)!",

    "And then eventually our talkings slowlyyy reduced, but still kept up with eachother",

    "You had one final, one of the biggest tangle with [REDACTED], which took ya lotta strength to uh, overcome. But glad ya found it...I think? Taboon",

    "And oh, how can we NOT highlight the minecraft phase <3",

    "This little kitty got a lil too greedy and forgot about its owner!? How dare it! And it was punished(?) rightfully so",

    "Then what else....oh yes I made you cry! :D lovely!!! <we can get deco gng trust>",

    "Well, this is all the highlights I could think of in this 1 hour I have, uh hope it didn't take too much of yer time! And lmk if I miss sum :3",

    "BLANK",

    "Glad I met ya :D"
];

let currentIndex = 0;

function showMainPage() {
    intro.hidden = true;
    mainPage.hidden = false;
}

nextBtn.addEventListener("click", function () {

    const memory = memories[currentIndex];

    if (memory === "BLANK") {

        recap.innerHTML = "";

    } else {

        const paragraph = document.createElement("p");

        paragraph.textContent = memory;

        recap.appendChild(paragraph);

    }

    currentIndex++;

    if (currentIndex === memories.length) {

        nextBtn.hidden = true;
        continueBtn.hidden = false;

    }

});

skipBtn.addEventListener("click", showMainPage);

continueBtn.addEventListener("click", showMainPage);


/* ============================= */
/* MAIN PAGE TAB NAVIGATION */
/* ============================= */

const tabButtons = document.querySelectorAll(".tabBtn");
const tabPanels = document.querySelectorAll(".tabPanel");

const filesLanding = document.getElementById("filesLanding");
const quizExperience = document.getElementById("quizExperience");

tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        // Remove active styling from all tabs
        tabButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Hide all tab panels
        tabPanels.forEach(function (panel) {
            panel.hidden = true;
        });

        // Reset the first tab to its landing screen
        quizExperience.hidden = true;
        filesLanding.hidden = false;

        // Activate the selected tab
        button.classList.add("active");

        const selectedTab = button.dataset.tab;
        document.getElementById(selectedTab).hidden = false;

        // If the first tab is selected, open the quiz
        if (selectedTab === "files") {
            filesLanding.hidden = true;
            quizExperience.hidden = false;
        }
    });
});


/* ============================= */
/* QUIZ LOGIC */
/* ============================= */

const quizRules = document.getElementById("quizRules");
const quizGame = document.getElementById("quizGame");
const quizResult = document.getElementById("quizResult");

const quizStartBtn = document.getElementById("quizStartBtn");
const quizActionBtn = document.getElementById("quizActionBtn");
const quizHomeBtn = document.getElementById("quizHomeBtn");

const questionNumber = document.getElementById("questionNumber");
const quizScore = document.getElementById("quizScore");
const questionText = document.getElementById("questionText");
const optionsGrid = document.getElementById("optionsGrid");
const quizFeedback = document.getElementById("quizFeedback");
const finalScore = document.getElementById("finalScore");


const questions = [
    {
        question: "What is Addie's age?",
        options: ["17", "11", "24", "IDFK"],
        answer: "11"
    },
    {
        question: "What's Addie's favourite color?",
        options: ["Purple", "Blue", "Black", "IDFK"],
        answer: "IDFK"
    },
    {
        question: "What's Addie's favourite ice cream flavor?",
        options: ["Strawberry", "Chocolate", "Blueberry", "IDFK"],
        answer: "Blueberry"
    },
    {
        question: "What's Addie's favourite subject?",
        options: ["Maths", "Physics", "Chemistry", "IDFK"],
        answer: "IDFK"
    },
    {
        question: "What does Addie hate the most?",
        options: ["Liars", "Tight schedules", "Alannie :<", "IDFK"],
        answer: "IDFK"
    },
    {
        question: "What's Addie's height?",
        options: ["5'3", "6'1", "4'2", "IDFK"],
        answer: "4'2"
    },
    {
        question: "What's Addie's favourite word?",
        options: ["Nigger", "Nigger", "Nigger", "Nigger"],
        answer: "ALL"
    },
    {
        question: "What's Addie's favourite thing about a man?",
        options: ["Voice", "Height", "Abs", "Alan"],
        answer: "NONE"
    },
    {
        question: "What's Addie's favourite chore?",
        options: ["Cooking", "Cleaning", "Dishwashing", "Lazy ass mf"],
        answer: "Cooking"
    },
    {
        question: "Who is the best?",
        options: ["Addie", "Alan"],
        answer: "Addie"
    }
];


let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let submitted = false;


/* ============================= */
/* START QUIZ */
/* ============================= */

quizStartBtn.addEventListener("click", function () {

    quizRules.hidden = true;
    quizGame.hidden = false;
    quizResult.hidden = true;

    currentQuestion = 0;
    score = 0;

    showQuestion();
});


/* ============================= */
/* DISPLAY QUESTION */
/* ============================= */

function showQuestion() {

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `QUESTION ${currentQuestion + 1}/10`;

    quizScore.textContent = `SCORE: ${score}`;

    questionText.textContent = q.question;

    optionsGrid.innerHTML = "";
    quizFeedback.textContent = "";

    selectedAnswer = null;
    submitted = false;

    quizActionBtn.textContent = "SUBMIT";

    q.options.forEach(function (option, index) {

        const wrapper = document.createElement("div");
        wrapper.className = "optionWrapper";

        const button = document.createElement("button");
        button.className = "optionBtn";
        button.textContent = option;

        button.addEventListener("click", function () {

            if (submitted) return;

            selectedAnswer = index;

            document.querySelectorAll(".optionBtn").forEach(function (btn) {
                btn.style.outline = "none";
            });

            button.style.outline = "3px solid white";
        });

        wrapper.appendChild(button);
        optionsGrid.appendChild(wrapper);
    });
}


/* ============================= */
/* SUBMIT ANSWER / NEXT QUESTION */
/* ============================= */

quizActionBtn.addEventListener("click", function () {

    // First click: submit answer

    if (!submitted) {

        if (selectedAnswer === null) {
            quizFeedback.textContent = "Pick one first :<";
            return;
        }

        submitted = true;

        const q = questions[currentQuestion];
        const buttons = document.querySelectorAll(".optionBtn");

        buttons.forEach(function (button) {
            button.disabled = true;
        });


        // Q7: All answers are correct

        if (q.answer === "ALL") {

            buttons.forEach(function (button) {
                button.classList.add("correct");
            });

            score++;
        }


        // Q8: All answers are wrong

        else if (q.answer === "NONE") {

            buttons.forEach(function (button) {
                button.classList.add("wrong");
            });
        }


        // Normal questions

        else {

            const correctIndex = q.options.indexOf(q.answer);

            if (selectedAnswer === correctIndex) {

                buttons[selectedAnswer].classList.add("correct");
                score++;

            } else {

                buttons[selectedAnswer].classList.add("wrong");
                buttons[correctIndex].classList.add("correct");
            }
        }


        // Q10: Show captions only after submission

        if (currentQuestion === 9) {

            const addieCaption = document.createElement("span");
            addieCaption.className = "optionCaption";
            addieCaption.textContent = "best of the best";

            const alanCaption = document.createElement("span");
            alanCaption.className = "optionCaption";
            alanCaption.textContent = "the rest of the guest";

            buttons[0].parentElement.appendChild(addieCaption);
            buttons[1].parentElement.appendChild(alanCaption);

            if (selectedAnswer === 1) {

                const alanMessage = document.createElement("span");
                alanMessage.className = "optionCaption";
                alanMessage.textContent = "aww, ty";

                buttons[1].parentElement.appendChild(alanMessage);
            }
        }


        quizScore.textContent = `SCORE: ${score}`;

        if (q.answer === "ALL") {
            quizFeedback.textContent = "Correct!";
        } else if (q.answer === "NONE") {
            quizFeedback.textContent = "Incorrect!";
        } else {
            quizFeedback.textContent =
                selectedAnswer === q.options.indexOf(q.answer)
                    ? "Correct!"
                    : "Incorrect!";
        }


        // Q8 popup

        if (currentQuestion === 7) {
            showLesbianPopup();
        }


        // Change button after submitting

        quizActionBtn.textContent =
            currentQuestion === 9 ? "SPLENDID" : "NEXT";

        return;
    }


    // Second click: move forward or show final score

    if (currentQuestion === 9) {

        quizGame.hidden = true;
        quizResult.hidden = false;

        finalScore.textContent = `${score} / 10`;

    } else {

        currentQuestion++;
        showQuestion();
    }
});


/* ============================= */
/* Q8 POPUP */
/* ============================= */

function showLesbianPopup() {

    const popup = document.createElement("div");
    popup.className = "quizPopup";

    popup.innerHTML = `
        <div class="quizPopupContent">
            <h2>🚨🚨 LESBIAN 🚨🚨</h2>
            <button id="lesbianTrueBtn">true</button>
        </div>
    `;

    document.body.appendChild(popup);

    document.getElementById("lesbianTrueBtn").addEventListener("click", function () {
        popup.remove();
    });
}


/* ============================= */
/* RETURN TO MAIN BIRTHDAY PAGE */
/* ============================= */

quizHomeBtn.addEventListener("click", function () {

    // Reset quiz screens
    quizResult.hidden = true;
    quizGame.hidden = true;
    quizRules.hidden = false;

    // Hide quiz and restore the landing text
    quizExperience.hidden = true;
    filesLanding.hidden = false;

    // Return to the main page
    document.getElementById("mainPage").hidden = false;

    // Show the first tab as selected
    tabButtons.forEach(function (btn) {
        btn.classList.remove("active");
    });

    tabPanels.forEach(function (panel) {
        panel.hidden = true;
    });

    document.querySelector('[data-tab="files"]').classList.add("active");
    document.getElementById("files").hidden = false;

    // Reset quiz values for another playthrough
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    submitted = false;
});

/* ============================= */
/* CLICK ME PRANK LOGIC */
/* ============================= */

const prankScreen1 = document.getElementById("prankScreen1");
const prankScreen2 = document.getElementById("prankScreen2");
const prankScreen3 = document.getElementById("prankScreen3");
const prankScreen4 = document.getElementById("prankScreen4");

const getOutBtn = document.getElementById("getOutBtn");
const yayBtn = document.getElementById("yayBtn");
const lesbianBtn = document.getElementById("lesbianBtn");

const prankScreens = [
    prankScreen1,
    prankScreen2,
    prankScreen3,
    prankScreen4
];

function showPrankScreen(selectedScreen) {
    prankScreens.forEach(function (screen) {
        screen.hidden = true;
    });

    selectedScreen.hidden = false;
}


// First screen → Gift screen

getOutBtn.addEventListener("click", function () {
    showPrankScreen(prankScreen2);
});


// Gift screen → Gooner ending

yayBtn.addEventListener("click", function () {
    showPrankScreen(prankScreen4);
});


// Gift screen → Lesbian ending

lesbianBtn.addEventListener("click", function () {
    showPrankScreen(prankScreen3);
});


// Both endings → Main birthday page

document.querySelectorAll(".prankHomeBtn").forEach(function (button) {

    button.addEventListener("click", function () {

        showPrankScreen(prankScreen1);

        // Return to the main page
        document.getElementById("mainPage").hidden = false;

        // Reset active tab to the first one
        tabButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        tabPanels.forEach(function (panel) {
            panel.hidden = true;
        });

        document.querySelector('[data-tab="files"]').classList.add("active");
        document.getElementById("files").hidden = false;

        quizExperience.hidden = true;
        filesLanding.hidden = false;
    });
});

/* CAPTCHA CHALLENGE */

const captchaCanvas = document.getElementById("captchaCanvas");
const ctx = captchaCanvas.getContext("2d");

const captchaInput = document.getElementById("captchaInput");
const captchaSubmit = document.getElementById("captchaSubmit");
const captchaMessage = document.getElementById("captchaMessage");
const captchaProgress = document.getElementById("captchaProgress");

const captchaAnswers = ["c69jv", "nigger"];

let captchaIndex = 0;

function drawCaptcha(answer) {

    ctx.clearRect(0, 0, captchaCanvas.width, captchaCanvas.height);

    // Background
    ctx.fillStyle = "#e5e0d7";
    ctx.fillRect(0, 0, 320, 110);

    // Interference lines
    for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        ctx.moveTo(Math.random() * 320, Math.random() * 110);
        ctx.lineTo(Math.random() * 320, Math.random() * 110);
        ctx.strokeStyle = "#99918a";
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // CAPTCHA text
    const characters = answer.split("");
    const spacing = 280 / characters.length;

    characters.forEach(function (character, i) {

        ctx.save();

        const x = 20 + spacing * i + spacing / 2;
        const y = 57 + Math.random() * 15 - 7;

        ctx.translate(x, y);
        ctx.rotate((Math.random() - 0.5) * 0.35);

        ctx.font = "bold 36px Arial";
        ctx.fillStyle = "#29212b";
        ctx.textAlign = "center";
        ctx.fillText(character, 0, 0);

        ctx.restore();
    });

    // Noise dots
    for (let i = 0; i < 100; i++) {
        ctx.fillStyle = "#77716c";
        ctx.fillRect(
            Math.random() * 320,
            Math.random() * 110,
            2,
            2
        );
    }
}

function loadCaptcha() {

    captchaProgress.textContent =
        "CAPTCHA " + (captchaIndex + 1) + " of 2";

    drawCaptcha(captchaAnswers[captchaIndex]);

    captchaInput.value = "";
    captchaMessage.textContent = "";
    captchaInput.focus();
}

captchaSubmit.addEventListener("click", function () {

    const answer = captchaInput.value.trim().toLowerCase();

    if (answer !== captchaAnswers[captchaIndex]) {
        captchaMessage.textContent = "nope, try again";
        captchaInput.value = "";
        captchaInput.focus();
        return;
    }

    captchaIndex++;

    if (captchaIndex < captchaAnswers.length) {
        loadCaptcha();
    } else {
        captchaChallenge.hidden = true;
        oddOneOutChallenge.hidden = false;
        startOddOneOut();
    }
});

/* ============================= */
/* ODD ONE OUT CHALLENGE */
/* ============================= */

const oddOneOutChallenge = document.getElementById("oddOneOutChallenge");
const oddGrid = document.getElementById("oddGrid");
const oddProgress = document.getElementById("oddProgress");
const oddMessage = document.getElementById("oddMessage");

let oddRound = 1;

// Shuffle an array randomly
function shuffleArray(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

// Generate the randomized number grid
function generateNumberGrid() {

    // 65 different even numbers
    let numbers = [];

    for (let i = 2; i <= 130; i += 2) {
        numbers.push(i);
    }

    // Select 15 random numbers to duplicate
    let duplicates = shuffleArray([...numbers]).slice(0, 15);

    numbers.push(...duplicates);

    // Add the unique odd number
    numbers.push(1);

    // Randomize all 81 positions
    return shuffleArray(numbers);
}

// Start a round
function startOddOneOut() {

    oddGrid.innerHTML = "";
    oddMessage.textContent = "";

    oddProgress.textContent = "Round " + oddRound + " of 2";

    let items = [];

    if (oddRound === 1) {

        // 81 stars, with the odd star at row 8, column 7
        for (let i = 0; i < 81; i++) {
            items.push(i === 69 ? "🌟" : "⭐");
        }

    } else {

        items = generateNumberGrid();

    }

    items.forEach(function (item, index) {

        const cell = document.createElement("button");

        cell.className = "oddCell";
        cell.textContent = item;

        cell.addEventListener("click", function () {

            const isCorrect = oddRound === 1
                ? index === 69
                : item === 1;

            if (!isCorrect) {

                cell.classList.add("wrong");
                oddMessage.textContent = "nope!";

                setTimeout(function () {
                    cell.classList.remove("wrong");
                    oddMessage.textContent = "";
                }, 600);

                return;
            }

            cell.classList.add("correct");

            // Prevent more clicks after a correct answer
            oddGrid.querySelectorAll("button").forEach(function (btn) {
                btn.disabled = true;
            });

            if (oddRound === 1) {

                oddMessage.textContent = "Correct!";

                setTimeout(function () {
                    oddRound = 2;
                    startOddOneOut();
                }, 800);

            } else {

                oddMessage.textContent = "Correct!";

                setTimeout(function () {
                    oddOneOutChallenge.hidden = true;
                    sequenceChallenge.hidden = false;
                    startSequence();
                }, 800);
            }



        });

        oddGrid.appendChild(cell);

    });

}

/* ============================= */
/* SEQUENCE CHALLENGE */
/* ============================= */

const sequenceChallenge = document.getElementById("sequenceChallenge");
const sequenceProgress = document.getElementById("sequenceProgress");
const sequenceTitle = document.getElementById("sequenceTitle");
const sequenceDisplay = document.getElementById("sequenceDisplay");
const sequenceInput = document.getElementById("sequenceInput");
const sequenceMessage = document.getElementById("sequenceMessage");
const sequenceSubmit = document.getElementById("sequenceSubmit");

const sequences = [
    {
        title: "Find the missing number",
        display: "2, 5, 11, 17, 23, ...",
        answer: "29"
    },
    {
        title: "Complete the sequence",
        display: "addie addie addie addiee addiee addieee addiee addieeee addieee addieeeeee ____?",
        answer: "addieee"
    }
];

let sequenceIndex = 0;

function startSequence() {

    const current = sequences[sequenceIndex];

    sequenceProgress.textContent =
        "Question " + (sequenceIndex + 1) + " of 2";

    sequenceTitle.textContent = current.title;
    sequenceDisplay.textContent = current.display;

    sequenceInput.value = "";
    sequenceMessage.textContent = "";

    sequenceInput.focus();
}

function checkSequence() {

    const answer = sequenceInput.value.trim().toLowerCase();

    if (answer !== sequences[sequenceIndex].answer.toLowerCase()) {

        sequenceMessage.textContent = "nupe!";
        sequenceInput.value = "";
        sequenceInput.focus();

        return;
    }

    sequenceIndex++;

    if (sequenceIndex < sequences.length) {

        startSequence();

    } else {

        sequenceMessage.textContent = "Correct!";

        sequenceSubmit.disabled = true;
        sequenceInput.disabled = true;

        setTimeout(function () {

            sequenceChallenge.hidden = true;
            simonChallenge.hidden = false;
            startSimon();

        }, 800);
    }
}

sequenceSubmit.addEventListener("click", checkSequence);

sequenceInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        checkSequence();
    }
});

/* ============================= */
/* SIMON SAYS CHALLENGE */
/* ============================= */

const simonChallenge = document.getElementById("simonChallenge");
const simonButtons = document.querySelectorAll(".simonButton");
const simonLevel = document.getElementById("simonLevel");
const simonMessage = document.getElementById("simonMessage");

const simonColors = ["red", "green", "blue", "yellow"];

let simonSequence = [];
let simonLevelNumber = 1;
let simonPlayerIndex = 0;
let simonPlaying = false;
let simonRun = 0;

// Pause helper
function simonDelay(ms) {
    return new Promise(function (resolve) {
        setTimeout(resolve, ms);
    });
}

// Highlight a colour
async function flashSimonButton(color, run) {

    const button = document.querySelector(
        '.simonButton[data-color="' + color + '"]'
    );

    button.classList.add("active");

    await simonDelay(450);

    // Ignore old animations if the game has restarted
    if (run !== simonRun) return;

    button.classList.remove("active");

    await simonDelay(200);
}

// Play the complete sequence
async function playSimonSequence() {

    simonPlaying = true;

    simonButtons.forEach(function (button) {
        button.disabled = true;
    });

    const currentRun = simonRun;

    await simonDelay(500);

    for (const color of simonSequence) {

        if (currentRun !== simonRun) return;

        await flashSimonButton(color, currentRun);
    }

    if (currentRun !== simonRun) return;

    simonPlaying = false;

    simonButtons.forEach(function (button) {
        button.disabled = false;
    });

    simonMessage.textContent = "";
}

// Start a new level
function startSimonLevel() {

    simonLevel.textContent =
        "Level " + simonLevelNumber + " / 7";

    simonPlayerIndex = 0;

    playSimonSequence();
}

// Start or restart the game
function startSimon() {

    simonRun++;

    simonSequence = [];
    simonLevelNumber = 1;
    simonPlayerIndex = 0;

    simonMessage.textContent = "";

    simonButtons.forEach(function (button) {
        button.disabled = true;
        button.classList.remove("active");
    });

    // Generate the first colour
    simonSequence.push(
        simonColors[Math.floor(Math.random() * simonColors.length)]
    );

    startSimonLevel();
}

// Handle player clicks
simonButtons.forEach(function (button) {

    button.addEventListener("click", async function () {

        if (simonPlaying) return;

        const selectedColor = button.dataset.color;
        const correctColor = simonSequence[simonPlayerIndex];

        if (selectedColor !== correctColor) {

            simonMessage.textContent = "Skill issues. Starting over...";

            simonRun++;

            simonPlaying = true;

            simonButtons.forEach(function (btn) {
                btn.disabled = true;
                btn.classList.remove("active");
            });

            await simonDelay(1000);

            startSimon();

            return;
        }

        // Briefly highlight the clicked button
        button.classList.add("active");

        setTimeout(function () {
            button.classList.remove("active");
        }, 180);

        simonPlayerIndex++;

        // Entire sequence completed
        if (simonPlayerIndex === simonSequence.length) {

            simonButtons.forEach(function (btn) {
                btn.disabled = true;
            });

            if (simonLevelNumber === 7) {

                simonMessage.textContent = "YOU DID IT!";

                setTimeout(function () {
                    simonChallenge.hidden = true;
                    unscrambleChallenge.hidden = false;
                    startUnscramble();
                }, 1000);

                return;
            }

            simonLevelNumber++;

            simonSequence.push(
                simonColors[
                    Math.floor(Math.random() * simonColors.length)
                ]
            );

            await simonDelay(600);

            startSimonLevel();
        }
    });
});

/* ============================= */
/* UNSCRAMBLE CHALLENGE */
/* ============================= */

const unscrambleChallenge = document.getElementById("unscrambleChallenge");
const unscrambleProgress = document.getElementById("unscrambleProgress");
const scrambledWord = document.getElementById("scrambledWord");
const unscrambleInput = document.getElementById("unscrambleInput");
const unscrambleMessage = document.getElementById("unscrambleMessage");
const unscrambleSubmit = document.getElementById("unscrambleSubmit");

const scrambleWords = [
    {
        scrambled: "GINGER",
        answer: "NIGGER"
    },
    {
        scrambled: "SYSUP",
        answer: "PUSSY"
    },
    {
        scrambled: "TDASGLEEISRARDEI",
        answer: "SSTARGIRLADDIEEE"
    },
    {
        scrambled: "TBHIC",
        answer: "BITCH"
    },
    {
        scrambled: "ITEUC",
        answer: "CUTIE"
    }
];

let unscrambleIndex = 0;

function startUnscramble() {

    const current = scrambleWords[unscrambleIndex];

    unscrambleProgress.textContent =
        "Word " + (unscrambleIndex + 1) + " of 5";

    scrambledWord.textContent = current.scrambled;

    unscrambleInput.value = "";
    unscrambleMessage.textContent = "";

    unscrambleInput.focus();
}

function checkUnscramble() {

    const answer = unscrambleInput.value.trim().toLowerCase();

    if (answer !== scrambleWords[unscrambleIndex].answer.toLowerCase()) {

        unscrambleMessage.textContent = "nupe!";
        unscrambleInput.value = "";
        unscrambleInput.focus();

        return;
    }

    unscrambleIndex++;

    if (unscrambleIndex < scrambleWords.length) {

        startUnscramble();

    } else {

        unscrambleMessage.textContent = "All five done!";

        unscrambleSubmit.disabled = true;
        unscrambleInput.disabled = true;

        setTimeout(function () {
            unscrambleChallenge.hidden = true;
            wordMatchIntro.hidden = false;
        }, 1000);
    }
}
unscrambleSubmit.addEventListener("click", checkUnscramble);

unscrambleInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        checkUnscramble();
    }
});

/* ============================= */
/* WORD MATCHING + TRUTH OR DARE */
/* ============================= */

const wordMatchIntro = document.getElementById("wordMatchIntro");
const wordMatchFinished = document.getElementById("wordMatchFinished");

const wordMatchCode = document.getElementById("wordMatchCode");
const wordMatchCodeInput = document.getElementById("wordMatchCodeInput");
const wordMatchCodeMessage = document.getElementById("wordMatchCodeMessage");
const wordMatchCodeSubmit = document.getElementById("wordMatchCodeSubmit");

const truthOrDareChallenge = document.getElementById("truthOrDareChallenge");
const truthBtn = document.getElementById("truthBtn");
const dareBtn = document.getElementById("dareBtn");
const truthPrompt = document.getElementById("truthPrompt");
const darePrompt = document.getElementById("darePrompt");
const truthDareDone = document.getElementById("truthDareDone");


// Open the code screen
wordMatchFinished.addEventListener("click", function () {
    wordMatchIntro.hidden = true;
    wordMatchCode.hidden = false;
    wordMatchCodeInput.value = "";
    wordMatchCodeMessage.textContent = "";
    wordMatchCodeInput.focus();
});

// Check the 5566 code
function checkWordMatchCode() {
    if (wordMatchCodeInput.value.trim() !== "5566") {
        wordMatchCodeMessage.textContent = "yeah nice try, bozo";
        wordMatchCodeInput.value = "";
        wordMatchCodeInput.focus();
        return;
    }

    wordMatchCode.hidden = true;
    truthOrDareChallenge.hidden = false;
}

wordMatchCodeSubmit.addEventListener("click", checkWordMatchCode);

wordMatchCodeInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkWordMatchCode();
    }
});

// Truth or Dare: reveal only the selected prompt
truthBtn.addEventListener("click", function () {
    truthBtn.hidden = true;
    dareBtn.hidden = true;
    truthPrompt.hidden = false;
    truthDareDone.hidden = false;
});

dareBtn.addEventListener("click", function () {
    truthBtn.hidden = true;
    dareBtn.hidden = true;
    darePrompt.hidden = false;
    truthDareDone.hidden = false;
});

/* ============================= */
/* FINAL CODE + PASSWORD REVEAL */
/* ============================= */

const finalCodeScreen = document.getElementById("finalCodeScreen");
const finalCodeInput = document.getElementById("finalCodeInput");
const finalCodeMessage = document.getElementById("finalCodeMessage");
const finalCodeSubmit = document.getElementById("finalCodeSubmit");

const finalRevealScreen = document.getElementById("finalRevealScreen");
const revealPasswordBtn = document.getElementById("revealPasswordBtn");
const finalPassword = document.getElementById("finalPassword");
const finalHomeBtn = document.getElementById("finalHomeBtn");

// "I did it" takes her to the final code screen
truthDareDone.addEventListener("click", function () {
    truthOrDareChallenge.hidden = true;
    finalCodeScreen.hidden = false;
    finalCodeInput.value = "";
    finalCodeMessage.textContent = "";
    finalCodeInput.focus();
});

// Check the final 7973 code
function checkFinalCode() {
    if (finalCodeInput.value.trim() !== "7973") {
        finalCodeMessage.textContent = "yeah nice try, bozo";
        finalCodeInput.value = "";
        finalCodeInput.focus();
        return;
    }

    finalCodeScreen.hidden = true;
    finalRevealScreen.hidden = false;
}

// Submit button and Enter key
finalCodeSubmit.addEventListener("click", checkFinalCode);

finalCodeInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkFinalCode();
    }
});

// Reveal the password
revealPasswordBtn.addEventListener("click", function () {
    finalPassword.hidden = false;
    revealPasswordBtn.hidden = true;
    finalHomeBtn.hidden = false;
});

// Return to the homepage
finalHomeBtn.addEventListener("click", function () {
    finalRevealScreen.hidden = true;
    document.getElementById("mainPage").hidden = false;

    tabButtons.forEach(function (btn) {
        btn.classList.remove("active");
    });

    tabPanels.forEach(function (panel) {
        panel.hidden = true;
    });

    document.querySelector('[data-tab="files"]').classList.add("active");
    document.getElementById("files").hidden = false;

    quizExperience.hidden = true;
    filesLanding.hidden = false;
});

// Allow Enter to submit
captchaInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        captchaSubmit.click();
    }
});

loadCaptcha();