const users = [
    { name: 'João', credit: 600 },
    { name: 'Maria', credit: 900 },
    { name: 'Carlos', credit: 300 },
    { name: 'Vanessa', credit: 300 },
];
// .findIndex procura a posição do item procurado se ele não achar ele retorna -1
const findUser = users.findIndex((user) => user.name === 'Maria');

console.log(findUser);
// 	1

const findUserCred = users.findIndex((user) => user.credit === 300);
console.log(findUserCred);
// 	2