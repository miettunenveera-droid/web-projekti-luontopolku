const mushroom =
    Number(sessionStorage.getItem("mushroomScore")) || 0;

const berry =
    Number(sessionStorage.getItem("berryScore")) || 0;

const fish =
    Number(sessionStorage.getItem("fishScore")) || 0;

const tree =
    Number(sessionStorage.getItem("treeScore")) || 0;

const animal =
    Number(sessionStorage.getItem("animalScore")) || 0;

const total =
    mushroom +
    berry +
    fish +
    tree +
    animal;

document.getElementById("mushroomScore").textContent =
    mushroom;

document.getElementById("berryScore").textContent =
    berry;

document.getElementById("fishScore").textContent =
    fish;

document.getElementById("treeScore").textContent =
    tree;

document.getElementById("animalScore").textContent =
    animal;

document.getElementById("totalScore").textContent =
    total;