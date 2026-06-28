document.querySelectorAll(".chord").forEach(chord => {

    chord.addEventListener("click", () => {

        const chordName = chord.textContent;

        document.getElementById("modalTitle").textContent = chordName + " の押さえ方";

        document.getElementById("chordModal").classList.remove("hidden");

    });

});

document.getElementById("closeModal").addEventListener("click", () => {

    document.getElementById("chordModal").classList.add("hidden");

});