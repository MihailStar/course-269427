// 6.1
// `()` - захватывающая группа
// [совпадение, первая_группа, вторая_группа] = 'str'.match(/regExp/);
// [первое_совпадение, второе_совпадение] = 'str'.match(/regExp/g);
// 'abcxyz'.match(/((bc)(xy))/); // -> ['bcxy', 'bcxy', 'bc', 'xy']
// (\d)+ - в группе последняя цифра
// (\d+) - в группе все цифры
// `(?:)` - не захватывающая группа
// `(?<имя>)` - именованная группа
// {шир, выс} = '1920x1080'.match(/(?<шир>\d+)x(?<выс>\d+)/).groups;

// 6.1.1
const inputProductInfo = require('fs').readFileSync(0, 'utf8').trim();
const matchProductInfo = inputProductInfo.match(
  /^\[([A-Za-zА-Яа-яЁё]+)\]\s(\S+)\s:\s(\d+)\sед\.$/,
);
if (!matchProductInfo) {
  console.log('Ошибка ввода');
  process.exit();
}
const [, category, name, amount] = matchProductInfo;
console.log(`${category}\n${name}\n${amount}`);

// 6.1.2
const userRegex = /^\[(?<category>[A-Za-zА-Яа-яЁё]+)\]\s(?<name>\S+)\s:\s(?<quantity>\d+)\sед\.$/;

// 6.1.3
const userRegex = /(.+?) (?:.+?) : (.+?) (.+?)\./;

// 6.2
// `/i` - регистронезависимый поиск, от ignore case
// `/g` - глобальный поиск, от global
// `/s` - для `.`, как одна строка, не взирая на `\n` (`\r\n`), от single line
// 'abc\nxyz'.match(/.+/); // -> ['abc']
// 'abc\nxyz'.match(/.+/s); // -> ['abc\nxyz']
// `/m` - для `^` и `$`, как набор строк, от multi line
// 'a\n1'.match(/^\d/); // -> null
// 'a\n1'.match(/^\d/m); // -> ['1']

// 6.2.1
const userRegex = /(-?\d+)/g;

// 6.2.2
const userRegex = /^(ERROR.+)$/gm;

// 6.3
// new RegExp('\\d+');
// /abc/i.ignoreCase; // -> true
// /abc/g.global; // -> true
// /abc/s.dotAll; // -> true
// /abc/m.multiline; // -> true
// /\d{2}/.exec('1234')[0] === '1234'.match(/\d{2}/)[0]; // -> true
// const regExp = /\d{2}/g, str = '1234';
// regExp.lastIndex; // -> 0
// regExp.exec(str); // -> ['12', index: 0]
// regExp.lastIndex; // -> 2
// regExp.exec(str); // -> ['34', index: 2]
// regExp.lastIndex; // -> 4
// regExp.exec(str); // -> null
// regExp.lastIndex; // -> 0

// 6.3.1
console.log(new RegExp(userInput, userFlags).test(templateSearch));

// 6.3.2
const stroka = readString();
const regExp = /мыла/g;
while ((result = regExp.exec(stroka)) !== null) {
  console.log(result[0]);
}

// 6.3.3
const secret = 'CODE-1, CODE-2, CODE-3';
const reg = /CODE-\d/g;
reg.lastIndex += 1;

// 6.3.4
const inputData = require('fs').readFileSync(0, 'utf8').trim();
const check = /(?<date>\d{4}-\d{2}-\d{2}):(?<item>[а-яё]+):(?<price>\d+)RUB;/gi;
const matchChecks = inputData.matchAll(check);
for (const matchCheck of matchChecks) {
  const { date, item, price } = matchCheck.groups;
  console.log(`${item} куплен ${date} за ${price}`);
}
