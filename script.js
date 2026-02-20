function saudacao() {
    let agora = new Date()
    let hora = agora.getHours();
    let mensagem = "";

    if (hora < 12) {
        mensagem = "Bom dia!";
    } else if (hora < 18){
        mensagem = "Bao tarde!";
    }else{
        mensagem = "Boa noite!"
    }

    document.getElementById("saudacao").innerHTML = mensagem;
}

saudacao();

function mostrarData() {

    let data = new Date();

    let dia = data.getDate();
    let mes = data.getMonth() ; 
    let ano = data.getFullYear();

    if (dia < 10) {
        dia = "0" + dia;
    }

    if (mes < 10) {
        mes = "0" + mes;
    }

    let dataFormatada = dia + "/" + mes + "/" + ano;

    document.getElementById("dataAtual").textContent = dataFormatada;
}


function atualizarRelogio() {
    let agora = new Date();
    let horas = agora.getHours();
    let minutos = agora.getMinutes();
    let segundos = agora.getSeconds();

    if (horas < 10) {
        horas = "0" + horas;
    }

    if (minutos < 10) {
        minutos = "0" + minutos;
    }

    if (segundos < 10) {
        segundos = "0" + segundos;
    }

    let horario = horas + ":" + minutos + ":" + segundos;

    document.getElementById("relogio").textContent = horario;
}

let intervaloRelogio = setInterval(atualizarRelogio, 1000);
let pausado = false;


document.getElementById("btnPausar").addEventListener("click", function () {

    if (pausado === false) {
        clearInterval(intervaloRelogio);
        this.textContent = "Retomar Relógio";
        pausado = true;
    } else {
        intervaloRelogio = setInterval(atualizarRelogio, 1000);
        this.textContent = "Pausar Relógio";
        pausado = false;
    }

});


function mostrarNome() {

    let input = document.getElementById("nomeInput");
    let nome = input.value;
    let mensagem = document.getElementById("mensagem");

    if (nome === "") {
        mensagem.textContent = "Digite um nome antes de enviar!";
        mensagem.style.color = "red";
    } else {
        mensagem.textContent = "Olá, " + nome + "!";
        mensagem.style.color = "green";
    }

}

document.getElementById("btnEnviar").addEventListener("click", mostrarNome);


function limparNome() {

    document.getElementById("nomeInput").value = "";
    document.getElementById("mensagem").textContent = "";
    document.getElementById("contador").textContent = "0 / 15";
    document.getElementById("btnEnviar").disabled = true;

}

document.getElementById("btnLimpar").addEventListener("click", limparNome);


let inputNome = document.getElementById("nomeInput");
let contador = document.getElementById("contador");
let botaoEnviar = document.getElementById("btnEnviar");

botaoEnviar.disabled = true;

inputNome.addEventListener("input", function () {

    let quantidade = inputNome.value.length;

    contador.textContent = quantidade + " / 15";

    if (inputNome.value.trim() === "") {
        botaoEnviar.disabled = true;
    } else {
        botaoEnviar.disabled = false;
    }

});

mostrarData();
atualizarRelogio();