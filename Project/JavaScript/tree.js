const TOTAL_ROUNDS = 20;

const correctEl = document.getElementById("correct");
const roundEl = document.getElementById("round");
const messageEl = document.getElementById("message");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const endRestartBtn = document.getElementById("endRestartBtn");
const startScreen = document.getElementById("startScreen");
const endScreen = document.getElementById("endScreen");
const finalScoreEl = document.getElementById("finalScore");

// Puiden määrittely
const TREES = [
    { id: "koivu", name: "Koivu", img: "../Kuvat/puut/koivu.png" },
    { id: "vaahtera", name: "Vaahtera", img: "../Kuvat/puut/vaahtera.png" },
    { id: "tammi", name: "Tammi", img: "../Kuvat/puut/tammi.png" },
    { id: "kuusi", name: "Kuusi", img: "../Kuvat/puut/kuusi.png" },
];

// Lehtien määrittely
const LEAVES = [
    { tree: "koivu", img: "../Kuvat/puut/koivunlehti.png"},
    { tree: "vaahtera", img: "../Kuvat/puut/vaahteranlehti.png"},
    { tree: "tammi", img: "../Kuvat/puut/tammenlehti.png"},
    { tree: "kuusi", img: "../Kuvat/puut/kuusenkerkkä.png"},
];

let score = 0;
// score = pelaajan pisteet

let round = 0;
// round = nykyinen kierros

let currentLeaf = null;
// currentLeaf = nykyinen lehti

let locked = true;
// locked = estää pelaajaa valitsemasta lehteä ennen kuin peli on aloitettu


// Elementit ja puut

const leafZone = document.getElementById("leafZone");
const treeZone = document.getElementById("treeZone");

function createTrees(){
    TREES.forEach(tree => {
        const el = document.createElement("div");
        el.className = "tree";
        el.dataset.tree = tree.id;
        el.innerHTML = `<img class="tree-img" src="${tree.img}" alt="${tree.name}" draggable="false">
                        <div class="tree-name">${tree.name}</div>`;
        treeZone.appendChild(el);
    });
}

createTrees();

// Satunnaisen lehden luonti

function nextLeaf() {
    round++;
    roundEl.textContent = `${round} / ${TOTAL_ROUNDS}`;
    currentLeaf = LEAVES[Math.floor(Math.random() * LEAVES.length)];
    
    removeLeaf();
    const leaf = document.createElement("div");
    leaf.className = "leaf";

    const img = document.createElement("img");
    img.src = currentLeaf.img;
    img.draggable = false;
    img.onerror = () => { leaf.textContent = "🍃"; };
    leaf.appendChild(img);

    leafZone.appendChild(leaf);
    makeDraggable(leaf);
    locked = false;
}


// Lehden vedettävyyden luonti

function makeDraggable(leaf) {
    let startX = 0, startY = 0, dragging = false;

    leaf.addEventListener("pointerdown", e => {
        if (locked) return;
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        leaf.setPointerCapture(e.pointerId);
        leaf.classList.add("dragging");
    });

    leaf.addEventListener("pointermove", e => {
        if (!dragging) return;
        leaf.style.transform = `translate(${e.clientX - startX}px, ${e.clientY - startY}px)`;
    });

    leaf.addEventListener("pointerup", e => {
        if (!dragging) return;
        dragging = false;
        leaf.classList.remove("dragging");

        const treeEl = findTreeAt(e.clientX, e.clientY);

        if (treeEl) {
            checkAnswer(treeEl, leaf);
        } else {
            locked = true;
            leaf.style.visibility = "hidden";
            messageEl.textContent = "Lehti ei osunut oikeaan puuhun! ei pistettä ❌";
            goNext();
        }
    });
}

function checkAnswer(treeEl, leaf) {
    locked = true;

    if (treeEl.dataset.tree === currentLeaf.tree) {
        score++;
        correctEl.textContent = score;
        messageEl.textContent = "Oikein! ✅";
    } else {
        const rightName = TREES.find(t => t.id === currentLeaf.tree).name;
        messageEl.textContent = `Väärin! ❌ Oikea puu: ${rightName} `;
    }

    leaf.style.visibility = "hidden";
    goNext();
}

let nextTimer = null;

function removeLeaf() {
    const old = leafZone.querySelector(".leaf");
    if (old) old.remove();
}

function goNext() {
    nextTimer = setTimeout(() => {
        messageEl.textContent = "";
        if (round >= TOTAL_ROUNDS) {
            endGame();
        } else {
            nextLeaf();
        }
    }, 1200);
}

function startGame() {
    clearTimeout(nextTimer);
    score = 0;
    round = 0;
    correctEl.textContent = 0;
    roundEl.textContent = `0 / ${TOTAL_ROUNDS}`;
    messageEl.textContent = "";

    startScreen.hidden = true;
    endScreen.hidden = true;
    restartBtn.hidden = false; // Kun pelin aloittaa, niin tulee näkyviin
    removeLeaf();
    nextLeaf();
}

function endGame() {
    sessionStorage.setItem(
        "treeScore", score
    );
    locked = true;
    removeLeaf();
    finalScoreEl.textContent = score;
    endScreen.hidden = false;
    restartBtn.hidden = true; // Kun peli loppuu, niin piilotetaan restartBtn. Loppunäkymässä on oma restartBtn, joka on endRestartBtn
}

function findTreeAt(x, y) {
    const els = document.elementsFromPoint(x, y);
    return els.find(el => el.classList.contains("tree")) || null; 
}

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);
endRestartBtn.addEventListener("click", startGame);