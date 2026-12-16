// Числа, кратні 3 і 5, та їхня сума через for
const { number, run } = require('./input');

run(async function main() {
    const n = await number('Введіть натуральне N:', 1);
    let sum = 0n;
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log(i);
            sum += BigInt(i);
        }
    }
    if (sum === 0n) console.log('Таких чисел немає.');
    console.log('Сума:', sum.toString());
});
