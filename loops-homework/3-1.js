// Додатне число
const { number, run } = require('./input');

run(async function main() {
    let x;
    do {
        x = await number('Введіть додатне число:', -Infinity, Infinity, false);
    } while (x <= 0);
    console.log('Введено:', x);
});
