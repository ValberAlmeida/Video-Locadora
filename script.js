function converterDuracao() {

    /* Aqui apontamentos os elementos criados no html */
    var inTitulo = document.getElementById("inTitulo");
    var inDuracao = document.getElementById("inDuracao");
    var outTitulo = document.getElementById("outTitulo");
    var outResposta = document.getElementById("outResposta");

    // Aqui obtemos o contúdo dos campos de entrada

    var titulo = inTitulo.value;
    var duracao = Number(inDuracao.value);

    var horas = Math.floor(duracao / 60);
    var minutos = duracao % 60;
    outTitulo.textContent = titulo;
    outResposta.textContent = horas +"hora(S) e "+ minutos +" Minuto(S) ";

}

var btConverter = document.getElementById("btConverter");
btConverter.addEventListener("click", converterDuracao);