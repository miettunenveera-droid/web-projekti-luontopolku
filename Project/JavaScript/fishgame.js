const kalat = [

    {
        nimi: "Ahven",
        kuva: "../Kuvat/Kalat/Ahven.jpg",
        tieto: "Ahven on Suomen yleisimpiä petokaloja."
    },

    {
        nimi: "Ankerias",
        kuva: "../Kuvat/Kalat/Ankerias.jpg",
        tieto: "Ankerias voi vaeltaa tuhansia kilometrejä Sargassomerelle."
    },

    {
        nimi: "Harjus",
        kuva: "../Kuvat/Kalat/Harjus.jpg",
        tieto: "Harjus tunnetaan suuresta selkäevästään."
    },

    {
        nimi: "Hauki",
        kuva: "../Kuvat/Kalat/Hauki.jpg",
        tieto: "Hauki on Suomen tunnetuimpia petokaloja."
    },

    {
        nimi: "Kirjolohi",
        kuva: "../Kuvat/Kalat/Kirjolohi.jpg",
        tieto: "Kirjolohi on Suomeen istutettu lohikala."
    },

    {
        nimi: "Kuha",
        kuva: "../Kuvat/Kalat/Kuha.jpg",
        tieto: "Kuha viihtyy suurissa ja sameissa järvissä."
    },

    {
        nimi: "Lahna",
        kuva: "../Kuvat/Kalat/Lahna.jpg",
        tieto: "Lahna on yleinen särkikala Suomen vesissä."
    },

    {
        nimi: "Made",
        kuva: "../Kuvat/Kalat/Made.jpg",
        tieto: "Made on Suomen ainoa makean veden turskakala."
    },

    {
        nimi: "Muikku",
        kuva: "../Kuvat/Kalat/Muikku.png",
        tieto: "Muikku on yksi Suomen tunnetuimmista saaliskaloista."
    },

    {
        nimi: "Nieriä",
        kuva: "../Kuvat/Kalat/Nieria.jpg",
        tieto: "Nieriä viihtyy kylmissä ja puhtaissa vesissä."
    },

    {
        nimi: "Särki",
        kuva: "../Kuvat/Kalat/Sarki.jpg",
        tieto: "Särki kuuluu Suomen yleisimpiin kalalajeihin."
    },

    {
        nimi: "Taimen",
        kuva: "../Kuvat/Kalat/Taimen.jpg",
        tieto: "Taimen on arvostettu suomalainen lohikala."
    }

];
let jaljellaOlevatKalat = [];
let nykyinenKala;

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

const loppu =
document.getElementById("loppu");

const lopputulos =
document.getElementById("lopputulos");

const uudestaanBtn =
document.getElementById("uudestaan-btn");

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

    alustaKalat();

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

    let satunnainenIndeksi =
    Math.floor(
        Math.random() *
        jaljellaOlevatKalat.length
    );

nykyinenKala =
    jaljellaOlevatKalat[satunnainenIndeksi];

jaljellaOlevatKalat.splice(
    satunnainenIndeksi,
    1
);

    kuva.src=nykyinenKala.kuva;

    let vaihtoehdot = [nykyinenKala.nimi];

while (vaihtoehdot.length < 3) {

    let satunnainenKala =
        kalat[Math.floor(Math.random() * kalat.length)];

    if (!vaihtoehdot.includes(satunnainenKala.nimi)) {

        vaihtoehdot.push(
            satunnainenKala.nimi
        );
    }
}

sekoitaTaulukko(vaihtoehdot);

v1.textContent = vaihtoehdot[0];
v2.textContent = vaihtoehdot[1];
v3.textContent = vaihtoehdot[2];


    v1.onclick = function() {

    tarkistaVastaus(
        vaihtoehdot[0]
    );
};

v2.onclick = function() {

    tarkistaVastaus(
        vaihtoehdot[1]
    );
};

v3.onclick = function() {

    tarkistaVastaus(
        vaihtoehdot[2]
    );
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
            ${nykyinenKala.nimi} lisätty kalasaaliiseen.
        </p>

        <p>
            ${nykyinenKala.tieto}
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
            Kala oli ${nykyinenKala.nimi}.
        </p>

        <p>
            ${nykyinenKala.tieto}.
        </p>
    `;

    jatkaBtn.style.display="inline-block";
}

function tarkistaVastaus(vastaus) {

    if (vastaus === nykyinenKala.nimi) {

        oikeaVastaus();

    } else {

        vaaraVastaus();
    }
}
jatkaBtn.addEventListener("click", jatkaOnkimista);

function jatkaOnkimista() {

    if (jaljellaOlevatKalat.length === 0) {

    naytaLoppu();

    return;
    }

    jatkaBtn.style.display = "none";

    peli.style.display = "none";

    tarppi.style.display = "block";

    setTimeout(function () {

        tarppi.style.display = "none";

        peli.style.display = "block";

        naytaEnsimmainenKala();

    }, 2000);
}

function sekoitaTaulukko(taulukko) {

    for (let i = taulukko.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [taulukko[i], taulukko[j]] =
        [taulukko[j], taulukko[i]];
    }

    return taulukko;
}

function alustaKalat() {

    jaljellaOlevatKalat = [...kalat];
}

function naytaLoppu() {

    peli.style.display = "none";

    loppu.style.display = "block";

    lopputulos.innerHTML = `
        Kalasaalis: ${kalasaalis}<br><br>

        Pisteet: ${pisteet}<br><br>

        Yritykset: ${yritykset}
    `;
}

uudestaanBtn.addEventListener(      //Uusi peli
    "click",
    function () {

        location.reload();

    }
);