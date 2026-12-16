// Таблиця множення
const { number, run } = require('./input');

run(async function main() {
    const x = await number('Введіть число:', -Infinity, Infinity, false);
    for (let i = 1; i <= 10; i++) {
        console.log(x + ' × ' + i + ' = ' + x * i);
    }
});
