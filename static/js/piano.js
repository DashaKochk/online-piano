const piano = document.getElementById("piano");

const whiteNotes = ["C", "D", "E", "F", "G", "A", "B"];
const blackMap = {
    "C": "C#",
    "D": "D#",
    "F": "F#",
    "G": "G#",
    "A": "A#"
};

let showLabels = false;

function createPiano() {
    piano.innerHTML = "";

    let octave = 0;
    let whiteIndex = 0;

    for (let i = 0; i < 52; i++) { // 52 белые клавиши
        let note = whiteNotes[i % 7];

        if (note === "C" && i !== 0) octave++;

        let fullNote = note + octave;

        // 🎹 БЕЛАЯ
        let whiteKey = document.createElement("div");
        whiteKey.className = "white";
        whiteKey.dataset.note = fullNote;

        whiteKey.addEventListener("mousedown", () => playKey(fullNote));

        // подписи
        let label = document.createElement("span");
        label.className = "label";
        label.innerText = fullNote;
        whiteKey.appendChild(label);

        piano.appendChild(whiteKey);

        // 🎹 ЧЕРНАЯ (если есть)
        if (blackMap[note]) {
            let blackNote = blackMap[note] + octave;

            let blackKey = document.createElement("div");
            blackKey.className = "black";
            blackKey.dataset.note = blackNote;

            blackKey.style.left = (whiteIndex * 60 + 40) + "px";

            blackKey.addEventListener("mousedown", () => playKey(blackNote));

            piano.appendChild(blackKey);
        }

        whiteIndex++;
    }
}

function playKey(note) {
    playSound(note);
    recordNote(note);
}

document.addEventListener("DOMContentLoaded", createPiano);

function toggleLabels() {
    showLabels = !showLabels;

    document.querySelectorAll(".label").forEach(label => {
        label.style.display = showLabels ? "block" : "none";
    });
}