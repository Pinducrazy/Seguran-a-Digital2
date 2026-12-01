
const senhaInput = document.getElementById("senha");
const toggleSenha = document.getElementById("toggleSenha");

const strengthBar = document.getElementById("strengthBar");
const nivel = document.getElementById("nivel");

const score = document.getElementById("score");
const scoreTitle = document.getElementById("scoreTitle");
const scoreText = document.getElementById("scoreText");

const reqLength = document.getElementById("reqLength");
const reqUpper = document.getElementById("reqUpper");
const reqLower = document.getElementById("reqLower");
const reqNumber = document.getElementById("reqNumber");
const reqSpecial = document.getElementById("reqSpecial");

const generatedPassword = document.getElementById("generatedPassword");
const passwordLength = document.getElementById("passwordLength");
const lengthValue = document.getElementById("lengthValue");

const generateButton = document.getElementById("generateButton");
const copyButton = document.getElementById("copyButton");
const copyFeedback = document.getElementById("copyFeedback");


// ===================================
// MOSTRAR E OCULTAR SENHA
// ===================================

toggleSenha.addEventListener("click", () => {

    const mostrando = senhaInput.type === "text";

    senhaInput.type = mostrando ? "password" : "text";

    toggleSenha.textContent = mostrando ? "◉" : "◌";

    toggleSenha.setAttribute(
        "aria-label",
        mostrando ? "Mostrar senha" : "Ocultar senha"
    );

});


// ===================================
// ANALISADOR DE SENHA
// ===================================

senhaInput.addEventListener("input", analisarSenha);

function analisarSenha() {

    const senha = senhaInput.value;

    const temTamanho = senha.length >= 8;
    const temMaiuscula = /[A-Z]/.test(senha);
    const temMinuscula = /[a-z]/.test(senha);
    const temNumero = /[0-9]/.test(senha);
    const temEspecial = /[^A-Za-z0-9]/.test(senha);

    atualizarRequisito(reqLength, temTamanho);
    atualizarRequisito(reqUpper, temMaiuscula);
    atualizarRequisito(reqLower, temMinuscula);
    atualizarRequisito(reqNumber, temNumero);
    atualizarRequisito(reqSpecial, temEspecial);

    let pontos = 0;

    if (temTamanho) pontos += 20;
    if (temMaiuscula) pontos += 20;
    if (temMinuscula) pontos += 20;
    if (temNumero) pontos += 20;
    if (temEspecial) pontos += 20;

    if (senha.length >= 12) pontos += 10;
    if (senha.length >= 16) pontos += 10;

    pontos = Math.min(pontos, 100);

    atualizarResultado(pontos);

}


function atualizarRequisito(elemento, valido) {

    elemento.classList.toggle("valid", valido);

}


// ===================================
// RESULTADO DA ANÁLISE
// ===================================

function atualizarResultado(pontos) {

    score.textContent = pontos;
    strengthBar.style.width = pontos + "%";

    if (pontos === 0) {

        nivel.textContent = "Aguardando";
        nivel.style.color = "#82747a";

        strengthBar.style.background = "#82747a";

        scoreTitle.textContent = "Comece a análise";

        scoreText.textContent =
            "Digite uma senha de exemplo para descobrir suas características.";

    } else if (pontos < 40) {

        nivel.textContent = "Fraca";
        nivel.style.color = "#d94358";

        strengthBar.style.background = "#d94358";

        scoreTitle.textContent = "Senha fraca";

        scoreText.textContent =
            "Essa senha possui poucas características de segurança.";

    } else if (pontos < 70) {

        nivel.textContent = "Média";
        nivel.style.color = "#c68b24";

        strengthBar.style.background = "#c68b24";

        scoreTitle.textContent = "Senha razoável";

        scoreText.textContent =
            "Sua senha possui algumas boas características, mas pode melhorar.";

    } else if (pontos < 90) {

        nivel.textContent = "Forte";
        nivel.style.color = "#238653";

        strengthBar.style.background = "#238653";

        scoreTitle.textContent = "Boa senha!";

        scoreText.textContent =
            "Sua senha apresenta boas características de segurança.";

    } else {

        nivel.textContent = "Excelente";
        nivel.style.color = "#238653";

        strengthBar.style.background = "#238653";

        scoreTitle.textContent = "Senha muito forte!";

        scoreText.textContent =
            "Sua senha possui um excelente conjunto de características.";

    }

}


// ===================================
// TAMANHO DA SENHA
// ===================================

passwordLength.addEventListener("input", () => {

    lengthValue.textContent = passwordLength.value;

});


// ===================================
// NÚMEROS ALEATÓRIOS SEGUROS
// ===================================

function numeroAleatorio(maximo) {

    const limite = Math.floor(4294967296 / maximo) * maximo;

    const valores = new Uint32Array(1);

    let numero;

    do {

        crypto.getRandomValues(valores);
        numero = valores[0];

    } while (numero >= limite);

    return numero % maximo;

}


function caractereAleatorio(caracteres) {

    const indice = numeroAleatorio(caracteres.length);

    return caracteres[indice];

}


// ===================================
// GERADOR DE SENHAS
// ===================================

generateButton.addEventListener("click", gerarSenha);

function gerarSenha() {

    const tamanho = Number(passwordLength.value);

    const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const minusculas = "abcdefghijklmnopqrstuvwxyz";
    const numeros = "0123456789";
    const especiais = "!@#$%&*+-=?";

    const todos =
        maiusculas +
        minusculas +
        numeros +
        especiais;

    let senha = "";

    // Garante pelo menos um caractere de cada grupo

    senha += caractereAleatorio(maiusculas);
    senha += caractereAleatorio(minusculas);
    senha += caractereAleatorio(numeros);
    senha += caractereAleatorio(especiais);

    // Completa o restante da senha

    while (senha.length < tamanho) {

        senha += caractereAleatorio(todos);

    }

    // Embaralha os caracteres

    senha = embaralhar(senha);

    generatedPassword.textContent = senha;

    copyFeedback.textContent = "";

}


// ===================================
// EMBARALHAR SENHA
// ===================================

function embaralhar(texto) {

    const caracteres = texto.split("");

    for (let i = caracteres.length - 1; i > 0; i--) {

        const j = numeroAleatorio(i + 1);

        [caracteres[i], caracteres[j]] =
            [caracteres[j], caracteres[i]];

    }

    return caracteres.join("");

}


// ===================================
// COPIAR SENHA
// ===================================

copyButton.addEventListener("click", async () => {

    const senha = generatedPassword.textContent;

    if (senha === "Clique em gerar" || !senha) {
        return;
    }

    try {

        await navigator.clipboard.writeText(senha);

        copyButton.textContent = "✓";
        copyFeedback.textContent = "Senha copiada com sucesso!";

        setTimeout(() => {

            copyButton.textContent = "⧉";

        }, 1500);

    } catch (erro) {

        copyFeedback.textContent =
            "Não foi possível copiar. Verifique as permissões do navegador.";

    }

});


// ===================================
// INICIALIZAÇÃO
// ===================================

gerarSenha();

