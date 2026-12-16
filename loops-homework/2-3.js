// Кількість цифр
const { number, run } = require('./input');

run(async function main() {
    let n = await number('Введіть натуральне N:', 1);
    let count = 0;
    while (n > 0) {
        count++;
        n = Math.floor(n / 10);
    }
    console.log('Кількість цифр:', count);
});
