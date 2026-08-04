const scoreContainer = document.getElementById("scoreContainer");
const displayColumns = Number(document.getElementById("displayColumns").value);

//保存したデータを順番に表示
function displayScore() {
    scoreContainer.style.gridTemplateColumns = `repeat(${displayColumns}, 1fr)`;
    scoreContainer.innerHTML = "";

    score.forEach(item => {
        
        const measure = document.createElement("div");

        measure.className = "measure";

        measure.innerHTML = `
            <div class="chord">${item.chord || ""}</div>
            <div class="lyric">${item.lyric || ""}</div>
        `;

    scoreContainer.appendChild(measure);
    });
}

displayScore();

document.querySelectorAll(".chord").forEach(chord => {

    chord.addEventListener("click", () => {

        const chordName = chord.textContent;
        const chordImage = document.getElementById("chordImage");

        document.getElementById("modalTitle").textContent = chordName + " の押さえ方";

        chordImage.src = `../static/chords/${chordName}.png`;

        document.getElementById("chordModal").classList.remove("hidden");

    });

});

document.getElementById("closeModal").addEventListener("click", () => {

    document.getElementById("chordModal").classList.add("hidden");

});

