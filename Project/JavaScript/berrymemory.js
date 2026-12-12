const berries = [
    {
        berry: "Karpalo",
        image: "../Kuvat/Marjat/Karpalo.jpg"
    },
    {
        berry: "Karpalo",
        image: "../Kuvat/Marjat/Karpalo2.jpg"
    },

    {
        berry: "Lakka",
        image: "../Kuvat/Marjat/Lakka1.png"
    },
    {
        berry: "Lakka",
        image: "../Kuvat/Marjat/Lakka2.png"
    },

    {
        berry: "Mansikka",
        image: "../Kuvat/Marjat/Mansikka.jpg"
    },
    {
        berry: "Mansikka",
        image: "../Kuvat/Marjat/Mansikka2.jpg"
    },

    {
        berry: "Mustikka",
        image: "../Kuvat/Marjat/Mustikka.jpg"
    },
    {
        berry: "Mustikka",
        image: "../Kuvat/Marjat/Mustikka2.jpg"
    },

    {
        berry: "Pihlajanmarja",
        image: "../Kuvat/Marjat/Pihlaja.jpg"
    },
    {
        berry: "Pihlajanmarja",
        image: "../Kuvat/Marjat/Pihlaja2.jpg"
    },

    {
        berry: "Puolukka",
        image: "../Kuvat/Marjat/Puolukka.jpg"
    },
    {
        berry: "Puolukka",
        image: "../Kuvat/Marjat/Puolukka2.jpg"
    },

    {
        berry: "Vadelma",
        image: "../Kuvat/Marjat/Vadelma1.jpg"
    },
    {
        berry: "Vadelma",
        image: "../Kuvat/Marjat/Vadelma2.jpg"
    },

    {
        berry: "Variksenmarja",
        image: "../Kuvat/Marjat/Variksenmarja.jpg"
    },
    {
        berry: "Variksenmarja",
        image: "../Kuvat/Marjat/Variksenmarja2.jpg"
    }
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let score = 0;
let moves = 0;
let pairs = 0;

const board = document.getElementById("game-board");
const scoreElement = document.getElementById("score");
const movesElement = document.getElementById("moves");
const pairsElement = document.getElementById("pairs");
const messageElement = document.getElementById("message");
const restartButton = document.getElementById("restartBtn");

function speakBerry(name) {

    const speech = new SpeechSynthesisUtterance(name);

    speech.lang = "fi-FI";
    speech.rate = 0.9;

    const voices = speechSynthesis.getVoices();

    const finnishVoice = voices.find(
    voice => voice.lang.startsWith("fi")
    );

    if (finnishVoice) {
        speech.voice = finnishVoice;
    }

    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
}

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
    board.innerHTML = "";

    const shuffled = shuffle ([...berries]);

    shuffled.forEach( berry => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.dataset.berry = berry.berry;

        card.innerHTML =
        `<div class="card-back">🫐</div>`
        ;

        card.addEventListener("click", () => flipCard (card, berry));

        board.appendChild(card);
    });
}

function flipCard(card, berry) {

    if (lockBoard) return;

    if (card === firstCard) return;

    if (card.classList.contains("matched")) return;

    
    card.innerHTML = `
    <img src="${berry.image}" alt="${berry.berry}">
    `;

    speakBerry(berry.berry);

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;

    moves++;
    movesElement.textContent = moves;

    checkMatch();
}

function checkMatch() {

    const match =
        firstCard.dataset.berry === secondCard.dataset.berry;

    if (match) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        score += 10;
        pairs++;

        scoreElement.textContent = score;
        pairsElement.textContent = pairs;

        messageElement.textContent =
            `Hienoa! Löysit marjan ${firstCard.dataset.berry}`;

            resetTurn();

            if (pairs === 8) {

                sessionStorage.setItem(
                    "berryScore",
                    score
                );
                
                messageElement.textContent =
                    `Mahtavaa! Löysit kaikki marjaparit!`;
            }

    } else {

    score -= 1;

    if (score < 0) {
        score = 0;
    }

    scoreElement.textContent = score;

    lockBoard = true;

    setTimeout(() => {

        firstCard.innerHTML =
            `<div class="card-back">🫐</div>`;

        secondCard.innerHTML =
            `<div class="card-back">🫐</div>`;

        resetTurn();

    }, 1000);

}
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function restartGame() {

    score = 0;
    moves = 0;
    pairs = 0;

    scoreElement.textContent = 0;
    movesElement.textContent = 0;
    pairsElement.textContent = 0;

    messageElement.textContent = "";

    resetTurn();
    createBoard();
}

restartButton.addEventListener("click", restartGame);

createBoard();