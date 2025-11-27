//metodo de remover elementos no início do array
//NÃO recebe nenhum parâmetro, ele sempre remove o primeiro elemento. 
//compras.shift();

//indice             0      1      2    O array sempre começa com indice 0
const compras = ["banana","uva","melão"];

// A propriedade .length é para mostrar o tamanho do Array quantos indeces ele possui
console.log(compras.length); // saida do terminal (3)

compras.shift();

console.log(compras.length); // saida do terminal (2)

console.log(compras); // mostra o array completo