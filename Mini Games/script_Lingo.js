let secret = [];
let row = 0;
let timer = 60;
let interval;
let userName = "";

// ================= OYUN =================
function newGame() {
    secret = generate();
    row = 0;
    timer = 60;
    gameOver = false;

    document.getElementById("grid").innerHTML = "";
    document.getElementById("status").innerText = "";
    document.getElementById("timer").innerText = "⏳ 60"; // Sayacı sıfırla
    if (userName !== "") { // Eğer isim daha önce girildiyse süreyi hemen başlat
        clearInterval(interval);
        interval = setInterval(updateTimer, 1000);
    }

    createGrid();

    console.log("Sayı:", secret.join(""));
    document.getElementById("input").disabled = false;
    document.getElementById("input").focus();

}

// ================= GRID =================
function createGrid() {
    const grid = document.getElementById("grid");

    for (let i = 0; i < 30; i++) {
        let div = document.createElement("div");
        div.classList.add("cell");
        grid.appendChild(div);
    }
}

// ================= SAYI =================
function generate() {
    let arr = [];
    while (arr.length < 5) {
        let n = Math.floor(Math.random() * 10);
        
        if (arr.length === 0 && n === 0) continue; 
        
        if (!arr.includes(n)) arr.push(n);
    }
    return arr;
}
// ================= TAHMİN =================
function guess() {

    document.getElementById("input").focus();

    if (gameOver) return;

    let input = document.getElementById("input");
    let value = input.value;

    if (value.length !== 5 || isNaN(value)) {
        shakeScreen();
        return;
    }

    let guess = value.split("").map(Number);
    let cells = document.getElementsByClassName("cell");
    let start = row * 5;

    let delay = 0;

    for (let i = 0; i < 5; i++) {

        let cell = cells[start + i];

        setTimeout(() => {
            cell.innerText = guess[i];
            cell.classList.add("flip");

            if (guess[i] === secret[i]) {
                cell.style.background = "#2ecc71";
                cell.style.borderColor = "#2ecc71";
                cell.style.boxShadow = "0 0 15px rgba(46, 204, 113, 0.4)";
            }
            else if (secret.includes(guess[i])) {
                cell.style.background = "#f1c40f";
                cell.style.borderColor = "#f1c40f";
                cell.style.boxShadow = "0 0 15px rgba(241, 196, 15, 0.4)";
            }
            else {
                cell.style.background = "#34495e";
                cell.style.borderColor = "#2c3e50";
            }
        }, delay);

        delay += 120;
    }

    setTimeout(() => {

        if (guess.join("") === secret.join("")) {
            if (!isMuted) document.getElementById("win-sound").play();// SESSİZ DEĞİLSE ÇAL
            document.getElementById("status").innerHTML = `🎉 Tebrikler ${userName}, Kazandın!`;
            gameOver = true;
            document.getElementById("input").disabled = true;
            
            for (let i = 0; i < 5; i++) {
                cells[start + i].classList.add("bounce");
            }

            clearInterval(interval);
            return;
        }

        row++;

        if (row >= 6) {
            if (!isMuted) document.getElementById("lose-sound").play(); // SESSİZ DEĞİLSE ÇAL
            document.getElementById("status").innerHTML = `😔 Üzgünüm ${userName}, Kaybettin. <br> Sayı: <strong>${secret.join("")}</strong>`;
            clearInterval(interval);
            document.getElementById("input").disabled = true;
        }

    }, delay + 100);

    input.value = "";
}

// ================= TIMER =================
function updateTimer() {
    timer--;
    document.getElementById("timer").innerText = "⏳ " + timer;

    if (timer <= 0) {
        endGame("⏰ Süre bitti: " + secret.join(""));
    }
}

// ================= SON =================
function endGame(text) {
    if (!isMuted) document.getElementById("lose-sound").play(); // SESSİZ DEĞİLSE ÇAL
    document.getElementById("status").innerText = text;
    clearInterval(interval);
    gameOver = true;
    document.getElementById("input").disabled = true;
}

// ================= YARDIM =================
function openHelp() {
    const modal = document.getElementById("helpModal");
    modal.classList.remove("hidden");
    modal.style.display = "flex"; 
}

function closeHelp() {
    const modal = document.getElementById("helpModal");
    modal.style.display = "none"; 
    document.getElementById("input").focus();
}

// ================= SHAKE FIX =================
function shakeScreen() {
    let container = document.querySelector(".game-container");
    container.classList.add("shake-screen");

    setTimeout(() => {
        container.classList.remove("shake-screen");
    }, 400);
}

// ================= TUTORIAL =================
let currentSlide = 0;

function showSlide(index) {
    let slides = document.querySelectorAll(".slide");

    slides.forEach(s => s.classList.remove("active"));

    if (slides[index]) {
        slides[index].classList.add("active");
    }
}

function nextSlide() {
    let slides = document.querySelectorAll(".slide");

    if (currentSlide < slides.length - 1) {
        currentSlide++;
        showSlide(currentSlide);
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
    }
}

function openTutorial() {
    const tutorial = document.getElementById("tutorial");
    tutorial.classList.remove("hidden");
    tutorial.style.display = "flex";
    currentSlide = 0;
    showSlide(0);
}

function closeTutorial() {
    const tutorial = document.getElementById("tutorial");
    tutorial.style.display = "none";
    tutorial.classList.add("hidden");
    openNameModal();
}

function openNameModal() {
    const nameModal = document.getElementById("nameModal");
    nameModal.classList.remove("hidden");
    nameModal.style.display = "flex";
    document.getElementById("userNameInput").focus();
}

window.onload = () => {

    newGame();

    const input = document.getElementById("input");
    const userNameInput = document.getElementById("userNameInput");

    input.addEventListener("input", () => {
        input.value = input.value.replace(/[^0-9]/g, "");
    });

    input.addEventListener("keypress", e => {
        if (e.key === "Enter") guess();
    });

    userNameInput.addEventListener("keypress", e => {
        if (e.key === "Enter") saveName();
    });

    openTutorial();
};
// ================= İSİM =================
function saveName() {
    document.getElementById("userNameInput").focus();
    const nameInput = document.getElementById("userNameInput");
    if (nameInput.value.trim() !== "") {
        userName = nameInput.value.trim();
        document.getElementById("nameModal").style.display = "none"; // Modalı kapat
        document.getElementById("nameModal").classList.add("hidden");
        // Hoş geldin mesajı
        const status = document.getElementById("status");
        status.innerText = `Hoş geldin ${userName}! Sayıyı bulabilecek misin?`;
        
        // --- SÜREYİ BURADA BAŞLATIYORUZ ---
        clearInterval(interval); // Güvenlik için önce temizle
        interval = setInterval(updateTimer, 1000); // Zamanlayıcıyı şimdi başlat!
        document.getElementById("input").focus();
        // ----------------------------------
    } else {
        nameInput.classList.add("input-error");
        setTimeout(() => nameInput.classList.remove("input-error"), 400);
    }
}
// --- SES KONTROL DEĞİŞKENLERİ ---
let isMuted = false; // Sesler başlangıçta açık

const winSound = document.getElementById("win-sound");
const loseSound = document.getElementById("lose-sound");

winSound.volume = 0.5;
loseSound.volume = 0.5;

function toggleMute() {
    const btn = document.getElementById("music-toggle");
    isMuted = !isMuted; // Durumu tersine çevir (true ise false, false ise true yap)

    if (isMuted) {
        btn.innerText = "🔇";
    } else {
        btn.innerText = "🔊"; 
    }
}