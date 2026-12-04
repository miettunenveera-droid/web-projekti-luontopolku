// *Haetaan kaikki ruokakortit
const foodItems = document.querySelectorAll(".food-item");

// Lisätään jokaiselle ruokakortille klikkaustoiminto
foodItems.forEach(function(food) {

    food.addEventListener("click", function() {

      
        food.classList.toggle("selected");

    });

});