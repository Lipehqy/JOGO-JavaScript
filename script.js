// Seleção de elementos
const mario = document.querySelector(".mario");
const cereja = document.querySelector(".cereja");
const cano = document.querySelector(".cano");
const telaFim = document.querySelector(".fim");
const botaoReiniciar = document.querySelector(".reiniciar");

let pulando = false;
let loopDoJogo;

// Função pular
function pular() {
    if (pulando) return;

    pulando = true;
    mario.classList.add("pular");
    cereja.classList.add("pular");

    setTimeout(() => {
        mario.classList.remove("pular");
        cereja.classList.remove("pular");
        pulando = false;
    }, 700);
}

// Eventos de pulo
document.addEventListener("click", pular);
document.addEventListener("keydown", (event) => {
    if (event.code === "Space" || event.code === "ArrowUp") {
        pular();
    }
});

// Loop principal do jogo
function iniciarLoop() {
    loopDoJogo = setInterval(() => {
        const posicaoCano = cano.offsetLeft;
        const posicaoMario = +window.getComputedStyle(mario).bottom.replace("px", "");

        if (posicaoCano <= 100 && posicaoCano > 0 && posicaoMario < 60) {
            // Colisão
            cano.style.animation = "none";
            cano.style.left = posicaoCano + "px";

            mario.style.animation = "none";
            mario.style.bottom = posicaoMario + "px";

            cereja.style.animation = "none";

            mario.src = "./img/GhostV.gif";
            mario.style.width = "70px";

            telaFim.style.visibility = "visible";

            clearInterval(loopDoJogo);
        }
    }, 10);
}

// Inicia o jogo
iniciarLoop();

// Reiniciar jogo
function reiniciarJogo() {
    telaFim.style.visibility = 'hidden';

    // Restaura cano
    cano.style.animation = "mexerCano 2.5s infinite linear";
    cano.style.left = "";

    // Restaura Pac-Man
    mario.src = './img/pac-man.gif'; // imagem correta
    mario.style.width = "90px";   // ajuste se necessário
    mario.style.bottom = "0px";
    mario.style.animation = "";

    // Restaura cereja
    cereja.style.bottom = "0px";
    cereja.style.animation = "";

    // Reinicia loop
    iniciarLoop();
}

botaoReiniciar.addEventListener("click", reiniciarJogo);