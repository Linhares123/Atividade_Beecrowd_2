let A = 7.0, B = 5.0, C = 7.0;
let lados = [A, B, C].sort((a, b) => b - a);
A = lados[0];
B = lados[1];
C = lados[2];

if (A >= B + C) {
  console.log("NAO FORMA TRIANGULO");
} else {
  let a2 = A * A,
    b2 = B * B,
    c2 = C * C;

  if (a2 === b2 + c2) {
    console.log("TRIANGULO RETANGULO");
  } else if (a2 > b2 + c2) {
    console.log("TRIANGULO OBTUSANGULO");
  } else {
    console.log("TRIANGULO ACUTANGULO");
  }

  if (A === B && B === C) {
    console.log("TRIANGULO EQUILATERO");
  } else if (A === B || B === C || A === C) {
    console.log("TRIANGULO ISOSCELES");
  } else {
    console.log("TRIANGULO ESCALENO");
  }
}