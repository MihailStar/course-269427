// 2.1
// `|` - или
// /^abc$|^xyz$/

// 2.1.1
const inputRole = require('fs').readFileSync(0, 'utf8').trim();
const roleRegExp = /^guest$|^editor$|^admin$/;
const access = { role: inputRole, allow: true };
console.log(roleRegExp.test(inputRole) ? access : 'Неизвестная роль');

// 2.2
// `()` - группа
// /^(abc|xyz)$/

// 2.3
// `[]` - класс
// /[abz]/  /[a-z]/
// `[^]` - не в классе
// /[^abz]/  /[^a-z]/

// 2.3.1
const inputText = require('fs').readFileSync(0, 'utf8').trim();
console.log((inputText.match(/[A-Za-zА-Яа-яЁё]/) ?? [])[0] ?? 'Ошибка ввода');

// 2.4
// `\w` и `\W` - `[0-9A-Za-z_]` и `[^0-9A-Za-z_]`, от word
// `\d` и `\D` - `[0-9]` и `[^0-9]`, от digit
// `\s` и `\S` - `[ \f\n\r\t\v]` и `[^ \f\n\r\t\v]`, от space
// `[\w\W]` и `[\d\D]` и `[\s\S]` - все символы
// `\b` и `\B` - граница (позиция между `\w` и `\W`) и не граница слова, от boundary

// 2.4.1
const inputCipher = require('fs').readFileSync(0, 'utf8').trim();
const cipherRegExp = /^\d\d\d\s[A-Za-z]\w$/;
console.log(`${cipherRegExp.test(inputCipher) ? '' : 'No '}Match`);

// 2.4.2
const inputCarNumber = require('fs').readFileSync(0, 'utf8').trim();
/**
 * @param {string} carNumber
 * @returns {string}
 */
function check(carNumber) {
  const regExp = /^[АВЕКМНОРСТУХ]\d\d\d[АВЕКМНОРСТУХ][АВЕКМНОРСТУХ](\d+)$/i;
  const match = carNumber.match(regExp);
  if (!match) {
    return 'Проверьте правильность ввода';
  }
  const [, region] = match;
  if (![2, 3].some((length) => length === region.length)) {
    return 'Некорректный номер региона';
  }
  if (!/^(78|98|178|198)$/.test(region)) {
    return 'Госномер другого региона';
  }
  return 'Корректный госномер';
}
console.log(check(inputCarNumber));
const tests = [
  ['к143вх178', 'Корректный госномер'],
  ['а777аа50', 'Госномер другого региона'],
  ['769ур98', 'Проверьте правильность ввода'],
  ['х555хх198', 'Корректный госномер'],
  ['а123бв78', 'Проверьте правильность ввода'],
  ['к12вх178', 'Проверьте правильность ввода'],
  ['А769УР98', 'Корректный госномер'],
  ['м001оо78', 'Корректный госномер'],
  ['_001оо78', 'Проверьте правильность ввода'],
  ['а001о_78', 'Проверьте правильность ввода'],
  ['вк141вх98', 'Проверьте правильность ввода'],
  ['вк141вх60', 'Проверьте правильность ввода'],
  ['м001оо781', 'Госномер другого региона'],
  ['м001оо7811', 'Некорректный номер региона'],
  ['м001оо1', 'Некорректный номер региона'],
  ['м001о1', 'Проверьте правильность ввода'],
];
if (false) {
  tests.forEach(([carNumber, checkResult]) =>
    console.assert(
      check(carNumber) === checkResult,
      `check(${carNumber}) !== ${checkResult}`,
    ),
  );
}
