// Вгадування числа
const { number, run } = require('./input');

run(async function main() {
    const secret = Math.floor(Math.random() * 100) + 1;
    let guess;
    while (guess !== secret) {
        guess = await number('Вгадайте число від 1 до 100:', 1, 100);
        if (guess < secret) console.log('Загадане число більше.');
        if (guess > secret) console.log('Загадане число менше.');
    }
    console.log('Ви вгадали!');
});
