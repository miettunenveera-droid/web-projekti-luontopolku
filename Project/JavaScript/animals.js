// *Haetaan kaikki ruokakortit
const animals = [
    {
        name: "🐿️ Orava",
        image: "../Kuvat/Eläimet/luontopolkupeli-kuvat/oravakuva.jpg",
        alt :"Orava",
        points: 1,
        foods: [
            { name: "Käpy", image: "käpy.jpg", correct: true },
            { name: "Koivun lehdet", image: "puidenlehdet.jpg", correct: false },
            { name: "Mustikka", image: "mustikka.jpg", correct: true },
            { name: "Kastemato", image: "kastemato.jpg", correct: false },
            { name: "Linnunmunat", image: "linnunmunat.jpg", correct: false }
        ]
    },
    {
        name: "🐻 Karhu",
        image: "../Kuvat/Eläimet/luontopolkupeli-kuvat/karhukuva.jpg",
        alt : "Karhu",
        points: 1,
          foods: [
            { name: "Mustikka", image: "mustikka.jpg", correct: true },
            { name: "Puolukka", image: "puolukka.jpg", correct: true },
            { name: "Linnunmunat", image: "linnunmunat.jpg", correct: true },
            { name: "Hiiri", image: "hiiri.jpg", correct: true },
            { name: "Käpy", image: "käpy.jpg", correct: false }
        ]
    }
     ,
    {
        name: "🐾 Ahma",
        image: "../Kuvat/Eläimet/luontopolkupeli-kuvat/ahmakuva.jpg",
        alt: "Ahma",
        points: 2,
        foods: [
            { name: "Käpy", image: "käpy.jpg", correct: false },
            { name: "Jänis", image: "jäniskuva.jpg", correct: true },
            { name: "Hiiri", image: "hiiri.jpg", correct: true },
            { name: "Riekko", image: "riekko.jpg", correct: true },
            { name: "Mustikka", image: "mustikka.jpg", correct: true }
            
        ]
    }
    ,
    {
        name: "🦊 Kettu",
        image: "../Kuvat/Eläimet/luontopolkupeli-kuvat/kettukuva.jpg",
        alt: "Kettu",
        points: 2,
        foods: [
            { name: "Hiiri", image: "hiiri.jpg", correct: true },
            { name: "Jänis", image: "jäniskuva.jpg", correct: true },
            { name: "Mustikka", image: "mustikka.jpg", correct: true },
            { name: "Linnunmunat", image: "linnunmunat.jpg", correct: true },
            { name: "Käpy", image: "käpy.jpg", correct: false }
        ]
    }
       ,
    {
        name: " 🐱 Ilves",
        image: "../Kuvat/Eläimet/luontopolkupeli-kuvat/ilveskuva.jpg",
        alt: "Ilves",
        points: 2,
        foods: [
            { name: "Hiiri", image: "hiiri.jpg", correct: true },
            { name: "Riekko", image: "riekko.jpg", correct: true },
            { name: "Poro", image: "peura.jpg", correct: true },
            { name: "Puolukka", image: "puolukka.jpg", correct: false },
            { name: "Jänis", image: "jäniskuva.jpg", correct: true }
        ]
    }
     ,
    {
        name: "🫎 Hirvi",
        image: "../Kuvat/Eläimet/luontopolkupeli-kuvat/hirvikuva.jpg",
        alt: "Hirvi",
        points: 2,
        foods: [
            { name: "Koivun lehdet", image: "puidenlehdet.jpg", correct: true },
            { name: "Männyn oksat", image: "mäntyoksat.jpg", correct: true },
            { name: "Mustikka", image: "mustikka.jpg", correct: true },
            { name: "Kastemato", image: "kastemato.jpg", correct: false },
            { name: "Linnunmunat", image: "linnunmunat.jpg", correct: false }
        ]
    }

];
const foodImageFolder = "../Kuvat/Eläimet/luontopolkupeli-kuvat/";


const foodOptions = document.querySelector("#food-options");


let currentAnimal = 0;
let score = 0;
let moves = 0;

const scoreDisplay = document.querySelector("#score");
const movesDisplay = document.querySelector("#moves");




function showFoods() {

    foodOptions.innerHTML = "";

    animals[currentAnimal].foods.forEach(function(food) {

        const foodItem = document.createElement("div");
        foodItem.classList.add("food-item");

        if (food.correct) {
            foodItem.classList.add("correct");
        }

        const image = document.createElement("img");
        image.src = foodImageFolder + food.image;
        image.alt = food.name;

        const name = document.createElement("p");
        name.textContent = food.name;

        foodItem.appendChild(image);
        foodItem.appendChild(name);

        foodItem.addEventListener("click", function() {
        foodItem.classList.toggle("selected");
        speakText(food.name);

        });

        foodOptions.appendChild(foodItem);

    });

}

showFoods();



const checkButton = document.querySelector("#check-answers");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-animal");

function speakText(text) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "fi-FI";

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}
const instructionButton = document.querySelector("#speak-instructions");

instructionButton.addEventListener("click", function() {
    speakText("Valitse kaikki ruoat, joita eläin syö. Kun olet valmis, paina Tarkista vastaukset -painiketta.");
});

   const animalImage = document.querySelector("#animal-image");
   const animalName = document.querySelector("#animal-name");

   animalImage.addEventListener("click", function() {
    speakText(animals[currentAnimal].alt);
});

   animalName.addEventListener("click", function() {
    speakText(animals[currentAnimal].alt);
});

document.querySelector("#animal-name").textContent = animals[currentAnimal].name;
document.querySelector("#animal-image").src = animals[currentAnimal].image;
document.querySelector("#animal-image").alt = animals[currentAnimal].alt;

checkButton.addEventListener("click", function() {

    const selectedFoods = document.querySelectorAll(".food-item.selected");
    const correctFoods = document.querySelectorAll(".food-item.correct");

    if (
        selectedFoods.length === correctFoods.length &&
        [...selectedFoods].every(function(food) {
            return food.classList.contains("correct");
        })
    ) {
        score += animals[currentAnimal].points;
        scoreDisplay.textContent = score;
        scoreDisplay.textContent = score;

        feedback.textContent = "Hienosti tehty! Kaikki vastaukset oikein! 🎉";
        nextButton.hidden = false;
        checkButton.disabled = true;
    } else {
        moves++;
        movesDisplay.textContent = moves;
        score = Math.max(0, score - 1);
        scoreDisplay.textContent = score;

    feedback.textContent = "Yritä vielä! Löydätkö oikeat ruoat? 😊";
    nextButton.hidden = true;

    setTimeout(function() {
        selectedFoods.forEach(function(food) {
            food.classList.remove("selected");
        });

        feedback.textContent = "";
    }, 3000);

    }

});

//*Eläinten vaihtaminen

nextButton.addEventListener("click", function() {

    if (currentAnimal < animals.length - 1) {

        currentAnimal++;

        document.querySelector("#animal-name").textContent = animals[currentAnimal].name;

        document.querySelector("#animal-image").src = animals[currentAnimal].image;

        document.querySelector("#animal-image").alt = animals[currentAnimal].alt;

        nextButton.hidden = true;
        feedback.textContent = "";
        checkButton.disabled = false;

    if (currentAnimal === animals.length - 1) {
        nextButton.textContent = "Siirry tuloksiin";

    } else {
    nextButton.textContent = "Seuraava eläin";
}

        showFoods();
        
    } else {

        sessionStorage.setItem(
            "animalScore",
            score
        );

        feedback.textContent = `🎉 Peli päättyi, hienosti pelattu!     Pisteet: ${score} / 10    Yritykset: ${moves}`;

     nextButton.hidden = true;

        speakText(
            `Peli päättyi! Hienosti pelattu! Pisteesi ovat ${score} kymmenestä. Väärien yritysten määrä on ${moves}.`
        );


}


});