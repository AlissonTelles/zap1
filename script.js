const contatos = [
    // 0. Lucas (Meta AI)
    {
        nome: 'Lucas',
        descricao: 'Assistente virtual inteligente',
        avatarClass: 'metaai',
        mensagens: [
            { texto: 'Olá! Como posso ajudar?', tipo: 'received', hora: '09:00' },
            { texto: 'Me envie uma dúvida!', tipo: 'received', hora: '09:01' }
        ]
    },
    // 1. João (Conversa Corrigida)
    {
        nome: 'João',
        descricao: 'Status: online | "zip zop"',
        avatarClass: 'joao',
        mensagens: [
            { texto: 'Guacamole é só abacate amassado?', tipo: 'received', hora: '11:52' },
            { texto: 'Claro que não! Tem tomate, cebola, limão...', tipo: 'sent', hora: '11:53' },
            { texto: 'Mas eu já comi só com sal e ficou ótimo.', tipo: 'received', hora: '11:54' },
            { texto: 'Aí não é guacamole, é só abacate temperado!', tipo: 'sent', hora: '11:55' },
            { texto: 'Então qual é o segredo do guacamole perfeito?', tipo: 'received', hora: '11:56' },
            { texto: 'O segredo é o limão e a pimenta. Sem eles, não tem graça!', tipo: 'sent', hora: '11:57' },
            { texto: 'E coentro, coloca?', tipo: 'received', hora: '11:58' },
            { texto: 'Só um pouquinho, senão fica forte demais.', tipo: 'sent', hora: '11:59' },
            { texto: 'Vou tentar fazer hoje.', tipo: 'received', hora: '12:00' },
            { texto: 'Me manda foto depois!', tipo: 'sent', hora: '12:01' }
        ]
    },
    // 2. Mariana (você)
    {
        nome: 'Mariana (você)',
        descricao: 'karina.jeirina@jercs.com',
        avatarClass: '',
        mensagens: [
            { texto: 'Bom dia!', tipo: 'sent', hora: '08:00' },
            { texto: 'Tudo certo?', tipo: 'sent', hora: '08:01' }
        ]
    },
    // 3. Beatriz (Luxah)
    {
        nome: 'Beatriz',
        descricao: '"Tá quente hoje!"',
        avatarClass: 'luxah',
        mensagens: [
            { texto: 'Oi!', tipo: 'received', hora: '10:00' },
            { texto: 'Tá quente hoje!', tipo: 'received', hora: '10:01' }
        ]
    },
    // 4. Carlos (Carlinhos)
    {
        nome: 'Carlos',
        descricao: 'Adora figurinhas',
        avatarClass: 'carlinhos',
        mensagens: [
            { texto: 'Olha essa figurinha!', tipo: 'received', hora: '12:00' }
        ]
    },
    // 5. Eduardo
    {
        nome: 'Eduardo',
        descricao: 'Recado importante: sua solicitação',
        avatarClass: '',
        mensagens: [
            { texto: 'Recado importante: sua solicitação...', tipo: 'received', hora: '13:00' }
        ]
    },
    // 6. Dona Lúcia (Vó)
    {
        nome: 'Dona Lúcia',
        descricao: 'Enviou uma imagem',
        avatarClass: 'vo',
        mensagens: [
            { texto: 'Imagem enviada', tipo: 'received', hora: '14:00' }
        ]
    },
    // 7. Pedro (Lanche Coletivo - PW)
    {
        nome: 'Pedro',
        descricao: 'Vídeo compartilhado no grupo',
        avatarClass: 'lanche',
        mensagens: [
            { texto: 'Vídeo compartilhado', tipo: 'received', hora: '15:00' }
        ]
    },
    // 8. Fernando
    {
        nome: 'Fernando',
        descricao: '"Chegando em 5 minutos!"',
        avatarClass: '',
        mensagens: [
            { texto: 'Chegando em 5 minutos!', tipo: 'received', hora: '16:00' }
        ]
    },
    // 9. Ana Clara
    {
        nome: 'Ana Clara',
        descricao: '"Vamos marcar para amanhã?"',
        avatarClass: '',
        mensagens: [
            { texto: 'Vamos marcar para amanhã?', tipo: 'received', hora: '17:00' }
        ]
    },
    // 10. Rafael
    {
        nome: 'Rafael',
        descricao: '"Enviou um documento"',
        avatarClass: '',
        mensagens: [
            { texto: 'Enviou um documento.', tipo: 'received', hora: '18:00' }
        ]
    },
    // 11. Camila
    {
        nome: 'Camila',
        descricao: '"Enviou um áudio"',
        avatarClass: '',
        mensagens: [
            { texto: 'Enviou um áudio.', tipo: 'received', hora: '19:00' }
        ]
    },
    // 12. Gustavo
    {
        nome: 'Gustavo',
        descricao: '"Vamos nos encontrar?"',
        avatarClass: '',
        mensagens: [
            { texto: 'Vamos nos encontrar?', tipo: 'received', hora: '20:00' }
        ]
    }
];

function renderChat(index) {
    if (index < 0 || index >= contatos.length) {
        console.error('Índice de contato inválido:', index);
        return;
    }

    const contato = contatos[index];

    // Atualiza o nome no cabeçalho
    document.querySelector('.chat-header h2').textContent = contato.nome;

    // Atualiza o avatar na área de chat copiando a URL do item de chat ativo
    const activeChatItemAvatar = document.querySelector(`.chat-item.active .avatar img`);
    const chatHeaderAvatarImg = document.querySelector('.chat-header .avatar img');
    
    if (activeChatItemAvatar && chatHeaderAvatarImg) {
        chatHeaderAvatarImg.src = activeChatItemAvatar.src;
    }

    // Renderiza as mensagens
    const container = document.querySelector('.message-container');
    container.innerHTML = '';
    
    contato.mensagens.forEach(msg => {
        const div = document.createElement('div');
        div.className = 'message ' + msg.tipo;
        div.innerHTML = `${msg.texto} <span class="message-time">${msg.hora}</span>`;
        container.appendChild(div);
    });

    // Rola para o final das mensagens
    container.scrollTop = container.scrollHeight;
}

document.addEventListener('DOMContentLoaded', () => {
    const chatItems = document.querySelectorAll('.chat-item');

    // Inicialização do logo (se necessário)
    const logoWhatsapp = document.querySelector('.logo-whatsapp');
    if (logoWhatsapp) {
        // Altera para a imagem local do logo
        logoWhatsapp.src = 'img/1.png';
    }

    // Adiciona o event listener de clique a cada item da lista
    chatItems.forEach((item, idx) => {
        item.addEventListener('click', () => {
            // Remove a classe 'active' do item anteriormente ativo
            const currentActive = document.querySelector('.chat-item.active');
            if (currentActive) {
                currentActive.classList.remove('active');
            }
            
            // Adiciona a classe 'active' ao item clicado
            item.classList.add('active');
            
            // Renderiza o chat correspondente
            renderChat(idx);
        });
    });

    // Renderiza o chat ativo inicialmente (João está no índice 1)
    if (chatItems.length > 1) {
        // Garante que o item 'João' (índice 1) esteja ativo e renderizado ao carregar
        chatItems.forEach(item => item.classList.remove('active'));
        chatItems[1].classList.add('active'); 
        renderChat(1);
    }
});