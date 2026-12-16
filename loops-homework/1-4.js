// Парні числа від A до B
const { number, run } = require('./input');

run(async function main() {
    const a = await number('Введіть ціле A:');
    const b = await number('Введіть ціле B:');
    let found = false;
    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) {
        if (i % 2 === 0) {
            console.log(i);
            found = true;
        }
    }
    if (!found) console.log('Парних чисел немає.');
});
