
const familia = [
    { nome: "Murilo", papel: "Estudante", foto: "murilo.jpg" },
    { nome: "Flavia", papel: "Super Mãe", foto: "flavia.jpg" },
    { nome: "Valdenira", papel: "Vovó", foto: "avo.jpg" },
    { nome: "Valente", papel: "Cachorro tranquilo", foto: "valente.jpg" },
    { nome: "Gato", papel: "Dormir...", foto: "gato.jpg" }
];

function carregarGaleria() {
    const container = document.getElementById("container-cards");

    for (let i = 0; i < familia.length; i++) {
        const membro = familia[i];

        const card = document.createElement("div");
        card.classList.add("card-familiar");

        card.innerHTML = `
            <img src="${membro.foto}" alt="${membro.nome}">
            <div class="card-info">
                <h3>${membro.nome}</h3>
                <p>${membro.papel}</p>
            </div>
        `;

        card.addEventListener('click', () => {
           verificarMensagem(membro.nome);
           document.getElementById("mensagens-especiais").scrollIntoView({behavior: "smooth"});
        });

        container.appendChild(card);
    }
}

function verificarMensagem(nome) {
    const textoBox = document.getElementById("texto-mensagem");
    const icone = document.getElementById("icone-msg");
    
    let mensagem = "";
    let emoji = "";

    switch (nome) {
        case "Murilo":
            mensagem = "Murilo se dedicou muito para aprender a programar neste ano!";
            emoji = "👨‍💻";
            break;
        case "Flavia":
            mensagem = "Flavia sempre incentiva a criatividade e os estudos.";
            emoji = "❤️";
            break;
        case "Valdenira":
            mensagem = "Nada melhor que o carinho e a comida da Vó Valdenira.";
            emoji = "👵";
            break;
        case "Valente":
            mensagem = "O Valente é apenas um cachorro tranquilo que gosta de todo mundo.";
            emoji = "🦴";
            break;
        case "Gato":
            mensagem = "A especialidade do Gato é dormir.";
            emoji = "💤";
            break;
        default:
            mensagem = "Família é tudo!";
            emoji = "✨";
    }

    textoBox.innerHTML = `<strong>${nome}:</strong> ${mensagem}`;
    icone.innerText = emoji;
}

const btnTema = document.getElementById("btn-tema");

btnTema.addEventListener("click", function() {
    const corpo = document.body;
    
    if (corpo.classList.contains("modo-escuro")) {
        corpo.classList.remove("modo-escuro");
        btnTema.innerText = "🌙 Alternar Tema";
        btnTema.style.background = "rgba(255,255,255,0.2)";
        btnTema.style.color = "white";
    } else {
        corpo.classList.add("modo-escuro");
        btnTema.innerText = "☀️ Modo Claro";
        btnTema.style.background = "#ff4b1f";
        btnTema.style.color = "white";
    }
});

window.onload = function() {
    carregarGaleria();
    
    let n = 0;
    console.log("--- Carregando memórias da família ---");
    while(n < 3) {
        console.log(`Processando memória ${n+1}...`);
        n++;
    }
    
    const matriz = [["Murilo", 15], ["Mãe", 42]];
    console.table(matriz);
};