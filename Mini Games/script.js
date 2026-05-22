let isMusicPlaying = false;
const bgMusic = document.getElementById("main-bg-music");
const musicBtn = document.getElementById("main-music-toggle");

bgMusic.volume = 0.2;

function toggleMainMusic() {
    if (!isMusicPlaying) {
        bgMusic.play().catch(error => {
            console.log("Müzik etkileşim bekliyor:", error);
        });
        musicBtn.innerText = "🔊";
        isMusicPlaying = true;
    } else {
        bgMusic.pause();
        musicBtn.innerText = "🔇";
        isMusicPlaying = false;
    }
}