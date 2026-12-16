// Сума цифр
const { number, run } = require('./input');

run(async function main() {
    let n = await number('Введіть натуральне N:', 1);
    let sum = 0;
    while (n > 0) {
        sum += n % 10;
        n = Math.floor(n / 10);
    }
    console.log('Сума цифр:', sum);
});
