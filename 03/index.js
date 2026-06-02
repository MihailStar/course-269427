// 3.1
// `.` - в группе и не группе - любой символ, кроме `\n`, в классе - точка символ
// `\` - экранирование

// 3.1.1
const inputDbName = require('fs').readFileSync(0, 'utf8').trim();
const dbNameRegExp = /^db[^\dA-Za-zА-Яа-яЁё\s]\d\d\d\.sql$/;
console.log(dbNameRegExp.test(inputDbName) ? 'Match' : 'No Match');
