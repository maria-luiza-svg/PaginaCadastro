const registerForm = document.getElementById('registerForm');
const regUsername = document.getElementById('regUsername');
const regPassword = document.getElementById('regPassword');
const registerBtn = document.getElementById('finalizarBtn');
const reqLength = document.getElementById('reqLength');
const pageTitle = document.querySelector('h1');
const container = document.querySelector('.container');
const formMessage = document.getElementById('formMessage');

// Elementos do formulário
const estadoSelect = document.getElementById('estado');
const generoRadio = document.querySelectorAll('input[name="genero"]');
const interessesCheckboxes = document.querySelectorAll('input[name="interesses"]');
const dataNascimento = document.getElementById('start');

// ===== VALIDAÇÃO EM TEMPO REAL =====

// Validação da senha
regPassword.addEventListener('input', () => {
    if (regPassword.value.length >= 8) {
        reqLength.classList.remove('invalid');
        reqLength.classList.add('valid');
    } else {
        reqLength.classList.remove('valid');
        reqLength.classList.add('invalid');
    }

    validateForm();
});

// Validação do nome de usuário
regUsername.addEventListener('input', validateForm);

// Validação do estado
estadoSelect.addEventListener('change', validateForm);

// Validação do gênero
generoRadio.forEach(radio => {
    radio.addEventListener('change', validateForm);
});

// Validação dos interesses
interessesCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', validateForm);
});

// Validação da data de nascimento
dataNascimento.addEventListener('change', validateForm);

// Função para validar formulário completo
function validateForm() {
    const isUsernameValid = regUsername.value.length >= 3;
    const isPasswordValid = regPassword.value.length >= 8;
    const isEstadoSelected = estadoSelect.value !== '';
    const isGeneroSelected = document.querySelector('input[name="genero"]:checked') !== null;
    const isInteresseSelected = document.querySelectorAll('input[name="interesses"]:checked').length > 0;
    const isDataValida = dataNascimento.value !== '';

    // Habilita o botão apenas se username e senha estiverem válidos
    // Os outros campos são opcionais
    if (isUsernameValid && isPasswordValid) {
        registerBtn.disabled = false;
    } else {
        registerBtn.disabled = true;
    }
    
    return {
        isUsernameValid,
        isPasswordValid,
        isEstadoSelected,
        isGeneroSelected,
        isInteresseSelected,
        isDataValida
    };
}

// Função para mostrar mensagens
function showMessage(message, type = 'success') {
    formMessage.textContent = message;
    formMessage.className = `message ${type}`;
    formMessage.style.display = 'block';
    
    // Esconde a mensagem após 5 segundos
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

// ===== FINALIZAR CADASTRO =====

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const validacao = validateForm();
    const nomeUsuario = regUsername.value;
    
    // Coleta os dados do formulário
    const dadosCadastro = {
        username: regUsername.value,
        senha: regPassword.value,
        dataNascimento: dataNascimento.value,
        estado: estadoSelect.value,
        genero: document.querySelector('input[name="genero"]:checked')?.value || 'não informado',
        interesses: Array.from(document.querySelectorAll('input[name="interesses"]:checked')).map(cb => cb.value)
    };
    
    console.log('Dados do cadastro:', dadosCadastro);
    
    // Exibe mensagem de boas-vindas
    showMessage(`Seja bem-vindo(a), ${nomeUsuario}! Seu cadastro foi realizado com sucesso!`, 'success');
    
    // Muda o título principal
    pageTitle.textContent = "Seja bem vindo!";
    
    // Muda a cor do título diretamente pelo JS
    pageTitle.style.color = "#002a31ff";
    
    // Muda a cor do fundo da página para verde
    document.body.style.backgroundColor = "#007d9cff";
    
    // Desabilita o formulário após envio
    regUsername.disabled = true;
    regPassword.disabled = true;
    dataNascimento.disabled = true;
    estadoSelect.disabled = true;
    generoRadio.forEach(radio => radio.disabled = true);
    interessesCheckboxes.forEach(checkbox => checkbox.disabled = true);
    registerBtn.disabled = true;
    registerBtn.textContent = "Cadastro Realizado";
});

// Função para alternar abas (se necessário no futuro)
function switchTab(tabName) {
    // Remove active class from all tab contents
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add active class to selected tab content
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked button (if exists)
    const clickedBtn = document.querySelector(`[onclick="switchTab('${tabName}')"]`);
    if (clickedBtn) {
        clickedBtn.classList.add('active');
    }
}

// Validação inicial
validateForm();
