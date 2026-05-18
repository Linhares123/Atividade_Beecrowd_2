let salario = 400.0;
let percentual;

if (salario <= 400.0) {
  percentual = 15;
} else if (salario <= 800.0) {
  percentual = 12;
} else if (salario <= 1200.0) {
  percentual = 10;
} else if (salario <= 2000.0) {
  percentual = 7;
} else {
  percentual = 4;
}

let ganho = salario * (percentual / 100);
let novoSalario = salario + ganho;

console.log(`Novo salario: ${novoSalario.toFixed(2)}`);
console.log(`Reajuste ganho: ${ganho.toFixed(2)}`);
console.log(`Em percentual: ${percentual} %`);