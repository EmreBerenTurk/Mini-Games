let grid = [];
let puzzle = [];
let level = 0;
let time = 0;
let timer;
let score = 0;
let lives = 3;

// PUZZLE LEVELLER
function loadPuzzle() {
    if (level === 0) {
        puzzle = [
            [0,0,1,0,2,0],
            [2,5,0,3,0,0],
            [5,0,2,0,4,6],
            [4,1,0,2,5,3],
            [1,4,0,0,3,2],
            [6,2,3,4,0,0]
        ];
        document.getElementById("levelText").innerText = "KOLAY SEVİYE";
    }
    else if (level === 1) {
        puzzle = [
            [5,0,0,0,3,0],
            [2,3,4,0,0,0],
            [6,0,3,4,5,2],
            [4,2,0,0,6,3],
            [1,5,0,0,0,6],
            [3,0,0,5,0,0]
        ];
        document.getElementById("levelText").innerText = "ORTA SEVİYE";
    }
    else {
        puzzle = [
            [0,0,1,4,0,3],
            [0,0,0,2,6,0],
            [0,3,0,0,2,0],
            [0,4,2,0,0,0],
            [6,0,3,0,4,0],
            [0,1,0,6,0,0]
        ];
        document.getElementById("levelText").innerText = "ZOR SEVİYE";
    }
}

function createBoard() {
    let container = document.getElementById("grid");
    container.innerHTML = "";
    grid = [];

    loadHighScore();
    loadPuzzle();

    time = 0;
    clearInterval(timer);
    timer = setInterval(() => {
        time++;
        document.getElementById("timer").innerText = "Süre: " + time + " sn";
    }, 1000);

    for (let i = 0; i < 6; i++) {
        grid[i] = [];

        for (let j = 0; j < 6; j++) {
            let input = document.createElement("input");
            input.className = "cell";
            input.maxLength = 1;
            input.addEventListener("focus", () => highlightRowCol(i, j));
            input.addEventListener("input", (e) => {
                // Sadece 1-6 arası rakamlara izin ver, değilse temizle
                if (!/^[1-6]$/.test(e.target.value)) {
                e.target.value = "";
                return;
                }
                validateCell(i, j);
                highlightSameNumbers(parseInt(input.value));
            });

            if (puzzle[i][j] !== 0) {
                input.value = puzzle[i][j];
                input.disabled = true;
                input.classList.add("fixed");
            }

            container.appendChild(input);
            grid[i][j] = input;
        }
    }
}

function checkSudoku() {
    let current = [];

    for (let i = 0; i < 6; i++) {
        current[i] = [];

        for (let j = 0; j < 6; j++) {
            let val = parseInt(grid[i][j].value);

            if (!val || val < 1 || val > 6) {
                return false;
            }

            current[i][j] = val;
        }
    }

    // SATIR + SÜTUN
    for (let i = 0; i < 6; i++) {
        let row = new Set();
        let col = new Set();

        for (let j = 0; j < 6; j++) {
            if (row.has(current[i][j]) || col.has(current[j][i])) {
                document.getElementById("status").innerText = "Hatalı!";
                shakeCell(grid[i][j]);
                return;
            }
            row.add(current[i][j]);
            col.add(current[j][i]);
        }
    }

    // 2x3 BOX
    for (let br = 0; br < 6; br += 2) {
        for (let bc = 0; bc < 6; bc += 3) {

            let box = new Set();

            for (let i = 0; i < 2; i++) {
                for (let j = 0; j < 3; j++) {

                    let val = current[br + i][bc + j];

                    if (box.has(val)) {
                        document.getElementById("status").innerText = "Hatalı!";
                        return;
                    }

                    box.add(val);
                }
            }
        }
    }

    // DOĞRUYSA LEVEL ARTIR
    level++;

    if (level < 3) {
        document.getElementById("status").innerText = "Seviye geçildi!";

        document.body.style.background = "#2ecc71";
        setTimeout(() => {
            document.body.style.background = "";
        }, 1000);
        createBoard();
    } else {
        showMessage("TEBRİKLER! OYUN BİTTİ!", "success");
        document.body.style.background = "#2ecc71";
        setTimeout(() => {
            document.body.style.background = "";
        }, 1000);

        clearInterval(timer);
    }
}

function newGame() {
    level = 0;
    score = 0;
    lives = 3;

    updateScore();
    updateLives();

    createBoard();
}

function clearBoard() {
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 6; j++) {

            let cell = grid[i][j];

            // sadece yanlış hücreleri temizle
            if (cell.classList.contains("error")) {
                cell.value = "";
                cell.classList.remove("error");
            }
        }
    }
}

window.onload = function () {
    if (localStorage.getItem("tutorialShown")) {
        document.getElementById("tutorial-modal").style.display = "none";
    }
    score = 0;
    lives = 3;

    updateScore();
    updateLives();
    createBoard();
};

function validateCell(row, col) {

    let cell = grid[row][col];
    let val = parseInt(cell.value);

    if (!val) {
        cell.classList.remove("error", "correct");
        return;
    }

    if (val < 1 || val > 6) {
        cell.classList.add("error");
        return;
    }

    let current = [];

    for (let i = 0; i < 6; i++) {
        current[i] = [];
        for (let j = 0; j < 6; j++) {
            current[i][j] = parseInt(grid[i][j].value) || 0;
        }
    }

    let isValid = true;

    // SATIR
    for (let j = 0; j < 6; j++) {
        if (j !== col && current[row][j] === val) {
            isValid = false;
        }
    }

    // SÜTUN
    for (let i = 0; i < 6; i++) {
        if (i !== row && current[i][col] === val) {
            isValid = false;
        }
    }

    // BOX
    let startRow = Math.floor(row / 2) * 2;
    let startCol = Math.floor(col / 3) * 3;

    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 3; j++) {
            let r = startRow + i;
            let c = startCol + j;

            if ((r !== row || c !== col) && current[r][c] === val) {
                isValid = false;
            }
        }
    }

    // SONUÇ
    if (isValid) {
        if (!cell.classList.contains("correct")) {
            score += 10;
            updateScore();
        }

        cell.classList.remove("error");
        cell.classList.add("correct");
    } else {
        if (!cell.classList.contains("error")) {
            lives--;
            updateLives();
            showMessage("Hatali giriş!", "error");
        }

        cell.classList.add("error");
        cell.classList.remove("correct");

        shakeCell(cell);
    }

    //  GAME OVER
    if (lives <= 0) {
        saveHighScore();
        showMessage("OYUN BİTTİ!", "error");
        location.reload();
    }
    //  Oyun tamamlandı mı kontrol et
    if (isBoardComplete()) {

        level++;

        if (level < 3) {
            showMessage("Seviye geçildi!", "success");
            
            // PUAN BONUSU
            score += 50;
            updateScore();

            // CAN EKLE (EN ÇOK 3)
            if (lives < 3) {
                lives++;

                updateLives();

                // CAN ARTIŞ ANİMASYONU
                let livesEl = document.getElementById("lives");
                livesEl.classList.add("lives-gain");

                setTimeout(() => {
                    livesEl.classList.remove("lives-gain");
                }, 500);
            }   

            createBoard();

        } else {
            showMessage("TEBRİKLER! OYUN BİTTİ!", "success");
            clearInterval(timer);
        }
    }
}

function shakeCell(cell) {
    cell.classList.add("shake");

    setTimeout(() => {
        cell.classList.remove("shake");
    }, 300);
}

function updateLives() {
    let heart = "❤️";
    let livesEl = document.getElementById("lives");

    livesEl.innerText = "Can: " + heart.repeat(lives);

    // normal animasyon
    livesEl.classList.add("lives-animate");

    setTimeout(() => {
        livesEl.classList.remove("lives-animate");
    }, 400);
}

function updateScore() {
    document.getElementById("score").innerText = "Puan: " + score;
}

function isBoardComplete() {
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 6; j++) {

            let val = parseInt(grid[i][j].value);

            // boş varsa bitmemiş
            if (!val) return false;

            // doğru değilse bitmemiş
            if (!grid[i][j].classList.contains("correct") && !grid[i][j].disabled) {
                return false;
            }
        }
    }
    return true;
}

function saveHighScore() {
    let best = localStorage.getItem("highScore") || 0;

    if (score > best) {
        localStorage.setItem("highScore", score);
    }
}

function loadHighScore() {
    let best = localStorage.getItem("highScore") || 0;
    document.getElementById("highScore").innerText = "En Yüksek Skor: " + best;
}

function showMessage(text, type) {
    let msg = document.createElement("div");
    msg.className = "error-message";

    // tipe göre renk
    if (type === "success") {
        msg.style.background = "#2ecc71";
    } else {
        msg.style.background = "#e74c3c";
    }

    msg.innerText = text;

    document.body.appendChild(msg);

    setTimeout(() => {
        msg.style.animation = "fadeOut 0.5s forwards";
    }, 1200);

    setTimeout(() => {
        msg.remove();
    }, 1700);
}

function highlightRowCol(row, col) {

    // önce her şeyi temizle
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 6; j++) {
            grid[i][j].classList.remove("highlight", "box-highlight");
        }
    }

    // SATIR
    for (let j = 0; j < 6; j++) {
        if (!grid[row][j].classList.contains("correct") &&
            !grid[row][j].classList.contains("error")) {
            grid[row][j].classList.add("highlight");
        }
    }

    // SÜTUN
    for (let i = 0; i < 6; i++) {
        if (!grid[i][col].classList.contains("correct") &&
            !grid[i][col].classList.contains("error")) {
            grid[i][col].classList.add("highlight");
        }
    }

    //  BOX (2x3)
    let startRow = Math.floor(row / 2) * 2;
    let startCol = Math.floor(col / 3) * 3;

    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 3; j++) {

            let r = startRow + i;
            let c = startCol + j;

            if (!grid[r][c].classList.contains("correct") &&
                !grid[r][c].classList.contains("error")) {
                grid[r][c].classList.add("box-highlight");
            }
        }
    }
    highlightSameNumbers(parseInt(grid[row][col].value));
}

function toggleTheme() {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
}

let theme = localStorage.getItem("theme");

if (theme === "light") {
    document.body.classList.add("light-mode");
}

function highlightSameNumbers(value) {

    // önce temizle
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 6; j++) {
            grid[i][j].classList.remove("same-number");
        }
    }

    if (!value) return;

    // aynı sayıları bul
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 6; j++) {

            let cellValue = parseInt(grid[i][j].value);

            if (cellValue === value) {
                grid[i][j].classList.add("same-number");
            }
        }
    }
}

function closeTutorial() {
    document.getElementById("tutorial-modal").style.display = "none";
}

let isMusicPlaying = false;
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle");

function toggleMusic() {
    if (!isMusicPlaying) {
        bgMusic.play().catch(error => {
            console.log("Müzik başlatılamadı", error);
        });
        musicBtn.innerText = "🔊"; 
        isMusicPlaying = true;
    } else {
        bgMusic.pause();
        musicBtn.innerText = "🔇";
        isMusicPlaying = false;
    }
}