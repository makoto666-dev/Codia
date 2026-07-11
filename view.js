const score = JSON.parse(localStorage.getItem("score")) || [];
const scoreContainer = document.getElementById("scoreContainer");

//保存したデータを順番に表示
function displayScore() {
    scoreContainer.innerHTML = "";

    score.forEach(item => {
        
        const measure = document.createElement("div");

        measure.className = "measure";

        measure.innerHTML = `
            <div class="chord">${item.chord}</div>
            <div class="lyric">${item.lyric}</div>
        `;

        //クリックイベント
        const chordElement = measure.querySelector(".chord");

        chordElement.addEventListener("click", () => {

            const chordName = chordElement.textContent;
            const image = document.getElementById("chordImage");

            document.getElementById("modalTitle").textContent = chordName + " の押さえ方";

            image.src = `chords/${chordName}.png`;

            document.getElementById("chordModal").classList.remove("hidden");

        });

        scoreContainer.appendChild(measure);
    });
}

displayScore();

document.getElementById("closeModal").addEventListener("click", () => {

    document.getElementById("chordModal").classList.add("hidden");

});

