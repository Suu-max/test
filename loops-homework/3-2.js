// Калькулятор
const { ask, number, run } = require('./input');

run(async function main() {
    let again;
    do {
        const a = await number('Перше число:', -Infinity, Infinity, false);
        const op = await ask('Операція (+, -, *, /):');
        const b = await number('Друге число:', -Infinity, Infinity, false);
        switch (op) {
            case '+': console.log(a + b); break;
            case '-': console.log(a - b); break;
            case '*': console.log(a * b); break;
            case '/': console.log(b === 0 ? 'На нуль ділити не можна.' : a / b); break;
            default: console.log('Невідома операція.');
        }
        again = await number('1 — продовжити, 0 — вихід:', 0, 1);
    } while (again === 1);
});
