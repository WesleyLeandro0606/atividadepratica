/**
 * Script de Lógica Comportamental, Segurança e UX - Pet Luxe
 */
document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. CONFIGURAÇÃO DE SEGURANÇA: Bloqueio de datas passadas ---
    const inputData = document.getElementById('dataAgendamento');
    const hoje = new Date();
    
    const ano = hoje.getFullYear();
    // Adiciona o zero à esquerda se o mês/dia for menor que 10
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');
    
    // Formato padrão exigido pelo input do tipo date: YYYY-MM-DD
    const dataMinimaFormatada = `${ano}-${mes}-${dia}`;
    inputData.min = dataMinimaFormatada;


    // --- 2. MÁSCARA AUTOMÁTICA DE TELEFONE (Padrão BR) ---
    const inputTelefone = document.getElementById('telefone');
    
    inputTelefone.addEventListener('input', function(e) {
        // Remove tudo que não for dígito numérico de forma instantânea
        let digitos = e.target.value.replace(/\D/g, "");
        
        // Garante limite máximo de caracteres (DDD + 9 dígitos)
        if (digitos.length > 11) {
            digitos = digitos.slice(0, 11);
        }

        // Formatação estrutural conforme o usuário digita
        if (digitos.length > 6) {
            e.target.value = `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
        } else if (digitos.length > 2) {
            e.target.value = `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
        } else if (digitos.length > 0) {
            e.target.value = `(${digitos.slice(0, 2)}`;
        } else {
            e.target.value = "";
        }
    });


    // --- 3. INTERCEPTAÇÃO DO ENVIO E FEEDBACK DE SUCESSO ---
    const form = document.getElementById('formPetLuxe');
    const divSucesso = document.getElementById('msgSucesso');

    form.addEventListener('submit', function(e) {
        // Impede o envio tradicional via HTTP que causaria o recarregamento da página
        e.preventDefault();
        
        // Extração limpa das variáveis preenchidas
        const nomeTutor = document.getElementById('nomeTutor').value.trim();
        const nomePet = document.getElementById('nomePet').value.trim();

        // Insere a mensagem de forma semântica estruturada com HTML interno
        divSucesso.innerHTML = `✨ <strong>Solicitação Enviada!</strong> Obrigado, <strong>${nomeTutor}</strong>. A reserva exclusiva para o(a) <strong>${nomePet}</strong> foi processada em nosso sistema. Entraremos em contato via WhatsApp em breve!`;
        
        // Exibe a div na tela aplicando estilo block
        divSucesso.style.display = 'block';

        // Reseta todos os campos do formulário de forma segura
        form.reset();
        
        // Mantém a regra de segurança de datas ativas mesmo após o reset
        inputData.min = dataMinimaFormatada;

        // Rola a página suavemente até a mensagem de sucesso se necessário
        divSucesso.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
});