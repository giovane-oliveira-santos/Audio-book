const botaoPlayPause = document.getElementById("play-pause");
const botaoProximoCapitulo = document.getElementById("proximo");
const botaoCapituloAnterior = document.getElementById("anterior");
const audio = document.getElementById("audio-capitulo");
const textoCapitulo = document.getElementById("capitulo");
const qtdCapitulos = 10;

let taTocando = false;
let capituloAtual = 1;

//console.log(audio);
//audio.play();

function tocarfaixa() {
  console.log("Clicou");
  audio.play();
  taTocando = true;
  console.log("Deu play");

  botaoPlayPause.classList.add("tocando");
}

function pausarfaixa() {
  console.log("Clicou");
  audio.pause();
  taTocando = false;
  console.log("Deu pause !");

  botaoPlayPause.classList.remove("tocando");
}

function tocarOuPausar() {
  if (taTocando === true) {
    pausarfaixa();
  } else {
    tocarfaixa();
  }
}

function proximoCapitulo() {
  pausarfaixa();

  if (capituloAtual < qtdCapitulos) {
    capituloAtual = capituloAtual + 1;
  } else {
    capituloAtual = 1;
  }

  audio.src = "./audios/" + capituloAtual + ".mp3";
  textoCapitulo.innerHTML = "Capitulo " + capituloAtual;
}

function capituloAnterior() {
  pausarfaixa();

  if (capituloAtual === 1) {
    capituloAtual = qtdCapitulos;
  } else {
    capituloAtual = capituloAtual - 1;
  }

  audio.src = "./audios/" + capituloAtual + ".mp3";
  textoCapitulo.innerHTML = "Capitulo " + capituloAtual;
}

botaoPlayPause.addEventListener("click", tocarOuPausar);
botaoProximoCapitulo.addEventListener("click", proximoCapitulo);
botaoCapituloAnterior.addEventListener("click", capituloAnterior);
