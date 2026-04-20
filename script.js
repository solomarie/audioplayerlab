const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const volume = document.getElementById("volume");
const muteBtn = document.getElementById("muteBtn");
const timeDisplay = document.getElementById("time");

audio.addEventListener("timeupdate", () => {
    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);

    if (seconds < 10) seconds = "0" + seconds;

    timeDisplay.textContent = minutes + ":" + seconds;
});

muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;

    if (audio.muted) {
        muteBtn.textContent = "Unmute";
    } else {
        muteBtn.textContent = "Mute";
    }
});
playBtn.addEventListener("click", () => {
    audio.play();
});

pauseBtn.addEventListener("click", () => {
    audio.pause();
});
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

