document.addEventListener('DOMContentLoaded', () => {

    // HTML要素を取得
    const searchInput = document.getElementById('songSearch');
    const songCards = document.querySelectorAll('.song-card');
    const noResults = document.getElementById('noResults');

    // 検索欄に入力されたときの処理
    searchInput.addEventListener('input', () => {

        // 入力された文字を取得
        const keyword = searchInput.value.toLowerCase().trim();

        // 該当する曲の数
        let visibleCount = 0;

        songCards.forEach(card => {

            // 曲名とアーティスト名を取得
            const title = card.dataset.title.toLowerCase();
            const artist = card.dataset.artist.toLowerCase();

            // 検索文字が空の場合は全て表示
            const isMatch = keyword === '' ||
                title.includes(keyword) ||
                artist.includes(keyword);

            // 曲カードの表示・非表示
            card.classList.toggle('hidden', !isMatch);

            if (isMatch) {
                visibleCount++;
            }
        });

        // 検索結果が0件ならメッセージを表示
        noResults.classList.toggle('hidden', visibleCount > 0);
    });

    // 並び替え用のHTML要素を取得
    const sortSelect = document.getElementById('sortSelect');
    const songList = document.getElementById('songList');

    // 並び替えが選択されたときの処理
    sortSelect.addEventListener('change', () => {

        // 曲カードを配列に変換
        const cards = Array.from(songCards);

        // 選択された並び順を取得
        const sortOrder = sortSelect.value;

        // 曲名を比較して並び替える
        cards.sort((a, b) => {

          let valueA;
          let valueB;

          // 比較する項目を決定
          if (sortOrder === 'titleAsc' || sortOrder === 'titleDesc') {
              valueA = a.dataset.title;
              valueB = b.dataset.title;
          } else {
              valueA = a.dataset.artist;
              valueB = b.dataset.artist;
          }

          // 文字列を比較
          const collator = new Intl.Collator('ja', { numeric: true, sensitivity: 'base' });
          const result = collator.compare(valueA, valueB);

          // 昇順・降順を決定
          if (sortOrder === 'titleDesc' || sortOrder === 'artistDesc') {
              return -result;
          }

          return result;
        });

        // 並び替えた順番でHTMLに追加
        cards.forEach(card => {
            songList.appendChild(card);
        });

    });

    

});
