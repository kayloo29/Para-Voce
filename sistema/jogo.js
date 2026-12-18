const CODIGO_SECRETO = "1229";

let pontos = 0;
const metaPontos = 5;
let tentativasNegar = 0;
let turnoEscolhido = "";
let nivelZoom = 1.0;

const mensagensNegacao = [
    "Ei, essa opção não vale! 😂",
    "Tem certeza? Tenta clicar no outro botão aí... 👀",
    "Opa, o botão escorregou! Não pode recusar não ❤️",
    "Insistente você hein? Bora call hoje pela tarde ou à noite vai! 🎮",
    "Tá quase desistindo né? Clica em Combinado logo! 😂",
    "Esse botão não deixa você recusar não! ❤️",
    "Mais algumas tentativas e ele desiste de fugir hein... 👀",
    "Não adianta insistir, a gente vai jogar sim! 🎮❤️",
    "Últimas chances antes do botão mudar de lado! 😂"
];

function verificarAcesso() {
    const input = document.getElementById("codigo-acesso").value.trim().toLowerCase();
    const erro = document.getElementById("erro-acesso");

    if (input === CODIGO_SECRETO.toLowerCase()) {
        document.getElementById("lock-screen").style.display = "none";
        document.getElementById("intro-screen").style.display = "block";
        definirSaudacao();
    } else {
        erro.innerText = "Código incorreto! Apenas a pessoa certa tem a senha 🔒";
    }
}

function alterarZoom(delta) {
    const maxZoom = window.innerWidth <= 540 ? 1.08 : 1.35;
    const minZoom = 0.70;

    nivelZoom = Math.round((nivelZoom + delta) * 100) / 100;

    if (nivelZoom > maxZoom) nivelZoom = maxZoom;
    if (nivelZoom < minZoom) nivelZoom = minZoom;

    const wrapper = document.getElementById("zoom-wrapper");
    if (wrapper) {
        wrapper.style.transform = `scale(${nivelZoom})`;
    }
}

function definirSaudacao() {
    const hora = new Date().getHours();
    let saudacao = "";

    if (hora >= 5 && hora < 12) {
        saudacao = "Bomm diaaa! ☀️";
    } else if (hora >= 12 && hora < 18) {
        saudacao = "Boaa tardeee! 🌤️";
    } else {
        saudacao = "Boaa noiteee! 🌙";
    }

    document.getElementById("greeting").innerText = saudacao;
}

function iniciarJogo() {
    document.getElementById("intro-screen").style.display = "none";
    document.getElementById("game-screen").style.display = "block";
    document.getElementById("game-area").style.display = "block";
    gerarCoracao();
}

function gerarCoracao() {
    const areaJogo = document.getElementById("game-area");
    areaJogo.innerHTML = "";

    const coracao = document.createElement("div");
    coracao.innerText = "❤️";
    coracao.classList.add("target-heart");

    const margem = 60;
    const maxX = Math.max(10, areaJogo.clientWidth - margem);
    const maxY = Math.max(10, areaJogo.clientHeight - margem);
    const posX = Math.floor(Math.random() * maxX);
    const posY = Math.floor(Math.random() * maxY);

    coracao.style.left = posX + "px";
    coracao.style.top = posY + "px";

    coracao.onclick = function() {
        pontos++;
        document.getElementById("score").innerText = pontos;

        if (pontos >= metaPontos) {
            finalizarJogo();
        } else {
            gerarCoracao();
        }
    };

    areaJogo.appendChild(coracao);
}

function finalizarJogo() {
    document.getElementById("game-screen").style.display = "none";
    document.getElementById("final-message").style.display = "block";
}

function fugirBotao() {
    const btnNao = document.getElementById("btn-nao");
    const aviso = document.getElementById("aviso-negacao");
    const containerBotoes = document.getElementById("botoes-decisao");

    tentativasNegar++;

    if (tentativasNegar >= 10) {
        if (btnNao.parentElement !== containerBotoes) {
            containerBotoes.appendChild(btnNao);
        }
        btnNao.style.position = "static";
        btnNao.style.left = "auto";
        btnNao.style.top = "auto";
        btnNao.className = "btn";
        btnNao.innerText = "Combinado! ❤️";
        btnNao.onclick = aceitarConvite;
        aviso.innerText = "Pronto, agora não tem mais escapatória! 😂❤️";
        return;
    }

    aviso.innerText = mensagensNegacao[(tentativasNegar - 1) % mensagensNegacao.length];

    if (btnNao.parentElement.id === "botoes-decisao") {
        document.body.appendChild(btnNao);
    }

    btnNao.style.position = "fixed";

    const larguraBotao = btnNao.offsetWidth || 130;
    const alturaBotao = btnNao.offsetHeight || 45;

    const maxLargura = Math.max(15, window.innerWidth - larguraBotao - 16);
    const maxAltura = Math.max(60, window.innerHeight - alturaBotao - 16);

    const novaPosX = Math.max(12, Math.floor(Math.random() * maxLargura));
    const novaPosY = Math.max(58, Math.floor(Math.random() * maxAltura));

    btnNao.style.left = novaPosX + "px";
    btnNao.style.top = novaPosY + "px";
}

function aceitarConvite() {
    const btnNao = document.getElementById("btn-nao");
    if (btnNao) btnNao.style.display = "none";

    document.getElementById("aviso-negacao").style.display = "none";
    document.getElementById("botoes-decisao").style.display = "none";
    document.getElementById("escolha-horario").style.display = "flex";
    document.getElementById("escolha-horario").style.flexDirection = "column";
}

function selecionarTurno(turno) {
    turnoEscolhido = turno;
    document.getElementById("btn-tarde").classList.remove("ativo");
    document.getElementById("btn-noite").classList.remove("ativo");

    if (turno.includes("Tarde")) {
        document.getElementById("btn-tarde").classList.add("ativo");
    } else {
        document.getElementById("btn-noite").classList.add("ativo");
    }
}

function enviarEscolha() {
    const horarioExato = document.getElementById("horario-exato").value.trim();
    const status = document.getElementById("status-envio");
    const btnEnviar = document.getElementById("btn-enviar");

    if (!turnoEscolhido) {
        status.innerText = "Escolha primeiro se prefere Pela Tarde ou À Noite! 👆";
        return;
    }

    btnEnviar.disabled = true;
    btnEnviar.innerText = "Enviando...";
    status.innerText = "Mandando sua resposta... 💌";

    enviarRespostaParaGmail(
        turnoEscolhido,
        horarioExato,
        function() {
            btnEnviar.style.display = "none";
            status.innerText = "Combinado, até depois! ❤️";
        },
        function() {
            btnEnviar.style.display = "none";
            status.innerText = "Combinado, até depois! ❤️";
        }
    );
}
