document.addEventListener('DOMContentLoaded', () => {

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
const displayColumns = Number(document.getElementById("displayColumns").value);
const select = document.getElementById("displayColumnSelect");

select.value = displayColumns;

select.addEventListener("change", () => {
    scoreContainer.style.gridTemplateColumns = `repeat(${select.value}, 1fr)`;
});

//関数：保存したデータscore→画面に順番に表示
function displayScore() {
    
    scoreContainer.style.gridTemplateColumns = `repeat(${displayColumns}, 1fr)`;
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

//関数：画面の最新の内容を読み取り→scoreへ反映
function updateScoreFromScreen() {
    
    const measures = document.querySelectorAll(".measure");

    measures.forEach((measure, index) => {
        score[index] = {
            chord: measure.querySelector(".chord").textContent,
            lyric: measure.querySelector(".lyric").textContent
        };

    });
}

//関数：コード名をクリックしたときの動作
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

//関数：コード選択モーダルの画面中身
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

//関数：保存
async function saveScore(songId) {
    
    await fetch(`/songs/${songId}/contents`, {
        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            contents: score,
            display_columns: Number(select.value)
        })
    });

    alert("保存しました！");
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
    
    //画面をsocoreに反映
    updateScoreFromScreen();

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
    
    updateScoreFromScreen();
    const songId = document.getElementById("songId").value;

    //データベースsongsテーブルのcontentsを更新
    saveScore(songId);
}); 



});