// ---- КЛИКЕР ----
let score = 0;
let time = 30;

const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const clickBtn = document.getElementById('clickBtn');
const resetBtn = document.getElementById('resetBtn');

let interval = setInterval(() => {
    time--;
    timerEl.textContent = time;

    if (time <= 0) {
        clearInterval(interval);
        alert('Игра окончена! Ваш счёт: ' + score);
    }
}, 1000);

clickBtn.addEventListener('click', () => {
    score++;
    scoreEl.textContent = score;
    clickBtn.style.backgroundColor =
        '#' + Math.floor(Math.random()*16777215).toString(16);
});

resetBtn.addEventListener('click', () => {
    score = 0;
    scoreEl.textContent = score;
});

// ---- ГЕНЕРАТОР ПРИКЛЮЧЕНИЙ ----
const heroes = ['рыцарь','маг','вор','лучник'];
const places = ['тёмном лесу','старом замке','подводном царстве','пустыне'];
const villains = ['драконом','колдуном','гоблином','призраком'];

document.getElementById('genBtn').addEventListener('click', () => {
    let h = heroes[Math.floor(Math.random()*heroes.length)];
    let p = places[Math.floor(Math.random()*places.length)];
    let v = villains[Math.floor(Math.random()*villains.length)];

    document.getElementById('story').textContent =
    `Ваш персонаж — ${h} находится в ${p} и сражается с ${v}.`;
});

// ---- УГАДАЙ ЧИСЛО ----
let secret = Math.floor(Math.random()*100) + 1;

document.getElementById('guessBtn').addEventListener('click', () => {
    let val = parseInt(document.getElementById('numInput').value);
    let hint = document.getElementById('hint');

    if (!val) {
        hint.textContent = 'Введите число!';
        return;
    }

    if (val === secret) {
        hint.textContent = 'Верно! Вы угадали!';
    } else if (val < secret) {
        hint.textContent = 'Больше';
    } else {
        hint.textContent = 'Меньше';
    }
});
