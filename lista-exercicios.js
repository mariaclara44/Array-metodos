// 1️⃣forEach — Exibição simples
const nomes = ["Ana", "Carlos", "Bruna", "Diego"];


nomes.forEach(function(nomes) {
    console.log("Nome:" + nomes);
    
});

// 2️⃣forEach — Cálculo com efeito colateral
const numeros = [2, 4, 6, 8];

numeros.forEach(function(numeros) {
    console.log("Dobro dos numeros:" + numeros * 2);
    
});

//3️⃣map — Transformação de dados

const num = [1, 2, 3, 4, 5];
const num2 = num.map(numeros => numeros * numeros);
console.log(`Quadrado dos números ${num2}`);


// 4️⃣map — Preparando dados para React

const alunos = ["João", "Maria", "Pedro"];

const alunosNovos = alunos.map(alunosNovos => ({nome: alunosNovos, ativo: true }));

console.log(alunosNovos);


//5️⃣filter — Filtrando números

const number = [10, 15, 20, 25, 30];

const number1 = number.filter(num => num > 20);

console.log(`Numeros maiores que 20: ${number1}`);


// 6️⃣filter — Caso real de React

const tarefas = [
{ id: 1, titulo: "Estudar JS", concluida: true },
{ id: 2, titulo: "Praticar React", concluida: false },
{ id: 3, titulo: "Fazer exercícios", concluida: true }
];

const concluido = tarefas.filter(tarefas => tarefas.concluida === true);

console.log(concluido);


// 7️⃣reduce — Soma simples
const valores = [10, 20, 30, 40];

const soma = valores.reduce((total, valor)=> total + valor, 0);
console.log(soma);

//8️⃣reduce — Contador
const frutas = ["maçã", "banana", "maçã", "laranja", "banana"];

const repeticao = frutas.reduce((vezes, fruta)=>{
    vezes[fruta] = (vezes[fruta] || 0)+ 1
return vezes
}, {});

console.log(repeticao);

//9️⃣Desafio — filter + map

const produtos = [
{ nome: "Notebook", preco: 3500 },
{ nome: "Mouse", preco: 80 },
{ nome: "Teclado", preco: 150 }
];

const produtoMaisDeCem = produtos.filter(produto => produto.preco > 100).map(produto => produto.nome);
console.log(produtoMaisDeCem);


// 🔟 Desafio React Mentality — Qual usar?
/*Explique qual método de array você usaria em cada situação e por quê:
a) Renderizar uma lista na tela:
    Eu usaria o método map, visto que a função iria selecionar os itens do array e depois transformaria em outro array, o que facilitaria a sua renderização.

b) Somar o total de um carrinho: 
    Para somar o total de um carrinho, eu usaria o método reduce, pois sua função é acumular um valor, dessa maneira, ele realizaria a soma dos números do array.

c) Exibir apenas itens ativos:
    Eu usaria o método filter, para exibir somente os itens ativos, pois ele percorre todo o array, filtrando os elementos, retornando somente a informação que buscou e confirmou.

d) Apenas executar um console.log para cada item:
Usaria o método forEach, visto que, ele executa a função determinada para cada item do array.
*/