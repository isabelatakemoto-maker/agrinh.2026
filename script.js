const umidade = document.getElementById('umidade');
const umidadeValor = document.getElementById('umidadeValor');

umidade.addEventListener('input', () => {
  umidadeValor.textContent = umidade.value + '%';
});

function analisarSolo(){

  const umidadeSolo = Number(document.getElementById('umidade').value);
  const nutrientes = document.getElementById('nutrientes').value;
  const ph = Number(document.getElementById('ph').value);

  const resultado = document.getElementById('resultado');

  let mensagem = '';

  if(ph === 0 || isNaN(ph)){
    resultado.innerHTML = '⚠️ Informe corretamente o pH do solo.';
    return;
  }

  if(
    umidadeSolo >= 40 &&
    umidadeSolo <= 70 &&
    nutrientes === 'alto' &&
    ph >= 6 &&
    ph <= 7
  ){

    mensagem = `
      ✅ Solo saudável e sustentável!<br><br>

      O terreno apresenta boas condições para cultivo,
      equilíbrio ambiental e produtividade agrícola.
    `;

  }

  else if(
    umidadeSolo < 40 ||
    nutrientes === 'medio'
  ){

    mensagem = `
      ⚠️ O solo necessita de atenção.<br><br>

      Recomenda-se melhorar a irrigação e o enriquecimento nutricional
      utilizando práticas sustentáveis.
    `;

  }

  else{

    mensagem = `
      ❌ Solo em estado crítico.<br><br>

      O terreno apresenta desequilíbrios ambientais.
      É necessário monitoramento, recuperação do solo e uso consciente dos recursos naturais.
    `;

  }

  resultado.innerHTML = mensagem;
}