let h1 = 7, m1 = 8, h2 = 9, m2 = 10;
let horaInicialEmMinutos = h1 * 60 + m1;
let horaFinalEmMinutos = h2 * 60 + m2;
let duracao = horaFinalEmMinutos >= horaInicialEmMinutos ? horaFinalEmMinutos - horaInicialEmMinutos : 24 * 60 - horaInicialEmMinutos + horaFinalEmMinutos;
let horas = Math.floor(duracao / 60);
let minutos = duracao % 60;

if (minutos === 0) {
  console.log(`O JOGO DUROU ${horas} HORA(S)`);
} else {
  console.log(`O JOGO DUROU ${horas} HORA(S) E ${minutos} MINUTO(S)`);
}