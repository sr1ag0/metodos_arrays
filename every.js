//.every verifica se TODAS as posiões do array passa por uma validação se apenas 1 não passar ele retorna FALSE

const array1 = [1, 20, 30, 40, 50, 20, 13]

const check = array1.every(value => value < 200)

console.log(check); // TRUE
