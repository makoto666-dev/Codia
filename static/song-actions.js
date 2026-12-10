
document.addEventListener("DOMContentLoaded", () => {

    // 三点メニューの開閉
    const menuButtons = document.querySelectorAll(".song-menu-button");

    menuButtons.forEach(button => {
        const menu = button.parentElement.querySelector(".song-action-menu");

        button.addEventListener("click", (e) => {
            e.stopPropagation();

            // 他のメニューを閉じる
            document.querySelectorAll(".song-action-menu").forEach(otherMenu => {
                if (otherMenu !== menu) {
                    otherMenu.classList.add("hidden");
                }
            });

            menu.classList.toggle("hidden");
        });
    });

    // メニュー以外をクリックしたら閉じる
    document.addEventListener("click", () => {
        document.querySelectorAll(".song-action-menu").forEach(menu => {
            menu.classList.add("hidden");
        });
    });

    // 曲削除
    const deleteButtons = document.querySelectorAll(".delete-song-button");

    deleteButtons.forEach(button => {
        button.addEventListener("click", async (e) => {
            e.stopPropagation();

            const card = button.closest(".song-card");
            const songId = card.dataset.songId;
            const songTitle = card.dataset.title;

            const confirmed = confirm(`「${songTitle}」を削除しますか？`);

            if (!confirmed) {
                return;
            }

            const response = await fetch(`/songs/${songId}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (response.ok) {
                alert("曲を削除しました。");
                location.reload();
            } else {
                alert(data.message);
            }
        });
    });

});

