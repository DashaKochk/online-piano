let recording = false;
let recorded = [];
let startTime = 0;

function startRecording() {
    recorded = [];
    recording = true;
    startTime = Date.now();
}

function stopRecording() {
    recording = false;
}

function recordNote(note) {
    if (!recording) return;

    recorded.push({
        note: note,
        time: Date.now() - startTime
    });
}

function playRecording() {
    recorded.forEach(item => {
        setTimeout(() => {
            playSound(item.note);
        }, item.time);
    });
}

function saveRecording() {
    const blob = new Blob([JSON.stringify(recorded)], {type: "application/json"});
    const a = document.createElement("a");

    a.href = URL.createObjectURL(blob);
    a.download = "melody.json";
    a.click();
}

document.getElementById("fileInput")?.addEventListener("change", function() {
    const reader = new FileReader();

    reader.onload = function(e) {
        recorded = JSON.parse(e.target.result);
    };

    reader.readAsText(this.files[0]);
});

function startRecording() {
    recorded = [];
    recording = true;
    startTime = Date.now();

    document.getElementById("recordBtn").classList.add("recording");
}

function stopRecording() {
    recording = false;

    document.getElementById("recordBtn").classList.remove("recording");
}