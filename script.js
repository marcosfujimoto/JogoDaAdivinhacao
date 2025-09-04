// Gera um número aleatório entre 1 e 100
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Configura o número máximo de tentativas
const maxTentativas = 10;
let tentativasRestantes = maxTentativas;

// Seleciona elementos do HTML
const inputPalpite = document.getElementById("palpite");
const botaoChutar = document.getElementById("chutar");
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");

// Atualiza tentativas na tela
tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

// Função que é chamada ao clicar no botão "Chutar"
botaoChutar.addEventListener("click", () => {
    const palpite = parseInt(inputPalpite.value);

    // Valida se é um número válido
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Por favor, digite um número entre 1 e 100!";
        return;
    }

    // Verifica o palpite
    if (palpite === numeroSecreto) {
        mensagem.textContent = "Parabéns! Você acertou!";
        botaoChutar.disabled = true; // desativa o botão, jogo acabou
    } else if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é maior!";
    } else {
        mensagem.textContent = "O número secreto é menor!";
    }

    // Decrementa tentativas
    tentativasRestantes--;
    tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    // Verifica se o jogador perdeu
    if (tentativasRestantes === 0 && palpite !== numeroSecreto) {
        mensagem.textContent = `Você perdeu! O número secreto era ${numeroSecreto}`;
        botaoChutar.disabled = true;
    }

    // Limpa o input para próximo palpite
    inputPalpite.value = "";
    inputPalpite.focus();
});
