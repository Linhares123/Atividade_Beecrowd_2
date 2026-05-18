let horaInicial = 16, horaFinal = 2;
let duracao;

if (horaFinal > horaInicial) {
  duracao = horaFinal - horaInicial;
} else {
  duracao = 24 - horaInicial + horaFinal;
}

console.log(`O JOGO DUROU ${duracao} HORA(S)`);