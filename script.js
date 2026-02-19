// Exercício 1
document.getElementById("titulo").innerText = "Olá Mundo!";

// Exercício 2
document.getElementById("btnParagrafo").onclick = () =>
  document.getElementById("paragrafo").style.background = "yellow";

// Exercício 3
document.getElementById("btnCampo").onclick = () =>
  alert(document.getElementById("campo").value);

// Exercício 4 e 5
document.getElementById("btnAdd").onclick = () => {
  let li = document.createElement("li");
  li.textContent = "Novo item";
  document.getElementById("lista").appendChild(li);
};
document.getElementById("btnRemove").onclick = () => {
  let lista = document.getElementById("lista");
  if (lista.lastElementChild) lista.removeChild(lista.lastElementChild);
};

// Exercício 6 - trocar imagem por outra da web
document.getElementById("btnImagem").onclick = () => {
  document.getElementById("imagem").src = "https://via.placeholder.com/150";
};

// Exercício 6 - carregar imagem do PC
document.getElementById("fileInput").addEventListener("change", function(event) {
  const arquivo = event.target.files[0]; // pega o primeiro arquivo selecionado
  if (arquivo) {
    const leitor = new FileReader();
    leitor.onload = function(e) {
      document.getElementById("imagem").src = e.target.result; // mostra a imagem escolhida
    };
    leitor.readAsDataURL(arquivo); // lê o arquivo como URL base64
  }
});


// Exercício 7
document.getElementById("btnClasse").onclick = () => {
  let div = document.getElementById("caixa");
  if (!div.classList.contains("especial")) div.classList.add("especial");
};

// Exercício 8
document.getElementById("btnMais").onclick = () => {
  let c = document.getElementById("contador");
  c.innerText = parseInt(c.innerText) + 1;
};

document.getElementById("btnMenos").onclick = () => {
  let c = document.getElementById("contador");
  // Evita que fique negativo, se quiser pode remover essa condição
  if (parseInt(c.innerText) > 0) {
    c.innerText = parseInt(c.innerText) - 1;
  }
};


// Exercício 9
document.getElementById("esconder").onclick = function () {
  this.style.display = "none";
};

// Exercício 10
document.getElementById("btnTrocarP").onclick = () =>
  document.querySelectorAll("p").forEach(p => p.innerText = "Novo texto");

// Exercício 11
document.getElementById("btnRandom").onclick = () =>
  document.getElementById("num").innerText = Math.floor(Math.random() * 100);

// Exercício 12
document.getElementById("btnValidar").onclick = () => {
  let campo = document.getElementById("nome");
  if (campo.value === "") campo.style.border = "2px solid red";
};

// Exercício 13 melhorado - mouseover e mouseout
const foto = document.getElementById("foto");

foto.addEventListener("mouseover", () => {
  foto.style.opacity = "0.5"; // fica mais transparente
});

foto.addEventListener("mouseout", () => {
  foto.style.opacity = "1"; // volta ao normal
});


// Exercício 14
document.addEventListener("keydown", e => console.log("Código:", e.keyCode));

// Exercício 15
document.getElementById("btnNoturno").onclick = () => {
  document.body.style.background = "black";
  document.body.style.color = "white";
};

// Exercício 16 - Cronômetro real
let timer;          // variável para guardar o setInterval
let segundos = 0;   // contador de segundos

function formatarTempo(segundos) {
  let min = Math.floor(segundos / 60);
  let sec = segundos % 60;
  return (min < 10 ? "0" : "") + min + ":" + (sec < 10 ? "0" : "") + sec;
}

document.getElementById("start").onclick = () => {
  if (!timer) { // só inicia se não estiver rodando
    timer = setInterval(() => {
      segundos++;
      document.getElementById("cronometro").innerText = formatarTempo(segundos);
    }, 1000);
  }
};

document.getElementById("pause").onclick = () => {
  clearInterval(timer);
  timer = null;
};

document.getElementById("reset").onclick = () => {
  clearInterval(timer);
  timer = null;
  segundos = 0;
  document.getElementById("cronometro").innerText = "00:00";
};


// Exercício 17 - evento comum em todos botões
document.querySelectorAll("section button").forEach(btn =>
  btn.addEventListener("click", () => console.log("Botão clicado!"))
);

// Exercício 18 - criar <p> antes da div
let p = document.createElement("p");
p.textContent = "Parágrafo inserido dinamicamente";

let section = document.getElementById("ex18");
let alvo = document.getElementById("alvo");

section.insertBefore(p, alvo);


// Exercício 22 - Verificar tamanho da janela em tempo real
function verificarTamanho() {
  let largura = window.innerWidth;
  let altura = window.innerHeight;
  let dispositivo = largura < 600 ? "Mobile" : "Desktop";

  // Mostra na página
  document.getElementById("dispositivo").innerText =
    dispositivo + " (" + largura + "x" + altura + " px)";

  // Mostra no console também
  console.log("Tamanho da janela:", largura + "x" + altura, "-", dispositivo);
}

// Executa ao carregar
verificarTamanho();

// Atualiza sempre que a janela for redimensionada
window.addEventListener("resize", verificarTamanho);


// Executa ao carregar
verificarTamanho();

// Atualiza sempre que a janela for redimensionada
window.addEventListener("resize", verificarTamanho);


// Exercício 23 - accordion
document.getElementById("accordionTitle").onclick = () =>
  document.getElementById("conteudo").classList.toggle("show");

// Exercício 24 - duplo clique muda largura
document.getElementById("box").ondblclick = () =>
  document.getElementById("box").style.width = "200px";

// Exercício 25 - limpar formulário
document.getElementById("btnLimpar").onclick = () =>
  document.querySelectorAll("#form input").forEach(i => i.value = "");

// Exercício 26 - mudar cor pelo input (aceita português e inglês)
document.getElementById("btnCor").onclick = () => {
  const corDigitada = document.getElementById("cor").value.trim().toLowerCase();
  const texto = document.getElementById("texto");

  // mapa de tradução pt -> en
  const cores = {
    "vermelho": "red",
    "azul": "blue",
    "verde": "green",
    "amarelo": "yellow",
    "preto": "black",
    "branco": "white",
    "cinza": "gray",
    "rosa": "pink",
    "roxo": "purple",
    "laranja": "orange",
    "marrom": "brown"
  };

  // se existir tradução, usa ela
  const corFinal = cores[corDigitada] || corDigitada;

  texto.style.color = corFinal;
};

// Exercício 27 - desabilitar botão até checkbox
document.getElementById("termos").addEventListener("change", e =>
  document.getElementById("enviar").disabled = !e.target.checked
);


// Exercício 28 - Relógio digital mostrando hora atual
function atualizarRelogio() {
  const agora = new Date();

  const horas = String(agora.getHours()).padStart(2, '0');
  const minutos = String(agora.getMinutes()).padStart(2, '0');
  const segundos = String(agora.getSeconds()).padStart(2, '0');

  const relogio = document.getElementById("relogio");
  if (relogio) {
    relogio.textContent = `${horas}:${minutos}:${segundos}`;
  }
}

// Executa imediatamente ao carregar
atualizarRelogio();

// Atualiza a cada segundo
setInterval(atualizarRelogio, 1000);



// Exercício 29 - tabela 2x2 via DOM
document.getElementById("btnTabela").onclick = () => {
  let tabela = document.createElement("table");
  for (let i = 0; i < 2; i++) {
    let tr = document.createElement("tr");
    for (let j = 0; j < 2; j++) {
      let td = document.createElement("td");
      td.textContent = `${i},${j}`;
      tr.appendChild(td);
    }
    tabela.appendChild(tr);
  }
  document.getElementById("area").innerHTML = "";
  document.getElementById("area").appendChild(tabela);
};

// Exercício 30 - sistema de curtir
let curtidas = 0;
document.getElementById("curtir").onclick = () => {
  curtidas++;
  document.getElementById("likes").innerText = curtidas + " curtidas";
};
