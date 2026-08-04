const modal = document.getElementById("addSongModal");

//曲登録
document.getElementById("songForm").addEventListener("submit", async function(e){

    e.preventDefault();

    const title = document.getElementById("title").value;
    const artist = document.getElementById("artist").value;
    const displayColumns = Number(document.getElementById("displayColumns").value);

    const response = await fetch("/songs",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            title:title,
            artist:artist,
            display_columns:displayColumns

        })

    });

    const data = await response.json();

    alert("登録成功！ Song ID = " + data.id);
    
    //モーダルを閉じる
    modal.classList.add("hidden");

    //入力欄を空にする
    document.getElementById("songForm").reset();

    //ホーム画面を再読み込み
    location.reload();

});



//曲登録モーダルを開く
document.getElementById("createSongButton").addEventListener("click", function(e){
  e.preventDefault();
  modal.classList.remove("hidden");
});

//モーダルを閉じる
document.getElementById("closeModal").addEventListener("click", function(){
  modal.classList.add("hidden");
});