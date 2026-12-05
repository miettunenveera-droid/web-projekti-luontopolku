// *Haetaan kaikki ruokakortit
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