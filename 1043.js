let A = 6.0, B = 4.0, C = 2.0;
const isTriangulo = A < B + C && B < A + C && C < A + B;

if (isTriangulo) {
  const perimetro = A + B + C;
  console.log(`Perimetro = ${perimetro.toFixed(1)}`);
} else {
  const area = ((A + B) * C) / 2;
  console.log(`Area = ${area.toFixed(1)}`);
}