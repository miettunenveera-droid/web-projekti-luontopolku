const startBtn = document.getElementById("start-btn");

const aloitus = document.getElementById("aloitus");
const tarppi = document.getElementById("tarppi");
const peli = document.getElementById("peli");

startBtn.addEventListener("click", aloitaKalastus);

function aloitaKalastus() {

    // Piilotetaan aloitusnäkymä
    aloitus.style.display = "none";

    // Näytetään tärppi
    tarppi.style.display = "block";

    // 2 sekuntia

    setTimeout(function () {

        // Piilotetaan tärppi
        tarppi.style.display = "none";

        // Näytetään peli
        peli.style.display = "block";

    }, 2000);
}