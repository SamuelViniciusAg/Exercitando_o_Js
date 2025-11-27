//metodo de adicionar elementos no início do array
//compras.unshift()

//indice             0      1      2    o array sempre começa com indice 0
const compras = ["banana","uva","melão"];

// A propriedade .length é para mostrar o tamanho do Array quantos indeces ele possui
console.log(compras.length); // saida do terminal (3)

compras.unshift("laranja"); //add no inicio do array

console.log(compras.length) // saida do terminal (4)

console.log(compras); // mostra o array completo