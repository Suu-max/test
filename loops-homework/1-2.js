// Сума від 1 до N
const { number, run } = require('./input');

run(async function main() {
    const n = await number('Введіть натуральне N:', 1);
    let sum = 0n;
    for (let i = 1; i <= n; i++) {
        sum += BigInt(i);
    }
    console.log('Сума:', sum.toString());
});
