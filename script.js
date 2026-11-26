// 1. Configuração do Cofre (Vetores e Variáveis)
const senhaCofre = [2, 9, 1];
let cofreAberto = false;

// Função principal acionada pelos botões do HTML
function executarAcao(acao) {
    let tela = document.getElementById("mensagem");

    // 2. Controle dos Botões (switch / case)
    switch (acao) {
        case 'jogar':
            // 3. Entrada do Palpite (Laço for e .length)
            let palpite = [];
            for (let i = 0; i < senhaCofre.length; i++) {
                palpite.push(parseInt(document.getElementById("num" + i).value));
            }

            // 4. Verificação e Resultado (for, if / else e true / false)
            let acertos = 0;
            for (let i = 0; i < senhaCofre.length; i++) {
                if (palpite[i] === senhaCofre[i]) {
                    acertos++;
                }
            }

            if (acertos === senhaCofre.length) {
                cofreAberto = true;
            } else {
                cofreAberto = false;
            }

            // Exibir mensagem na tela
            if (cofreAberto === true) {
                tela.style.color = "lightgreen";
                tela.innerHTML = "Parabéns! Você acertou a senha e abriu o cofre!";
            } else {
                tela.style.color = "salmon";
                tela.innerHTML = `Você errou! Acertou ${acertos} de ${senhaCofre.length} números. Tente novamente!`;
            }
            break;

        case 'dica':
            // Revela se o primeiro número da senha é PAR ou ÍMPAR
            if (senhaCofre[0] % 2 === 0) {
                tela.style.color = "yellow";
                tela.innerHTML = "Dica: O primeiro número da senha é PAR.";
            } else {
                tela.style.color = "yellow";
                tela.innerHTML = "Dica: O primeiro número da senha é ÍMPAR.";
            }
            break;

        case 'limpar':
            // Limpa os campos dos inputs e reinicia o estado
            for (let i = 0; i < senhaCofre.length; i++) {
                document.getElementById("num" + i).value = "";
            }
            cofreAberto = false;
            tela.style.color = "white";
            tela.innerHTML = "Aguardando tentativa...";
            break;
    }
}