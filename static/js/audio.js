function convertNote(note) {
    return note
        .replace("C#", "Db")
        .replace("D#", "Eb")
        .replace("F#", "Gb")
        .replace("G#", "Ab")
        .replace("A#", "Bb");
}

function playSound(note) {
    note = convertNote(note);

    const audio = new Audio(`/static/sounds/piano/${note}.mp3`);

    audio.currentTime = 0;
    audio.play().catch(() => {});
}