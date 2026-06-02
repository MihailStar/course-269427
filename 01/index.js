// 1.1
// `.` - любой символ, кроме `\n`

// 1.2
// `^` - начало строки
// `$` - конец строки
// `\b` - граница слова

// 1.3
// /regExp/.test('str'); // :boolean
// 'str'.match(/regExp/); // :RegExpMatchArray|null, группы учитываются
// 'str'.match(/regExp/g); // :Array<string>|null, группы не учитываются

// 1.3.1
const inputName = readString();
console.log(/admin/.test(inputName) ? 'Доступ закрыт' : { name: inputName });
