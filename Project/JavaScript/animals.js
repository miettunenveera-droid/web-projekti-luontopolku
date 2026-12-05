// *Haetaan kaikki ruokakortit
const animals = [
    {
        name: "🐿️ Orava",
        image: "../Kuvat/Orava.jpg",
        alt :"Orava"
    },
    {
        name: "🐻 Karhu",
        image: "../Kuvat/Eläimet/luontopolkupeli-kuvat/karhukuva.jpg",
        alt : "Karhu"
    }
];
const foodItems = document.querySelectorAll(".food-item");

// Lisätään jokaiselle ruokakortille klikkaustoiminto
foodItems.forEach(function(food) {

    food.addEventListener("click", function() {

      
        food.classList.toggle("selected");

    });

});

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