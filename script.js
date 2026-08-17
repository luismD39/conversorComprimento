// Fatores de conversão: quantos metros equivalem a 1 unidade
const fatoresParaMetro = {
    m: 1,
    cm: 0.01,
    km: 1000,
    in: 0.0254,
    ft: 0.3048
};

const nomesUnidades = {
    m: "metro(s)",
    cm: "centímetro(s)",
    km: "quilômetro(s)",
    in: "polegada(s)",
    ft: "pé(s)"
};

function converterComprimento(valor, unidadeOrigem, unidadeDestino) {
    const valorEmMetros = valor * fatoresParaMetro[unidadeOrigem];
    const valorConvertido = valorEmMetros / fatoresParaMetro[unidadeDestino];

    return valorConvertido;
}

function formatarNumero(valor) {
    return parseFloat(valor.toFixed(5)).toString();
}

const inputValor = document.getElementById("valor");
const selectOrigem = document.getElementById("unidadeOrigem");
const selectDestino = document.getElementById("unidadeDestino");
const botao = document.getElementById("btnConverter");
const resultado = document.getElementById("resultado");

function executarConversao() {
    const valor = parseFloat(inputValor.value);

    if (isNaN(valor)) {
        resultado.textContent = "Digite um número válido.";
        return;
    }

    const origem = selectOrigem.value;
    const destino = selectDestino.value;
    const convertido = converterComprimento(valor, origem, destino);
    const valorFormatado = formatarNumero(convertido);

    resultado.textContent = `${valor} ${nomesUnidades[origem]} = ${valorFormatado} ${nomesUnidades[destino]}`;
}


botao.addEventListener("click", executarConversao);

// Converte automaticamente ao carregar a página
executarConversao();