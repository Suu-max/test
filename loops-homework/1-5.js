// Факторіал
const { number, run } = require('./input');

run(async function main() {
    const n = await number('Введіть натуральне N:', 1);
    let factorial = 1n;
    for (let i = 2; i <= n; i++) {
        factorial *= BigInt(i);
    }
    console.log(n + '! = ' + factorial);
});
