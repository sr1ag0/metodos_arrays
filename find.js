const users = [
    { name: 'João', credit: 600 },
    { name: 'Maria', credit: 900 },
    { name: 'Carlos', credit: 300 },
    { name: 'Vanessa', credit: 300 },
];

const findUser = users.find((user) => user.name === 'Maria');

console.log(findUser);
// 	{name: 'Maria', credit: 900}

const findUserCred = users.find((user) => user.credit === 300);
console.log(findUserCred);
// 	{name: 'Carlos', credit: 300}