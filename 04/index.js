// 4.1
// `?` - `{0,1}` 0 или 1 (жадный)
// /(abz)?/  /[abz]?/  /[a-z]?/  /\d\s?\d/

// 4.1.1
const inputIndication = require('fs').readFileSync(0, 'utf8').trim();
const matchIndication = inputIndication.match(/^(SIG|GNU|POP).?\.(\d\d\d)$/);
console.log(matchIndication ? matchIndication[2] : 'Датчик сломан');

// 4.2
// `+` - `{1,}` 1 или более (жадный)

// 4.2.1
/** @type {string[]} */
const inputComments = JSON.parse(require('fs').readFileSync(0, 'utf8').trim());
const numberOfTrashComments = inputComments.reduce(
  (sum, inputComment) => sum + +/^[^0-9A-Za-zА-Яа-яЁё]+$/.test(inputComment),
  0,
);
console.log(
  numberOfTrashComments
    ? `Мусорных комментариев обнаружено: ${numberOfTrashComments}`
    : `Нет мусорных комментариев`,
);

// 4.3
// `*` - `{0,}` 0 или более (жадный)

// 4.4
// `{}` - число или диапазон (жадный)
// /\d{3}/  /\d{3,9}/  /\d{3,}/

// 4.4.1
const inputPinCode = require('fs').readFileSync(0, 'utf8').trim();
console.log(/^(\d{4}|\d{6})$/.test(inputPinCode) ? 'Здравствуйте!' : 'Повторите ввод');

// 4.4.2
const inputSerialNumber = require('fs').readFileSync(0, 'utf8').trim();
const matchSerialNumber = inputSerialNumber.match(/^[A-Z]*-[0-9]{4}$/);
console.log(matchSerialNumber ? matchSerialNumber[0] : 'Error');

// 4.5
// `??` и `+?` и `*?` и `{}?` - ленивые (не жадные)

// 4.4.1
const inputString = require('fs').readFileSync(0, 'utf8').trim();
[...inputString.matchAll(/'(.+?)'/g)].forEach(([, quote]) => console.log(quote));
