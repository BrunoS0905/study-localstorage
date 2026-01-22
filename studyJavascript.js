const input = document.getElementById("inputName");
const botao = document.getElementById("btnAdd")
const textoSalvo = document.getElementById("savedNames")

//Cria nova <li>
function criarLi(texto) {
    const li = document.createElement("li");
    li.textContent = texto.nome;
    li.dataset.id = texto.id; 
    textoSalvo.appendChild(li);
}

// Carrega lista de nomes ao abrir a página ou cria uma vazia. 
let listaItens = JSON.parse(localStorage.getItem("itens")) || [];

// Renderiza lista ao carregar a página
listaItens.forEach(criarLi);

//Salva no LocalStorage
function save() {
    const nomes = input.value.trim();
    if (nomes === "") return input.focus();

     const nomeId = {
        id: crypto.randomUUID(), 
        nome: nomes
    };

    listaItens.push(nomeId)

    localStorage.setItem('itens', JSON.stringify(listaItens))

    criarLi(nomeId);

    input.value = "";
    input.focus();
}








