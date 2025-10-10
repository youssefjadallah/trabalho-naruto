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
  const descricoes = [
    `<strong>Naruto Uzumaki</strong>, o ninja da Vila da Folha, nasceu marcado pela solidão.<br><br>
Dentro dele, a <strong>Raposa de Nove Caudas</strong> — um poder temido, uma cicatriz do destino.<br><br>
Mas ele transformou dor em força, teimosia em propósito e isolamento em esperança.<br><br>
Sonha em se tornar <strong>Hokage</strong>, não pelo poder, mas para que todos reconheçam sua existência.<br><br>
Naruto é a prova de que quem nunca desiste pode mudar o próprio destino.`,

    `<strong>Sasuke Uchiha</strong>, o último sobrevivente do clã Uchiha.<br><br>
Viveu entre a luz e a sombra, entre o amor e a vingança.<br><br>
Carrega o peso do passado, buscando força para <strong>vingar seu clã destruído</strong>.<br><br>
Em seu caminho, o ódio e a dor o tornaram frio — mas não apagaram a chama do vínculo com seus companheiros.<br><br>
No fundo, Sasuke ainda busca <strong>redenção</strong> e um lugar onde possa pertencer.`,

    `<strong>Kakashi Hatake</strong>, o ninja que copia.<br><br>
Conhecido por sua calma e inteligência, carrega em um olho o <strong>poder do Sharingan</strong> e no outro o peso de muitas perdas.<br><br>
Foi aluno, companheiro e mestre — e cada papel deixou cicatrizes.<br><br>
Esconde emoções atrás da máscara, mas protege seus alunos com tudo o que tem.<br><br>
Seu verdadeiro poder não vem das técnicas, e sim da <strong>lealdade e da experiência</strong>.`,

    `<strong>Yamato</strong>, o ninja silencioso moldado pelos experimentos de Orochimaru.<br><br>
Herdou o poder do <strong>Primeiro Hokage</strong> — capaz de controlar a própria natureza com o Mokuton.<br><br>
Sereno e disciplinado, lidera com firmeza, mas traz dentro de si a dor de um passado imposto.<br><br>
Sua força é a tranquilidade, e seu maior dom é manter o equilíbrio entre o caos e a razão.<br><br>
No silêncio, Yamato é o elo que mantém o time unido.`,

    `<strong>Sai</strong>, o ninja sem emoções, criado nas fileiras frias da ANBU Raiz.<br><br>
Viu o mundo apenas em missões e relatórios, até conhecer o verdadeiro significado de <strong>amizade</strong>.<br><br>
A arte é sua linguagem, o pincel é sua voz.<br><br>
Cada desenho que ganha vida reflete o que há dentro dele — sentimentos que ele aprendeu a compreender aos poucos.<br><br>
Por trás do sorriso ensaiado, vive alguém que finalmente começou a sentir.`,

    `<strong>Sakura Haruno</strong>, a kunoichi de coração determinado e mente afiada.<br><br>
De uma garota insegura, tornou-se uma das mais poderosas <strong>ninjas médicas</strong> da história.<br><br>
Aprendeu com Tsunade que força e sensibilidade podem coexistir.<br><br>
Sua coragem nasce do amor e da vontade de proteger quem ama.<br><br>
Sakura é a prova de que o verdadeiro poder vem do coração — e de nunca desistir.`
  ];
  const cores = ['laranja', 'roxo', 'azul', 'marrom', 'preto', 'rosa'];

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
    const descricao = document.querySelector('.descrição');
    const texto = descricao.querySelector('.texto');

    const corAtual = cores[indice];
    cor.dataset.offset = corAtual;
    imag.dataset.offset = corAtual;
    conteudo.dataset.offset = corAtual;
    descricao.dataset.glow = corAtual;

    imag.src = `img/${corAtual}comp.png`;

    // Transição suave de texto
    texto.style.opacity = '0';
    setTimeout(() => {
      texto.innerHTML = descricoes[indice];
      texto.style.opacity = '1';
    }, 100);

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
