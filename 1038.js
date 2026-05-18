let codigo = 3, quantidade = 2;
let precos = [4.0, 4.5, 5.0, 2.0, 1.5];
let total = precos[codigo - 1] * quantidade;

console.log(`Total: R$ ${total.toFixed(2)}`);