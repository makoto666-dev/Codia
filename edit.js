console.log('edit.js is loaded');

document.addEventListener('DOMContentLoaded', () => {

const chords = document.querySelectorAll('.chord.editable');
const grid = document.getElementById('chordGrid');

//クリックするとモーダルを表示
chords.forEach(chord => {
    
    chord.addEventListener('click', () => {
        
        currentChordElement = chord;
        
        document.getElementById('selectModal').classList.remove('hidden');
        
    });

});

const chordList = ["C", "D", "E", "F", "G", "A", "B", "Am", "Bm", "Cm", "Dm", "Em", "Fm", "Gm"];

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

//選択されたコードを保持
let currentChordElement = null;

//モーダルを閉じる
document.getElementById("closeSelectModal").addEventListener("click", () => {

    document.getElementById("selectModal").classList.add("hidden");

});

//保存ボタンのクリックイベント
document.getElementById('saveBtn').addEventListener('click', () => {
    alert('保存しました');
}); 

});