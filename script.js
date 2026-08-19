const cardEl = [...document.querySelectorAll(".card")];

function render() {
  cardEl.forEach((card, index) => {
    card.style.zIndex = cardEl.length - index;
    card.style.top = `${index * 20}px`;
    card.style.left = `${index * 20}px`;
  });

}

cardEl.forEach((card) => {
  card.addEventListener("click", () => {
    const index = cardEl.indexOf(card);

    cardEl.splice(index, 1);
    cardEl.unshift(card);

    render();
  });
});
render();



