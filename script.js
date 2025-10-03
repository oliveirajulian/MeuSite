const palavras = ["Desenvolvedor.", "Analista de Redes.", "Suporte N2.", "Técnico em Telecomunicações."];
let indice= 0, letra=0, apagando= false;
const alvo = document.getElementById("efeito-palavra");

function animar() {
    const atual = palavras[indice];
    if (!apagando) {
        letra ++
        alvo.innerHTML = atual.slice(0, letra);
        if (letra === atual.length) {
            apagando = true;
            setTimeout(animar, 1200);
            return;
        }
    } else {
        letra --;
        alvo.textContent = atual.slice(0, letra);
        if (letra === 0) {
            apagando = false;
            indice = (indice + 1) % palavras.length;
        }   
    }
    setTimeout(animar, apagando ? 70 : 110);
}    
animar();