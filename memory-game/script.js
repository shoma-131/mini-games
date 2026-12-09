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
    card.addEventListener("click", function () {
        card.textContent = card.dataset.face;
        card.classList.add("open");
    });
});