const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const cellSize = 25;
let gameStarted = false;
let currentLevel = 0;
let levels = [];
let completedLevels = [false, false, false];
let flowersByLevel = [];
let activationPoints = [];
let levelNames = ["Sevgili", "Nişan", "Düğün"];
let levelStories = [
    "Bir zamanlar iki yarım kalp vardı...\nİlk bakışta başlayan bir masal gibi.\nAdım adım kalpleri yakınlaşıyordu...",
    "Zaman geçtikçe bağ güçlendi...\nBirlikte yürümek bir alışkanlık oldu.\nGüvenin tam zamanıydı.",
    "İşte geldiler sona...\nArtık iki kalp değil, tek bir kalpti onlarınki.\nGerçek aşk birlikte ilerlemektir."
];
let unlockedLevel = 0; // sadece 0 yani Seviye 1 açık

let maze, flowers, collected, activation, player1, player2;

// RESİMLER
const img1 = new Image(); img1.src = "Resimler/erkek_kalp.png";
const img2 = new Image(); img2.src = "Resimler/kadin_kalp.png";
const imgHeart = new Image(); imgHeart.src = "Resimler/tam_kalp.png";
const imgFlower = new Image(); imgFlower.src = "Resimler/gul.png";
const imgAct = new Image(); imgAct.src = "Resimler/aktifleme_noktasi.png";

function playSound(file) {
    let audio = new Audio("Sesler/" + file);
    audio.play().catch(e => console.log("Ses çalınamadı"));
}

function setupLevels() {
    // SEVİYE 1 
    levels[0] =[
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
        [1,0,1,0,1,0,1,1,1,1,0,1,1,1,1,0,1,1,0,1],
        [1,0,1,0,0,0,0,0,0,1,0,1,0,0,1,0,0,0,0,1],
        [1,0,1,1,1,1,1,1,0,1,0,1,1,0,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,1,0,0,0,0,1,0,1,0,0,0,0,1],
        [1,1,1,1,1,1,0,1,1,1,1,0,1,0,1,0,1,1,1,1],
        [1,0,0,0,0,1,0,0,0,0,1,0,1,0,1,0,0,0,0,1],
        [1,0,1,1,0,1,1,1,1,0,1,1,1,0,1,1,0,1,0,1],
        [1,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,1],
        [1,0,1,0,1,1,1,0,1,1,1,1,1,0,1,0,1,1,0,1],
        [1,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,1],
        [1,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,0,1,1],
        [1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1],
        [1,0,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ];
    flowersByLevel[0] = [{x:11,y:7}, {x:9,y:8}, {x:1,y:18}];
    activationPoints[0] = {x:18,y:1};

    // SEVİYE 2
    levels[1] = [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,1,0,1,0,1,0,0,0,1,0,1,0,0,0,1,0,0,1],
        [1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,0,1,1,0,1],
        [1,0,0,0,0,0,1,0,1,0,1,0,0,0,1,0,0,0,0,1],
        [1,1,1,1,1,0,1,0,1,0,1,1,1,0,1,1,1,1,0,1],
        [1,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,1,0,0,1],
        [1,0,1,0,1,0,1,1,1,1,1,0,1,1,1,0,1,1,1,1],
        [1,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1],
        [1,0,1,1,1,1,1,1,1,0,1,1,1,0,1,1,1,0,1,1],
        [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,1],
        [1,1,1,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,0,1],
        [1,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,1],
        [1,0,1,0,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1,1],
        [1,0,1,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1],
        [1,0,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ];

    flowersByLevel[1] = [{x:13,y:9}, {x:9,y:13}, {x:18,y:2}];
    activationPoints[1] = {x:1,y:5};

    // SEVİYE 3
    levels[2] = [
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,1,0,0,0,1,0,0,0,1,0,0,1,0,0,0,0,1],
        [1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,1,1,0,1],
        [1,0,0,0,0,1,0,1,0,1,0,0,0,0,0,0,0,1,0,1],
        [1,0,1,1,0,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1],
        [1,0,1,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,1],
        [1,0,1,0,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1],
        [1,0,0,0,1,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1],
        [1,1,1,0,1,0,1,1,1,1,0,1,0,1,1,1,1,1,0,1],
        [1,0,0,0,1,0,1,0,0,1,0,1,0,0,0,0,0,1,0,1],
        [1,0,1,1,1,0,1,0,1,1,0,1,1,1,1,1,0,1,0,1],
        [1,0,1,0,0,0,0,0,1,0,0,0,0,0,0,1,0,1,0,1],
        [1,0,1,0,1,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1],
        [1,0,1,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,1],
        [1,0,1,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,0,1],
        [1,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1],
        [1,1,1,1,0,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
        [1,0,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
    ];
    flowersByLevel[2] = [{x:8,y:9}, {x:8,y:3}, {x:8,y:18}];
    activationPoints[2] = {x:18,y:15};
}

let selectedLevel = 0;

function selectLevel(i) {
    if (i > unlockedLevel) {
        showMessage("Bu seviye kilitli 🔒");
        return;
    }

    selectedLevel = i;

    document.getElementById("levelMenu").style.display = "none";
    document.getElementById("levelPreview").style.display = "flex";

    document.getElementById("previewTitle").innerText =
        `Seviye ${i+1}: ${levelNames[i]}`;

    document.getElementById("previewStory").innerText =
        levelStories[i];
}

function updateMenu() {
    for (let i = 0; i < 3; i++) {
        let btn = document.getElementById("lvl" + i);

        if (i > unlockedLevel) {
            btn.classList.add("locked");
            btn.innerText = `Seviye ${i+1} 🔒`;
        } else {
            btn.classList.remove("locked");
            btn.innerText = `Seviye ${i+1}`;
        }
    }
}

function loadLevel(i) {
    if (i >= levels.length) {
        alert("TEBRİKLER! TÜM SEVİYELER TAMAMLANDI ❤️");
        return;
    }
    if (i > unlockedLevel) {
        alert("Bu seviye henüz kilitli 🔒");
        return;
    }
    maze = levels[i];
    flowers = flowersByLevel[i];
    activation = activationPoints[i];
    collected = [];
    player1 = {x:1, y:1};
    player2 = {x:maze[0].length-2, y:maze.length-2};

    document.getElementById("levelText").innerText = `Seviye ${i+1}: ${levelNames[i]}`;
    document.getElementById("hikayeKutusu").innerText = levelStories[i];
}

function startGame() {
    document.getElementById("gameGuide").style.display = "none";
    document.getElementById("levelMenu").style.display = "flex";

    updateMenu();
}

function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // LABİRENT
    for(let y=0; y<maze.length; y++){
        for(let x=0; x<maze[y].length; x++){
            if(maze[y][x] === 1){
                ctx.fillStyle = "DarkSlateGray"; 
                ctx.fillRect(x*cellSize, y*cellSize, cellSize, cellSize);
            } else {
                ctx.fillStyle = "White";
                ctx.fillRect(x*cellSize, y*cellSize, cellSize, cellSize);
                ctx.strokeStyle = "DarkSlateGray";
                ctx.strokeRect(x*cellSize, y*cellSize, cellSize, cellSize);
            }
        }
    }

    // GÜLLER VE AKTİFLEME NOKTASI
    ctx.save();
    ctx.shadowColor = "#2ecc71"; // Yeşil parlama
    ctx.drawImage(imgAct, activation.x * cellSize, activation.y * cellSize, cellSize , cellSize);
    ctx.restore();
    flowers.forEach(f => {
        if(!collected.find(c => c.x===f.x && c.y===f.y)) {
            ctx.save();
            ctx.shadowBlur = 8;
            ctx.shadowColor = "red";
            ctx.drawImage(imgFlower, f.x*cellSize, f.y*cellSize, cellSize, cellSize);
            ctx.restore();
        }
    });

    // OYUNCULAR
    if(player1.x === player2.x && player1.y === player2.y) {
       ctx.save();
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ff4d6d";
        ctx.drawImage(imgHeart, player1.x * cellSize, player1.y * cellSize, cellSize, cellSize);
        ctx.restore();
    } else {
        ctx.drawImage(img1, player1.x*cellSize + 2, player1.y*cellSize + 2, cellSize-4, cellSize-4);
        ctx.drawImage(img2, player2.x*cellSize + 2, player2.y*cellSize + 2, cellSize-4, cellSize-4);
    }

    updateHUD();
}


function updateHUD() {
    const display = document.getElementById("flower-display");
    display.innerHTML = ""; 
    
    flowers.forEach((f, i) => {
        const img = document.createElement("img");
        img.src = "Resimler/gul.png";
        img.className = "hud-flower";
        img.style.width = "25px";
        img.style.height = "25px";
        // Eğer bu gül toplananlar listesinde yoksa (indeks kontrolü)
        if (i >= collected.length) {
            img.classList.add("not-collected");
        }
        display.appendChild(img);
    });
}

function move(p, key, up, down, left, right) {
    let x = p.x, y = p.y;
    if (key === up && maze[y-1][x] === 0) y--;
    else if (key === down && maze[y+1][x] === 0) y++;
    else if (key === left && maze[y][x-1] === 0) x--;
    else if (key === right && maze[y][x+1] === 0) x++;
    p.x = x; p.y = y;
}

document.addEventListener("keydown", e => {
    if (!gameStarted) return;
    move(player1, e.key.toLowerCase(), "w", "s", "a", "d");
    move(player2, e.key, "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight");

    // Gül Toplama (Kadın aktif noktadayken erkek gülün üstüne gelmeli)
    if(player2.x === activation.x && player2.y === activation.y) {
        flowers.forEach(f => {
            if(player1.x === f.x && player1.y === f.y && !collected.find(c => c.x===f.x && c.y===f.y)) {
                collected.push(f);
                playSound("gul_toplama_sesi.wav");
                updateHUD();
            }
        });
    }

    // Seviye Bitirme
    if(player1.x === player2.x && player1.y === player2.y && collected.length === flowers.length) {
        levelEnding = true;

        // Önce kalp birleşsin
        draw();

        setTimeout(() => {
            showLevelComplete();
            levelEnding = false;
        }, 600); 
    }
        draw();
        updateHUD();
    });


// Başlangıç Kontrolleri
setupLevels();
let loaded = 0;
[img1, img2, imgHeart, imgFlower, imgAct].forEach(img => {
    img.onload = () => { loaded++; };
});

function startSelectedLevel() {
    document.getElementById("levelPreview").style.display = "none";

    gameStarted = true;
    currentLevel = selectedLevel;

    loadLevel(currentLevel);
    draw();
}

function backToMenu() {
    document.getElementById("levelPreview").style.display = "none";
    document.getElementById("levelMenu").style.display = "flex";
}

function showMessage(text) {
    const msg = document.getElementById("gameMessage");
    msg.innerText = text;
    msg.style.opacity = 1;

    setTimeout(() => {
        msg.style.opacity = 0;
    }, 2000);
}

function showLevelComplete() {

    playSound("level_atlama_sesi.wav");

    if (!completedLevels[currentLevel]) {
        completedLevels[currentLevel] = true;

        if (currentLevel === unlockedLevel) {
            unlockedLevel++;
        }
    }

    document.getElementById("levelCompleteScreen").style.display = "flex";

    document.getElementById("completeText").innerText =
        `${levelNames[currentLevel]} tamamlandı! ❤️`;

    gameStarted = false;
}

function nextLevel() {

    document.getElementById("levelCompleteScreen").style.display = "none";

    currentLevel++;

    if (currentLevel >= levels.length) {
        showMessage("Tüm oyun bitti! 🎉");
        goMenu();
        return;
    }

    loadLevel(currentLevel);
    gameStarted = true;
    draw();
}

function goMenu() {
    document.getElementById("levelCompleteScreen").style.display = "none";
    document.getElementById("levelMenu").style.display = "flex";
    updateMenu();
}
