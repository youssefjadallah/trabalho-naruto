
function animação() {
  const palco = document.getElementById('carousel-stage');

  const imagens = [
    'img/naruto.png',
    'img/sasuke.png',
    'img/kakashi.png',
    'img/yamato.png',
    'img/sai.png',
    'img/sakura.png'
  ];

  const cartoes = [];
  let i = 0;
  while (i < imagens.length) {
    const cartao = document.createElement('figure');
    cartao.className = 'carousel-card';

    const imagemEl = document.createElement('img');
    imagemEl.src = imagens[i];
    cartao.appendChild(imagemEl);

    let indiceClicado = i;
    cartao.addEventListener('click', function () {
      irPara(indiceClicado);
    });

    palco.appendChild(cartao);
    cartoes.push(cartao);
    i++;
  }


  let indice = 0;
  const maxVisiveis = 1; 

 
  function deslocamentoRelativo(indiceAlvo) {
    const n = imagens.length;
    let d = (indiceAlvo - indice);
    if (d < -n / 2) d = d + n;
    if (d >  n / 2) d = d - n;
    return d;
  }


  function renderizar() {
    for (let k = 0; k < cartoes.length; k++) {
      const desloc = deslocamentoRelativo(k);
      if (Math.abs(desloc) <= maxVisiveis) {
        cartoes[k].dataset.offset = String(desloc); // "-1", "0", "1"
      } else {
        cartoes[k].dataset.offset = 'out';
      }
    }
  }

  function irPara(novoIndice) {
    
    indice = novoIndice;
    renderizar();

  }
 


  renderizar();
}


animação();