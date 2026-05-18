let v1 = 7, v2 = 21, v3 = -14;
let sorted = [v1, v2, v3].sort((a, b) => a - b);

sorted.forEach((v) => console.log(v));
console.log(`\n${v1}\n${v2}\n${v3}\n`);