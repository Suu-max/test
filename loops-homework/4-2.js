// Числа, кратні 3 і 5, та їхня сума через while
const { number, run } = require('./input');

run(async function main() {
    const n = await number('Введіть натуральне N:', 1);
    let sum = 0n;
    let i = 1;
    while (i <= n) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log(i);
            sum += BigInt(i);
        }
        i++;
    }
    if (sum === 0n) console.log('Таких чисел немає.');
    console.log('Сума:', sum.toString());
});
