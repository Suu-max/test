// Зворотний відлік
const { number, run } = require('./input');

run(async function main() {
    let n = await number('Введіть натуральне N:', 1);
    while (n >= 1) {
        console.log(n);
        n--;
    }
});
