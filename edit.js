document.addEventListener('DOMContentLoaded', () => {

const score = JSON.parse(localStorage.getItem("score")) || [];
if(score.length === 0){

    score.push(
        { chord:"", lyric:"" },
        { chord:"", lyric:"" },
        { chord:"", lyric:"" },
        { chord:"", lyric:"" }
    );
}

const scoreContainer = document.getElementById("scoreContainer");
const grid = document.getElementById('chordGrid');
const chordList = ["C", "D", "E", "F", "G", "A", "B", "Am", "Bm", "Cm", "Dm", "Em", "Fm", "Gm", ""];


//関数：保存したデータを順番に表示する
function displayScore() {
    scoreContainer.innerHTML = "";

    score.forEach(item => {
        
        const measure = document.createElement("div");

        measure.className = "measure";

        measure.innerHTML = `
            <div class="chord editable">${item.chord}</div>
            <div class="lyric editable-lyric" contenteditable="true">${item.lyric}</div>
        `;

        scoreContainer.appendChild(measure);

    });

    setupChordEvents();
}

function setupChordEvents() {

    const chords = document.querySelectorAll('.chord.editable');
    
    //クリックするとモーダルを表示
    chords.forEach(chord => {
    
        chord.addEventListener('click', () => {
        
            currentChordElement = chord;
        
            document.getElementById('selectModal').classList.remove('hidden');
        
        });

    });
}

function setupChordGrid(){
    grid.innerHTML = "";

    //コード候補をモーダルに表示
    chordList.forEach(chordName => {

        const btn = document.createElement('button');

        btn.textContent = chordName;

        btn.addEventListener('click', () => {

            currentChordElement.textContent = chordName;

            document.getElementById('selectModal').classList.add('hidden');

        });

        grid.appendChild(btn);

    });
}

displayScore();
setupChordGrid();




//選択されたコードを保持
let currentChordElement = null;



//モーダルを閉じる
document.getElementById("closeSelectModal").addEventListener("click", () => {

    document.getElementById("selectModal").classList.add("hidden");

});


//コードの追加
document.getElementById("addMeasureBtn").addEventListener("click", () => {
    
    //小節を追加
    score.push({
        chord: "",
        lyric: ""
    });

    //画面の再描画
    displayScore();
})


//保存ボタンのクリックイベント
document.getElementById('saveBtn').addEventListener('click', () => {
    
    //データの保存
    const measures = [];

    document.querySelectorAll(".measure").forEach(measure => {

    const chordElement = measure.querySelector(".chord");
    const lyricElement = measure.querySelector(".lyric");

    measures.push({
        chord: chordElement ? chordElement.textContent : "",
        lyric: lyricElement ? lyricElement.textContent : ""
    });
    
    });
    
    //ローカルストレージへの保存
    localStorage.setItem("score", JSON.stringify(measures));
    alert('保存しました');
}); 



});