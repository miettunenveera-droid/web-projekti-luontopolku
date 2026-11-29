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
    name: "Punikkitatti",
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

function shuffleDeck() {

    mushroomDeck = [...mushrooms];

    for (let i = mushroomDeck.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [mushroomDeck[i], mushroomDeck[j]] =
        [mushroomDeck[j], mushroomDeck[i]];
    }
}

function nextMushroom() {

    if (mushroomDeck.length === 0) {
        shuffleDeck();
    }

    current = mushroomDeck.pop();

    document.getElementById("mushroomImage").src =
        current.image;

    document.getElementById("mushroomName").textContent =
        current.name;

    document.getElementById("result").textContent = "";

    answered = false;
}

function checkAnswer(answer) {

    if (answered) return;

    const result =
        document.getElementById("result");

    if (answer === current.edible) {

        result.textContent =
            "✅ Hienoa! " +
            current.name +
            (current.edible
                ? " on syötävä sieni."
                : " on myrkyllinen sieni.");

        result.className = "result correct";

    } else {

        result.textContent =
            "❌ Väärin! " +
            current.name +
            (current.edible
                ? " on syötävä sieni."
                : " on myrkyllinen sieni.");

        result.className = "result wrong";
    }

    answered = true;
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

shuffleDeck();
nextMushroom();