//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do numero Secreto';

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = "Escolha um numero entre 1 e 10";

let numeroSorteadoNaLista = [];

let numeroSecreto = gerarNumeroSecreto()
let tentativas = 1

function exibirTextoNaTela(tag, texto){
let campo = document.querySelector(tag);
campo.textContent = texto;
//responsiveVoice.speak('texto', 'Brazilian Portuguese Female', {rate: 1.2})
if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirMensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do numero Secreto');
    exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10');
}

exibirMensagemInicial();

function verificarChute(){
    let chute = document.querySelector('input').value;
    console.log(chute == numeroSecreto);

    if (chute == numeroSecreto){
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'
        exibirTextoNaTela(`h1`, `Você acertou!`);
        let mensagemTentativa = `Parabens! você acertou com ${tentativas} ${palavraTentativa}`
        exibirTextoNaTela(`p`, mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        if(chute > numeroSecreto){
            exibirTextoNaTela('p', 'o numero secreto é menor!');
        } else{
            exibirTextoNaTela('p', 'o numero secreto é maior!');
        }
        limparJogo();
        tentativas++
    }
}

function gerarNumeroSecreto () {
    let numeroEscolhido = parseInt(Math.random() * 10 + 1);
    let quantidadeDeNumeroNaLista = numeroSorteadoNaLista.length

    if(quantidadeDeNumeroNaLista == 10){
        numeroSorteadoNaLista = [];
    }



    if(numeroSorteadoNaLista.includes(numeroEscolhido)){
        gerarNumeroSecreto();
    } else{
        numeroSorteadoNaLista.push(numeroEscolhido);
        console.log(numeroSorteadoNaLista);
        return numeroEscolhido;
    }
}

function limparJogo(){
    chute = document.querySelector('input')
    chute.value = '';
}

function reniciarJogo(){
   numeroSecreto = gerarNumeroSecreto();
   tentativas = 1
   limparJogo();
   exibirMensagemInicial();
}