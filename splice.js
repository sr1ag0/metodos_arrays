/* 1) Posição do array da qual vamos começar a tirar as informações 
     2) Quantos elementos eu quero retirar a partir da posição inicial 
     3) Item que você quer adicionar
*/

const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'];

months.splice(1, 0, 'Feb');
// [ 'Jan', 'Feb', 'Fev', 'Mar', 'Abr', 'Mai' ];


months.splice(1, 4, 'May');
// [ 'Jan', 'May' ]
