const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin });
const lines = rl[Symbol.asyncIterator]();

async function ask(question) {
    process.stdout.write(question + ' ');
    const line = await lines.next();
    if (line.done) process.exit(0);
    return line.value.trim();
}

async function number(question, min = -Infinity, max = Infinity, integer = true) {
    while (true) {
        const text = await ask(question);
        const value = Number(text.replace(',', '.'));
        if (text && Number.isFinite(value) && value >= min && value <= max &&
            (!integer || Number.isSafeInteger(value))) return value;
        console.log('Некоректне число. Спробуйте ще раз.');
    }
}

function run(main) {
    main().finally(() => rl.close());
}

module.exports = { ask, number, run };
