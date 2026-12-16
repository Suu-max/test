// Подвоєння числа
const { number, run } = require('./input');

run(async function main() {
    const n = await number('Введіть ціле N:');
    let x = 1;
    console.log(x);
    while (x <= n) {
        x *= 2;
        console.log(x);
    }
});
