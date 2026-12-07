const startBtn = document.getElementById("start-btn");

const aloitus = document.getElementById("aloitus");
const tarppi = document.getElementById("tarppi");
const peli = document.getElementById("peli");

const kuva = document.getElementById("kala-kuva");

const v1 = document.getElementById("v1");
const v2 = document.getElementById("v2");
const v3 = document.getElementById("v3");

const tulos = document.getElementById("tulos");

const jatkaBtn = document.getElementById("jatka-btn");

const pisteetKentta= 
document.getElementById("pisteet");

const kalasaalisKentta= 
document.getElementById("kalasaalis");

const yrityksetKentta= 
document.getElementById("yritykset");

let pisteet = 0;
let kalasaalis = 0;
let yritykset = 0;

let vastattu = false;

startBtn.addEventListener("click", aloitaKalastus);

function aloitaKalastus() {

    aloitus.style.display = "none";

    tarppi.style.display = "block";

    setTimeout(function () {

        tarppi.style.display = "none";

        peli.style.display = "block";

        naytaEnsimmainenKala();

    }, 2000);
}

function naytaEnsimmainenKala() {

    vastattu = false;

    tulos.innerHTML= "";

    kuva.src = "../Kuvat/Kalat/Ahven.jpg";

    v1.textContent = "Ahven";
    v2.textContent = "Hauki";
    v3.textContent = "Kuha";

    v1.onclick = function() {
        oikeaVastaus();
    };

    v2.onclick = function() {
        vaaraVastaus();
    };

    v3.onclick = function() {
        vaaraVastaus();
    };
}

function oikeaVastaus() {

    if (vastattu) return;

    vastattu = true;

    pisteet++;
    kalasaalis++;
    yritykset++;

    pisteetKentta.textContent=pisteet;
    kalasaalisKentta.textContent=kalasaalis;
    yrityksetKentta.textContent=yritykset

    tulos.innerHTML = `
        <h3>✅ Oikein!</h3>

        <p>
            Ahven lisätty kalasaaliiseen.
        </p>

        <p>
            Ahven on Suomen yleisimpiä petokaloja.
        </p>
    `;

    jatkaBtn.style.display="inline-block";
}

function vaaraVastaus() {

    if (vastattu) return;

    vastattu = true;

    yritykset++;
    yrityksetKentta.textContent=yritykset;

    tulos.innerHTML = `
        <h3>❌ Väärin</h3>

        <p>
            Kala oli Ahven.
        </p>

        <p>
            Ahven on Suomen yleisimpiä petokaloja.
        </p>
    `;

    jatkaBtn.style.display="inline-block";
}
jatkaBtn.addEventListener("click", jatkaOnkimista);

function jatkaOnkimista() {

    jatkaBtn.style.display = "none";

    peli.style.display = "none";

    tarppi.style.display = "block";

    setTimeout(function () {

        tarppi.style.display = "none";

        peli.style.display = "block";

        naytaEnsimmainenKala();

    }, 2000);
}