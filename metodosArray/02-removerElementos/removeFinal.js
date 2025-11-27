//metodo de remover elementos no final do array
//NÃO recebe nenhum parâmetro, ele sempre remove o ultimo elemento. 
//compras.pop();

//indice            0       1      2    O array sempre começa com indice 0
const compras = ["banana","uva","melão"];

// A propriedade .length é para mostrar o tamanho do Array quantos indeces ele possui
console.log(compras.length); // saida do terminal (3)

compras.pop();

console.log(compras.length); // saida do terminal (2)

console.log(compras); // mostra o array completo