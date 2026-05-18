let n1 = 2.0, n2 = 4.0, n3 = 7.5, n4 = 8.0;

let media = (n1 * 2 + n2 * 3 + n3 * 4 + n4 * 1) / 10;
console.log(`Media: ${media.toFixed(1)}`);

if (media >= 7.0) {
  console.log("Aluno aprovado.");
} else if (media < 5.0) {
  console.log("Aluno reprovado.");
} else {
  console.log("Aluno em exame.");
  let notaExame = 6.4;
  console.log(`Nota do exame: ${notaExame.toFixed(1)}`);
  let mediaFinal = (media + notaExame) / 2;
  if (mediaFinal >= 5.0) {
    console.log("Aluno aprovado.");
  } else {
    console.log("Aluno reprovado.");
  }
  console.log(`Media final: ${mediaFinal.toFixed(1)}`);
}