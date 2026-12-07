// *Haetaan kaikki ruokakortit
const animals = [
    {
        name: "🐿️ Orava",
        image: "../Kuvat/Orava.jpg",
        alt :"Orava",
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
          foods: [
            { name: "Mustikka", image: "mustikka.jpg", correct: true },
            { name: "Puolukka", image: "puolukka.jpg", correct: true },
            { name: "Linnunmunat", image: "linnunmunat.jpg", correct: true },
            { name: "Hiiri", image: "hiiri.jpg", correct: true },
            { name: "Käpy", image: "käpy.jpg", correct: false }
        ]
    }
];
const foodOptions = document.querySelector("#food-options");
const foodImageFolder = "../Kuvat/Eläimet/luontopolkupeli-kuvat/";

// Lisätään jokaiselle ruokakortille klikkaustoiminto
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
        });

        foodOptions.appendChild(foodItem);

    });
}

// * Vastausten tarkistus

const checkButton = document.querySelector("#check-answers");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-animal");

checkButton.addEventListener("click", function() {

    const selectedFoods = document.querySelectorAll(".food-item.selected");
    const correctFoods = document.querySelectorAll(".food-item.correct");

    if (
        selectedFoods.length === correctFoods.length &&
        [...selectedFoods].every(function(food) {
            return food.classList.contains("correct");
        })
    ) {
        feedback.textContent = "Hienosti tehty! Kaikki vastaukset oikein! 🎉";
        nextButton.hidden = false;
    } else {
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

// * Eläimen vaihtaminen

let currentAnimal = 0;

nextButton.addEventListener("click", function() {

    currentAnimal++;

    document.querySelector("#animal-name").textContent = animals[currentAnimal].name;

    document.querySelector("#animal-image").src = animals[currentAnimal].image;

    document.querySelector("#animal-image").alt = animals[currentAnimal].alt;

    nextButton.hidden = true;
    feedback.textContent = "";

    foodItems.forEach(function(food) {
        food.classList.remove("selected");
    });

});