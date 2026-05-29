//.some verifica se APENAS UMA  das posiões do array passa por uma validação

const array1 = [1, 20, 30, 40, 51, 20, 13]

const check = array1.some(value => value > 50)

console.log(check); // TRUE