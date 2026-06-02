// 8.1
// 'str'.replace('subStr', 'newSubStr'); // :string
// 'str'.replace(/regExp/, 'newSubStr'); // :string
// 'str'.replace('subStr', (совпадение, первая_группа, вторая_группа) => 'newSubStr'); // :string
// 'str'.replace(/regExp/, (совпадение, первая_группа, вторая_группа) => 'newSubStr'); // :string
// `$n` ($1) и `$<имя>` `$&` `$`` `$'` `$$` - символы замены

// 8.1.1
const [template, name, id] = require('fs').readFileSync(0, 'utf8').trim().split('\n');
console.log(template.replace(/{{name}}/g, name).replace(/{{id}}/g, id));

// 8.1.2
const inputText = require('fs').readFileSync(0, 'utf8').trim();
console.log(
  inputText
    .toLowerCase()
    .replace(/["«]( *)(.+?) *["»]/g, (_match, spaces, chars, offset) =>
      chars[0] === inputText[offset + '«'.length + spaces.length]
        ? `«${chars}»`
        : `«${chars[0].toUpperCase()}${chars.slice(1)}»`,
    )
    .replace(/(?<=^ *|\. *)(.)/g, (_match, char) => `${char.toUpperCase()}`)
    .replace(/ *([.:,;-])(?!\1) *(?!»|$)/g, (_match, char) => char === '-' ? ` — ` : `${char} `)
    .replace(/ {2,}/g, ' '),
);

// 8.1.3
const inputChecks = require('fs').readFileSync(0, 'utf8').trim();
const checkRegExp = /bill_(?<bill>\d+): ?total: ?(?<total>\d+), ?(?:cash: ?(?<cash>\d+), ?change: ?(?<change>\d+)|card: ?(?<card>\d+));?/g;
const parsedChecks = [...inputChecks.matchAll(checkRegExp)].map(({ groups }) => groups);
parsedChecks.forEach(({ bill, total, card, cash, change }) => console.log(`чек_${bill}: всего: ${total},`, card ? `картой: ${card};` : `наличными: ${cash}, сдача: ${change};`));
console.log();
console.log(`итого: ${parsedChecks.reduce((sum, { total }) => sum + +total, 0)}`);

// 8.2
// `/u` - для работы с юникодом, от unicode
// `\p{}` - Unicode Property Escapes
// `\p{L}` - Letter
// `\p{Lu}` - Letter Uppercase
// `\p{Ll}` - Letter Lowercase
// `\p{N}` - Number
// `\p{P}` - Punctuation
// `\p{S}`- Symbol
// `\p{Sc}`- Symbol Currency
// `\p{Emoji}`
// `\p{White_Space}`
// `\p{Script=Cyrillic}`
// 'Bb0Бб'.match(/\p{L}/gu); // -> ['B', 'b', 'Б', 'б']
// 'str'.normalize();
// `/v` - для работы с юникодом, следующий виток развития

// 8.2.1
const [rawData, template] = require('fs').readFileSync(0, 'utf8').trim().split('\n');
const data = JSON.parse(rawData);
console.log(
  template
    .replace(/\{\{(\p{L}+?)\}\}/gu, (match, key) => data[key] ?? match)
    .normalize()
    .replace(/[^ \p{L}\p{N}\p{Sc}\p{Emoji}:,|★{}%≈]+/gu, '')
    .replace(/\p{White_Space}{2,}/gu, ' '),
);

// 8.3
// `/y` - поиск строго с lastIndex, от sticky
