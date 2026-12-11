const emojis = ["🍎", "🍌", "🍇", "🍓", "🍊", "🍉", "🍒", "🥝"];
const faces = emojis.concat(emojis);
for (let i = faces.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    const temp = faces[i];
    faces[i] = faces[j];
    faces[j] = temp;
}

const cards = document.querySelectorAll(".card");
cards.forEach(function (card, index) {
    card.dataset.face = faces[index];

    let firstCard = null;
    let lock = false;
    let matchedCount = 0;
    const message = document.getElementById("message");

// 各カードのクリック処理の中身
card.addEventListener("click", function () {
    if (lock || card.classList.contains("open")) {
        return;
    }
    card.textContent = card.dataset.face;
    card.classList.add("open");

    if (firstCard === null) {
        firstCard = card;
        return;
    }

    if (firstCard.dataset.face === card.dataset.face) {
        matchedCount += 1;
        firstCard = null;
        if (matchedCount === 8) {
            message.textContent = "クリア！";
        }
    } else {
        lock = true;
        setTimeout(function () {
            firstCard.textContent = "?";
            firstCard.classList.remove("open");
            card.textContent = "?";
            card.classList.remove("open");
            firstCard = null;
            lock = false;
        }, 1000);
    }
    });
});