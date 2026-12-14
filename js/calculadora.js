
// ==========================================
// SELEÇÃO E EXIBIÇÃO DAS MASSAS
// ==========================================

const seletorMassa = document.getElementById("tipo-massa");
const listaIngredientes = document.getElementById("lista-ingredientes");

seletorMassa.addEventListener("change", function () {
    limparResultados();
    const tipoSelecionado = seletorMassa.value;

    // Limpa a lista anterior
    listaIngredientes.innerHTML = "";

    // Verifica se alguma massa foi selecionada
    if (tipoSelecionado === "") {
        return;
    }

    // Busca a receita selecionada
    const receita = receitas[tipoSelecionado];

    // Percorre os ingredientes
    receita.ingredientes.forEach(function (ingrediente) {

        const item = document.createElement("div");
        item.classList.add("ingrediente-item");

        item.classList.add("ingrediente-item");

        item.dataset.nome = ingrediente.nome;
        item.dataset.porcentagem = ingrediente.porcentagem;

        const nome = document.createElement("span");
        nome.classList.add("ingrediente-nome");
        nome.textContent = ingrediente.nome;

        item.appendChild(nome);

        // Ingredientes opcionais
        if (ingrediente.opcional) {

            const controle = document.createElement("input");
            controle.type = "checkbox";
            controle.checked = true;
            controle.classList.add("ingrediente-opcional");

            const porcentagem = document.createElement("span");
            porcentagem.textContent = `${ingrediente.porcentagem}%`;

            item.appendChild(controle);
            item.appendChild(porcentagem);
        }

        // Ingredientes com porcentagem ajustável
        else if (ingrediente.minimo !== undefined) {

            const controle = document.createElement("input");
            controle.type = "number";

            controle.min = ingrediente.minimo;
            controle.max = ingrediente.maximo;
            controle.step = "0.1";
            controle.value = ingrediente.porcentagem;

            controle.classList.add("ingrediente-ajustavel");

            item.appendChild(controle);

            const unidade = document.createElement("span");
            unidade.textContent = "%";

            item.appendChild(unidade);
        }

        // Ingredientes comuns
        else {

            const porcentagem = document.createElement("span");
            porcentagem.textContent = `${ingrediente.porcentagem}%`;

            item.appendChild(porcentagem);
        }

        listaIngredientes.appendChild(item);

    });


});

function obterIngredientesSelecionados() {

    const ingredientesSelecionados = [];

    const itens = document.querySelectorAll(".ingrediente-item");

    itens.forEach(function (item) {

        const nome = item.dataset.nome;
        let porcentagem = Number(item.dataset.porcentagem);

        // Verifica se existe um ingrediente opcional
        const opcional = item.querySelector(".ingrediente-opcional");

        if (opcional && !opcional.checked) {
            return;
        }

        // Verifica se existe uma porcentagem ajustável
        const ajustavel = item.querySelector(".ingrediente-ajustavel");

        if (ajustavel) {
            porcentagem = Number(ajustavel.value);
        }

        ingredientesSelecionados.push({
            nome: nome,
            porcentagem: porcentagem
        });

    });

    return ingredientesSelecionados;
}

// GUIA DE GRAMATURAS


const botaoGramaturas = document.getElementById("btn-gramaturas");
const guiaGramaturas = document.getElementById("guia-gramaturas");
const campoPeso = document.getElementById("peso-bolinha");

// Abre e fecha o guia
botaoGramaturas.addEventListener("click", function () {
    guiaGramaturas.classList.toggle("fechado");
});

function limparResultados() {

    document.getElementById("resultado-ingredientes").innerHTML = "";

    document.getElementById("peso-total").textContent = "0 g";

}

function calcularReceita() {

    const pesoBolinha = Number(campoPeso.value);

    const quantidadePizzas = Number(
        document.getElementById("quantidade-pizzas").value
    );

    if (pesoBolinha <= 0 || quantidadePizzas <= 0) {
        alert("Informe o peso e a quantidade de pizzas.");
        return;
    }

    // Calcula o peso total desejado
    const pesoTotal = pesoBolinha * quantidadePizzas;

    // Obtém os ingredientes selecionados
    const ingredientes = obterIngredientesSelecionados();

    // Soma as porcentagens
    const somaPorcentagens = ingredientes.reduce(
        function (total, ingrediente) {
            return total + ingrediente.porcentagem;
        },
        0
    );

    // Calcula a quantidade de farinha
    const farinha = (pesoTotal * 100) / somaPorcentagens;

    // Calcula os demais ingredientes
    const resultado = ingredientes.map(function (ingrediente) {

        const quantidade = farinha * (ingrediente.porcentagem / 100);

        return {
            nome: ingrediente.nome,
            quantidade: quantidade
        };

    });

    // Exibe os resultados
    const resultadoIngredientes = document.getElementById(
        "resultado-ingredientes"
    );

    resultadoIngredientes.innerHTML = "";

    resultado.forEach(function (ingrediente) {

        const item = document.createElement("p");

        item.textContent =
            `${ingrediente.nome}: ${ingrediente.quantidade.toFixed(2)} g`;

        resultadoIngredientes.appendChild(item);

    });

    // Exibe o peso total
    document.getElementById("peso-total").textContent =
        `${pesoTotal.toFixed(2)} g`;

    document.getElementById("resultado").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

// Seleciona uma gramatura
guiaGramaturas.addEventListener("click", function (evento) {

    if (evento.target.dataset.peso) {

        campoPeso.value = evento.target.dataset.peso;

        guiaGramaturas.hidden = true;

    }

});


// Eventos para limpar os resultados
const campoQuantidade = document.getElementById("quantidade-pizzas");

campoPeso.addEventListener("input", limparResultados);
campoQuantidade.addEventListener("input", limparResultados);

// Botão de calcular
const botaoCalcular = document.getElementById("btn-calcular");

botaoCalcular.addEventListener("click", calcularReceita);
