// Меню програми
const { number, run } = require('./input');

run(async function main() {
    let choice;
    do {
        console.log('1 — Привітання\n2 — Про програму\n3 — Вихід');
        choice = await number('Ваш вибір:', 1, 3);
        if (choice === 1) console.log('Вітаю!');
        if (choice === 2) console.log('Навчальне меню на JavaScript. Версія 1.0.');
    } while (choice !== 3);
});
