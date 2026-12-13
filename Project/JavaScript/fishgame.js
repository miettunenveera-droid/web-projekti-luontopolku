const kalat = [

    {
        nimi: "Ahven",
        kuva: "../Kuvat/Kalat/Ahven.jpg",
        tieto: "Ahven on Suomen kansalliskala. Sitä tavataan lähes kaikissa Suomen järvissä ja rannikkovesissä."
    },

    {
        nimi: "Ankerias",
        kuva: "../Kuvat/Kalat/Ankerias.jpg",
        tieto: "Ankerias syntyy kaukana Sargassomerellä ja vaeltaa tuhansia kilometrejä Suomen vesistöihin."
    },

    {
        nimi: "Harjus",
        kuva: "../Kuvat/Kalat/Harjus.jpg",
        tieto: "Harjus tunnetaan suuresta ja värikkäästä selkäevästään. Sitä tavataan erityisesti Pohjois-Suomen joissa ja järvissä."
    },

    {
        nimi: "Hauki",
        kuva: "../Kuvat/Kalat/Hauki.jpg",
        tieto: "Hauki on Suomen tunnetuimpia petokaloja. Se voi kasvaa yli metrin pituiseksi."
    },

    {
        nimi: "Kirjolohi",
        kuva: "../Kuvat/Kalat/Kirjolohi.jpg",
        tieto: "Kirjolohi ei ole Suomen alkuperäinen kalalaji, vaan sitä on tuotu Suomeen kasvatettavaksi ja istutettavaksi."
    },

    {
        nimi: "Kuha",
        kuva: "../Kuvat/Kalat/Kuha.jpg",
        tieto: "Kuha näkee hyvin hämärässä vedessä. Siksi se saalistaa usein illalla ja yöllä."
    },

    {
        nimi: "Lahna",
        kuva: "../Kuvat/Kalat/Lahna.jpg",
        tieto: "Lahna liikkuu usein suurissa parvissa. Se kuuluu Suomen yleisimpiin särkikaloihin."
    },

    {
        nimi: "Made",
        kuva: "../Kuvat/Kalat/Made.jpg",
        tieto: "Made on Suomen ainoa makean veden turskakala. Se kutee keskellä talvea jään alla."
    },

    {
        nimi: "Muikku",
        kuva: "../Kuvat/Kalat/Muikku.png",
        tieto: "Muikku on tärkeä saaliskala monissa Suomen järvissä. Sitä käytetään usein myös ruokana."
    },

    {
        nimi: "Nieriä",
        kuva: "../Kuvat/Kalat/Nieria.jpg",
        tieto: "Nieriä viihtyy kylmissä ja puhtaissa vesissä. Suomessa sitä tavataan erityisesti Lapissa."
    },

    {
        nimi: "Särki",
        kuva: "../Kuvat/Kalat/Sarki.jpg",
        tieto: "Särki kuuluu Suomen yleisimpiin kalalajeihin. Sitä tavataan lähes kaikissa Suomen vesistöissä."
    },

    {
        nimi: "Taimen",
        kuva: "../Kuvat/Kalat/Taimen.jpg",
        tieto: "Taimen voi elää sekä joissa, järvissä että meressä. Se on yksi Suomen arvostetuimmista urheilukaloista."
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

const ohjeBtn =
document.getElementById("ohje-btn");

const kuunteleKalaBtn =
document.getElementById("kuuntele-kala-btn");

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

ohjeBtn.addEventListener("click", function () {

    lueAaneen(
        "Tervetuloa kalastamaan. Kalasta kala, tunnista laji ja opi lisää Suomen kalalajeista. Kerää pisteitä ja kasvata kalasaalistasi matkan varrella."
    );

});

kuunteleKalaBtn.addEventListener("click", function () {

    lueAaneen(

        nykyinenKala.nimi + ". " +

        nykyinenKala.tieto

    );

});

startBtn.addEventListener("click", aloitaKalastus);

function aloitaKalastus() {

    alustaKalat();

    sessionStorage.setItem("fishScore", 0);

    aloitus.style.display = "none";

    tarppi.style.display = "block";

    setTimeout(function () {

        tarppi.style.display = "none";

        peli.style.display = "block";

        naytaEnsimmainenKala();

    }, 2000);
}

function naytaEnsimmainenKala() {

   
    tulos.style.display = "none";
    kuunteleKalaBtn.style.display = "none";

    v1.classList.remove("valittu-vastaus");
    v2.classList.remove("valittu-vastaus");
    v3.classList.remove("valittu-vastaus");

    v1.classList.remove("vastattu");
    v2.classList.remove("vastattu");
    v3.classList.remove("vastattu");

    tulos.classList.remove("tulos-oikein");
    tulos.classList.remove("tulos-vaara");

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
    kuva.alt = nykyinenKala.nimi;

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
        vaihtoehdot[0],
        v1
    );
};

v2.onclick = function() {

    tarkistaVastaus(
        vaihtoehdot[1],
        v2
    );
};

v3.onclick = function() {

    tarkistaVastaus(
        vaihtoehdot[2],
        v3
    );
};
}

function oikeaVastaus() {

    if (vastattu) return;

    vastattu = true;

    pisteet++;
    kalasaalis++;
    yritykset++;

    sessionStorage.setItem("fishScore", pisteet);

    pisteetKentta.textContent=pisteet;
    kalasaalisKentta.textContent=kalasaalis;
    yrityksetKentta.textContent=yritykset + " / 12";

    tulos.classList.remove("tulos-vaara");
    tulos.classList.add("tulos-oikein");

    tulos.style.display = "block";

    tulos.innerHTML = `
        <h3>✅ Oikein!</h3>

        <p>
            ${nykyinenKala.tieto}
        </p>
    `;

    jatkaBtn.style.display="inline-block";
    kuunteleKalaBtn.style.display = "block";
}

function vaaraVastaus() {

    if (vastattu) return;

    vastattu = true;

    yritykset++;
    yrityksetKentta.textContent=yritykset + " / 12";

    tulos.classList.remove("tulos-oikein");
    tulos.classList.add("tulos-vaara");

    tulos.style.display = "block";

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
    kuunteleKalaBtn.style.display = "block";
}

function tarkistaVastaus(vastaus, nappi) {

    v1.classList.add("vastattu");
    v2.classList.add("vastattu");
    v3.classList.add("vastattu");

    nappi.classList.add("valittu-vastaus");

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

    sessionStorage.setItem(
        "fishScore" ,
        pisteet
    );

    peli.style.display = "none";

    loppu.style.display = "block";

    let palaute = "";

    if (kalasaalis >= 11) {

        palaute =
        "Kalojen tunnistaminen sujuu erinomaisesti! 🎣";

    } else if (kalasaalis >= 8) {

        palaute =
        "Hienoa työtä! Tunnet jo monet Suomen kalalajit. 🐟";

    } else if (kalasaalis >= 5) {

        palaute =
        "Hyvä yritys! Harjoittelemalla opit tunnistamaan lisää kaloja. 👍";

    } else {

        palaute =
        "Jatka harjoittelua ja lähde uudelle kalareissulle! 🎣";
    }

    lopputulos.innerHTML = `

      <strong>  🎣 Kalasaalis: ${kalasaalis} / 12

        <br><br>

        ⭐ Pisteet: ${pisteet}

        <br><br>

        🪝 Yritykset: ${yritykset}

        <br><br> </strong>

        <strong>${palaute}</strong>

    `;
}
uudestaanBtn.addEventListener(      //Uusi peli
    "click",
    function () {

        location.reload();

    }
);

function lueAaneen(teksti) {

    speechSynthesis.cancel();

    const puhe =
        new SpeechSynthesisUtterance(teksti);

    puhe.lang = "fi-FI";

    speechSynthesis.speak(puhe);
}