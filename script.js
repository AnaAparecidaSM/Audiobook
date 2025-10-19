const botaoPlayPause = document.getElementById("playpause");
const botaoProximo = document.getElementById("proximo");
const botaoAnterior = document.getElementById("anterior");
const audio = document.getElementById("audio");
const capitulo = document.getElementById("capitulo");
const qtdcapitulos = 10

let tatocando = false;
let capituloatual = 1;
//console.log(audio)

function tocarfaixa() {
    console.log("Clicou!");
    audio.play();
    tatocando = true;
    console.log("Deu play!");

    botaoPlayPause.classList.add("tocando");
}

function pausarfaixa() {
    console.log("Clicou!");
    audio.pause();
    tatocando = false;
    console.log("Deu pause!");

    botaoPlayPause.classList.remove("tocando");
}


function tocaroupausar() {
    if (tatocando === true) {
        pausarfaixa();
}   else{
    tocarfaixa();
    }
}

function capituloanterior() {
    pausarfaixa();

    if (capituloatual < qtdcapitulos) {
        capituloatual = capituloatual + 1;
    }
    else {capituloatual = 1;
    }

    audio.src="./audios/" + capituloatual + ".mp3"
    capitulo.innerText = "Capítulo " + capituloatual;
}

function proximocapitulo() {
    pausarfaixa();

    if (capituloatual === 1) {
        capituloatual = qtdcapitulos
    }
    else {capituloatual = capituloatual - 1;
    }

    audio.src = "./audios/" + capituloatual + ".mp3";
    capitulo.innerText = "Capítulo " + capituloatual;
}


botaoPlayPause.addEventListener("click", tocaroupausar);
botaoProximo.addEventListener("click", proximocapitulo);
botaoAnterior.addEventListener("click", capituloanterior);