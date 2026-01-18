let input = document.getElementById("inputName");
let botao = document.getElementById("btnAdd")
let textoSalvo = document.getElementById("savedNames")

//Cria nova <li>
function criarLi(texto) {
    const li = document.createElement("li");
    li.textContent = texto;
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

    listaItens.push(nomes)

    localStorage.setItem('itens', JSON.stringify(listaItens))

    criarLi(nomes);

    input.value = "";
    input.focus();
}








