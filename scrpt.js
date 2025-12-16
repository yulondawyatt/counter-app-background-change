const addButtonEl = document.getElementById('counterAdd');
const subButtonEl = document.getElementById('counterSub');
const counterDisplayEl = document.getElementById('counterDisplay');

let total = 10;
let limit = 20;

const updateCounterDisplay = () => {
  if (total > limit) {
    total = limit;
  }

  if (total < 0) {
    total = 0;
  }

  counterDisplayEl.textContent = total;
  document.body.style.setProperty('background-color', `rgb(${total / limit * 255}, 85, 0`);
}

addButtonEl.addEventListener('click', () => {
  total += 1;
  updateCounterDisplay();
});

subButtonEl.addEventListener('click', () => {
  total -= 1;
  updateCounterDisplay();
});

updateCounterDisplay();