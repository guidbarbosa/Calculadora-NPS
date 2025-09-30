function calcularNPS() {
  const promotor = parseInt(document.getElementById('promotor').value) || 0;
  const neutro = parseInt(document.getElementById('neutro').value) || 0;
  const detrator = parseInt(document.getElementById('detrator').value) || 0;

  const total = promotor + neutro + detrator;
  const resultadoEl = document.getElementById('resultado');

  if (total === 0) {
    resultadoEl.innerHTML = 'Insira valores válidos.';
    return;
  }

  const pt = promotor / total;
  const dt = detrator / total;
  const nps = ((pt - dt) * 100).toFixed(2);
  const npsValor = parseFloat(nps);

  let classificacao = '';

  if (npsValor >= 1 && npsValor <= 70) {
    classificacao = 'Detrator';
  } else if (npsValor >= 70 && npsValor <= 80) {
    classificacao = 'Neutro';
  } else if (npsValor > 80) {
    classificacao = 'Promotor';
  } 

  resultadoEl.innerHTML = `NPS: ${nps}%<span>${classificacao}</span>`;
}
