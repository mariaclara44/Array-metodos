// map 

const precosEmReais = [10, 20, 30];

const precosEmDolares = precosEmReais.map(preco => preco * 5);

console.log(precosEmDolares);



// map - Rublos
const precosReais = [10, 20, 30];
const precosEmRublos = precosReais.map(preco => preco * 14.85);
console.log(precosEmRublos);


// map - Celcius

const temperaturaCelcius = [10, 20, 30];
const temperaturaFahrenheit = temperaturaCelcius.map(temperatura => (temperatura * 9 / 5)+ 32);

console.log(temperaturaFahrenheit);

// filter 

const numeros = [ 1, 2, 3, 4, 5, 6];

const pares = numeros.filter(num => num % 2 === 0);

console.log(pares);


// State 

const itens = [
    {
        nome: 'Sapato',
        preco: 150.00,
        quantidade: 10,
    },

    {
        nome: 'Jaqueta de couro',
        preco: 399.00,
        quantidade: 2,
    },

    {
        nome: 'Blusa',
        preco: 45.00,
        quantidade: 1,
    },

    {
        nome: 'Bota de cano alto',
        preco: 299.00,
        quantidade: 25,
    }
]
const totalCarrinho = itens.reduce((total, item) => {
    return total + (item.preco * item.quantidade);
}, 0);