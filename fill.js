/*
    fill(1, 2, 3) 
    1) O que vai ser colocado no array
    2) A posição inicial 
    3) Posição final
*/

let array1 = [1, 2, 3, 4, 5, 6, 7]

// Preenche com abacate da posição 2 do array até a posição 4 [ 1, 2, 'abacate', 'abacate', 5, 6, 7 ]
console.log(array1.fill('abacate', 2, 4));


// Preenche com abacate a partir da posição 1 
console.log(array1.fill('abacate', 1));
// [1,'abacate', 'abacate', 'abacate','abacate', 'abacate','abacate']

// Preenche com abacate em todas as posições
console.log(array1.fill('abacate'));
//['abacate','abacate','abacate','abacate','abacate','abacate','abacate']