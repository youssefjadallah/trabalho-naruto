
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

    console.log(cartao)

    switch (i) {
      case 0:
        corimgprevia = 'laranja'
      break;
      case 1:
        corimgprevia = 'roxo'
      break;
      case 2:
        corimgprevia = 'azul'
      break;
      case 3:
        corimgprevia = 'marrom'
      break;
      case 4:
        corimgprevia = 'preto'
      break;
      case 5:
        corimgprevia = 'rosa'
      break;
    }

    cartao.dataset.glow = corimgprevia
    //add data glow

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
    if (d > n / 2) d = d - n;
    return d;
  }


  function renderizar() {
    for (let k = 0; k < cartoes.length; k++) {
      const desloc = deslocamentoRelativo(k);
      if (Math.abs(desloc) <= maxVisiveis) {
        cartoes[k].dataset.offset = String(desloc);
      } else {
        cartoes[k].dataset.offset = 'out';
      }
    }
  }

  function irPara(novoIndice) {
    indice = novoIndice;
    let conteudo = document.querySelector('.conteudo')
    let cor = document.querySelector('.icons')
    let imag = document.querySelector('.comp')
    switch (indice) {
      case 0:
        cor.dataset.offset = "laranja";
        imag.dataset.offset = "laranja";
        conteudo.dataset.offset = "laranja";
        imag.src = 'img/narutocomp.png';
        break

      case 1:
        cor.dataset.offset = "roxo";
        imag.dataset.offset = "roxo";
        conteudo.dataset.offset = "roxo";
        imag.src = 'img/sasukecomp.png';
        break

      case 2:
        cor.dataset.offset = "azul";
        imag.dataset.offset = "azul";
        conteudo.dataset.offset = "azul";
        imag.src = 'img/kakashicomp.png';
        break

      case 3:
        cor.dataset.offset = "marrom";
        imag.dataset.offset = "marrom";
        conteudo.dataset.offset = "marrom";
        imag.src = 'img/yamatocomp.png';
        break

      case 4:
        cor.dataset.offset = "preto";
        imag.dataset.offset = "preto";
        conteudo.dataset.offset = "preto";
        imag.src = 'img/saicomp.png';
        break

      case 5:
        cor.dataset.offset = "rosa";
        imag.dataset.offset = "rosa";
        conteudo.dataset.offset = "rosa";
        imag.src = 'img/sakuracomp.png';
        break

    }
    renderizar();


  }



  renderizar();
}


animação();