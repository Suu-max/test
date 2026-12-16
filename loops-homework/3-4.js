// Перевірка пароля
const { ask, run } = require('./input');

run(async function main() {
    const password = 'school123';
    let answer;
    do {
        answer = await ask('Введіть пароль:');
    } while (answer !== password);
    console.log('Доступ дозволено');
});
