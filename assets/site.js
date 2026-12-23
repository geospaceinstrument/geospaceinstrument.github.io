'use strict';
const buttons = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.product-card[data-group]')];
const search = document.getElementById('product-search');
const title = document.getElementById('result-title');
const count = document.getElementById('result-count');
const empty = document.getElementById('no-results');
let category = buttons[0].dataset.filter;
const normalise = value => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
const cardText = new Map(cards.map(card => [card,normalise(card.querySelector('.card-body').textContent)]));
function render() {
  const terms = normalise(search.value).split(' ').filter(Boolean);
  const searching = terms.length > 0;
  let visible = 0;
  for (const card of cards) {
    const show = searching ? terms.every(term => cardText.get(card).includes(term)) : card.dataset.group === category;
    card.hidden = !show;
    if (show) visible += 1;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(!searching && button.dataset.filter === category));
  }
  title.textContent = searching ? 'Search results' : buttons.find(x => x.dataset.filter === category).querySelector('span').textContent;
  count.textContent = `${visible} ${visible === 1 ? 'product' : 'products'}`;
  empty.hidden = visible > 0;
}
for (const button of buttons) {
  button.addEventListener('click', () => {
    category = button.dataset.filter;
    search.value = '';
    render();
  });
}
search.addEventListener('input', render);
search.addEventListener('keydown', event => {
  if (event.key === 'Escape' && search.value) {
    search.value = '';
    render();
  }
});
document.getElementById('clear-search').addEventListener('click', () => {
  search.value = '';
  render();
  search.focus();
});
document.querySelector('.categories').hidden = false;
document.querySelector('.search').hidden = false;
render();
