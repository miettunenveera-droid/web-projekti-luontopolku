const mushrooms = [

{
    name: "Herkkutatti",
    image: "../Kuvat/Sienet/herkkutatti.jpg",
    edible: true
},

{
    name: "Kantarelli",
    image: "../Kuvat/Sienet/kanttarelli.jpg",
    edible: true
},

{
    name: "Suppilovahvero",
    image: "../Kuvat/Sienet/suppilovahvero.jpg",
    edible: true
},

{
    name: "Karvarousku",
    image: "../Kuvat/Sienet/karvarousku.jpg",
    edible: true
},

{
    name: "Koivunpunikkitatti",
    image: "../Kuvat/Sienet/punikkitatti.jpg",
    edible: true
},

{
    name: "Punakärpässieni",
    image: "../Kuvat/Sienet/punakarpassieni.jpg",
    edible: false
},

{
    name: "Valkokärpässieni",
    image: "../Kuvat/Sienet/valkokarpassieni.jpg",
    edible: false
},

{
    name: "Pantterikärpässieni",
    image: "../Kuvat/Sienet/pantterikarpassieni.jpg",
    edible: false
},

{
    name: "Suippumyrkkyseitikki",
    image: "../Kuvat/Sienet/suippumyrkkyseitikki.jpg",
    edible: false
},

{
    name: "Myrkkynääpikkä",
    image: "../Kuvat/Sienet/myrkkynaapikka.jpg",
    edible: false
}

];

let current;
let answered = false;

let mushroomDeck = [];

let score = 0;
let round = 0;

const totalRounds = mushrooms.length;

function updateInfo() {

    document.getElementById("score").textContent = score;

    document.getElementById("progress").textContent =
        `${round}/${totalRounds}`;
}
function speakMushroomName(name) {

    const speech = new SpeechSynthesisUtterance(name);

    speech.lang = "fi-FI";
    speech.rate = 0.9;

    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
}
function speakText(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "fi-FI";
    speech.rate = 1.3;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}
const instructionButton = document.querySelector("#speak-instructions");

instructionButton.addEventListener("click", function() {
    speakText("Syötävä vai myrkyllinen? Tunnistatko Suomen yleisimpiä sieniä? Valitse, onko sieni syötävä vai myrkyllinen.");

});

function shuffleDeck() {

    mushroomDeck = [...mushrooms];

    for (let i = mushroomDeck.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [mushroomDeck[i], mushroomDeck[j]] =
        [mushroomDeck[j], mushroomDeck[i]];
    }
}

function nextMushroom() {

    if (!answered && round > 0) {
        return;
    }

    if (mushroomDeck.length === 0) {
        sessionStorage.setItem(
            "mushroomScore",
            score
    );

        let message = "";

        if (score === totalRounds) {

            message = "🌟 Sienimestari!";

        } else if (score >= 8) {

            message = "🍄 Loistavaa työtä!";

        } else if (score >= 5) {

            message = "🌲 Hyvä yritys!";

        } else {

            message = "😊 Harjoitellaan vielä!";
        }

        document.querySelector(".game-card").innerHTML = `
            <h2>🏆 Peli päättyi!</h2>

            <p style="font-size:24px; margin-top:20px;">
                Sait ${score} / ${totalRounds} pistettä
            </p>

            <p style="font-size:20px; margin-top:20px;">
                ${message}
            </p>

            <button class="next-btn"
                    onclick="location.reload()">
                🔄 Pelaa uudelleen
            </button>
        `;

        return;
    }

    round++;

    current = mushroomDeck.pop();

    document.getElementById("mushroomImage").src =
        current.image;

    document.getElementById("mushroomName").textContent =
        current.name;
    //speakMushroomName(current.name);

    document.getElementById("result").textContent = "";

    document.getElementById("nextBtn").disabled = true;

    answered = false;

    updateInfo();
}

function checkAnswer(answer) {

    if (answered) return;

    const result =
        document.getElementById("result");

    if (answer === current.edible) {

        score++;

        speakText("Oikein! Hyvin tehty!")

        result.textContent =
            "✅ Hienoa! " +
            current.name +
            (current.edible
                ? " on syötävä sieni."
                : " on myrkyllinen sieni.");

        result.className = "result correct";

    } else {

         speakText("Väärin. Yritä uudelleen!")

        result.textContent =
            "❌ Väärin! " +
            current.name +
            (current.edible
                ? " on syötävä sieni."
                : " on myrkyllinen sieni.");

        result.className = "result wrong";
    }

    answered = true;

    document.getElementById("nextBtn").disabled = false;

    updateInfo();
}

document
    .getElementById("edibleBtn")
    .addEventListener("click", () => checkAnswer(true));

document
    .getElementById("poisonBtn")
    .addEventListener("click", () => checkAnswer(false));

document
    .getElementById("nextBtn")
    .addEventListener("click", nextMushroom);

document
    .getElementById("mushroomImage")
    .addEventListener("click", () => {

        if (current) {
            speakMushroomName(current.name);
        }

    });


shuffleDeck();
nextMushroom();