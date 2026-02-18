// --- CONFIGURAÇÕES DO EFEITO DE DIGITAÇÃO ---
// Todas as palavras no FEMININO para combinar com "Cuidamos da sua..."
const palavras = ["FAMÍLIA", "SEGURANÇA", "VIAGEM", "TRANQUILIDADE", "MANUTENÇÃO"];

// Pegando o elemento HTML onde vamos escrever
const elementoTexto = document.querySelector('.digitar-texto');

// Variáveis de controle
let indicePalavra = 0;
let indiceLetra = 0;
let estaApagando = false;
let velocidadeDigitar = 80;

// --- A FUNÇÃO QUE FAZ A MÁGICA DA DIGITAÇÃO ---
function digitar() {
    // Verifica se o elemento existe para não dar erro em outras páginas
    if (!elementoTexto) return;

    const palavraAtual = palavras[indicePalavra];

    if (estaApagando) {
        // Apagando
        elementoTexto.textContent = palavraAtual.substring(0, indiceLetra - 1);
        indiceLetra--;
        velocidadeDigitar = 40;
    } else {
        // Digitando
        elementoTexto.textContent = palavraAtual.substring(0, indiceLetra + 1);
        indiceLetra++;
        velocidadeDigitar = 80;
    }

    // Lógica de troca
    if (!estaApagando && indiceLetra === palavraAtual.length) {
        estaApagando = true;
        velocidadeDigitar = 2000; // Pausa lendo a palavra
    } else if (estaApagando && indiceLetra === 0) {
        estaApagando = false;
        indicePalavra++;
        velocidadeDigitar = 500;
        if (indicePalavra === palavras.length) {
            indicePalavra = 0;
        }
    }

    setTimeout(digitar, velocidadeDigitar);
}

// Inicia o processo quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(digitar, 1000);
});


// --- CONFIGURAÇÃO DO MODAL DE SERVIÇOS (CENTRO AUTOMOTIVO) ---
// Só roda se existir o modal na página
const modal = document.getElementById('modal-servico');

if (modal) {
    // --- DADOS DOS SERVIÇOS (Adaptado para Linha Leve) ---
    const dadosServicos = {
        'diagnostico': {
            titulo: 'Scanner Automotivo',
            descricao: 'Identificação de luzes acesas no painel (Check Engine). Leitura de falhas na injeção eletrônica e sensores básicos para seu carro não te deixar na mão.',
            img: 'https://images.pexels.com/photos/4489749/pexels-photo-4489749.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
        },
        'cambio': {
            titulo: 'Embreagem e Câmbio',
            descricao: 'Troca de kit de embreagem (disco, platô e rolamento) quando o pedal está duro ou patinando. Verificação de vazamentos e troca de óleo da caixa.',
            img: 'cambio_sv.webp'
        },
        'embreagem': {
            titulo: 'Kit de Embreagem',
            descricao: 'Serviço completo para troca de embreagem desgastada. Resolvemos problemas de marchas arranhando e perda de força nas subidas.',
            img: 'embreagem_sv.jpeg'
        },
        'alinhamento': {
            titulo: 'Suspensão e Direção',
            descricao: 'Carro batendo seco? Trocamos buchas, pivôs, terminais de direção e amortecedores. Deixamos a suspensão justa e sem barulhos.',
            img: 'alinhamento_sv.jpg'
        },
        'suspensao': {
            titulo: 'Revisão de Suspensão',
            descricao: 'Verificação completa de bandejas, molas e amortecedores. Ideal para quem roda muito em estrada de chão ou ruas esburacadas.',
            img: 'suspensao_sv.jpeg'
        },
        'freios': {
            titulo: 'Freios',
            descricao: 'Troca de pastilhas, lonas traseiras e discos. Verificação do fluido de freio e vazamentos. Segurança básica que não pode faltar.',
            img: 'https://images.pexels.com/photos/3642618/pexels-photo-3642618.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
        },
        'injecao': {
            titulo: 'Limpeza de Bicos',
            descricao: 'Limpeza de bicos injetores e corpo de borboleta. Troca de velas e cabos para melhorar o consumo e acabar com falhas na partida.',
            img: 'injecao_sv.jpg'
        },
        'correia': {
            titulo: 'Correia Dentada',
            descricao: 'Troca preventiva da correia dentada e tensor. Serviço essencial para evitar que o motor atropele válvulas e cause prejuízo grande.',
            img: 'correia_sv.jpeg'
        },
        'oleo': {
            titulo: 'Troca de Óleo e Filtro',
            descricao: 'Troca rápida de óleo do motor e filtro. Usamos o óleo especificado para seu carro (mineral, semi ou sintético) para garantir a vida útil.',
            img: 'oleo_sv.jpg'
        },
        'filtros': {
            titulo: 'Revisão de Filtros',
            descricao: 'Troca do filtro de ar do motor, combustível e filtro de cabine (ar condicionado). Melhora o desempenho e o ar que você respira.',
            img: 'filtro_sv.jpg'
        },
        'higienizacao': {
            titulo: 'Higienização Interna',
            descricao: 'Aplicação de produto para limpar os dutos do ar condicionado e troca do filtro, eliminando mau cheiro e bactérias.',
            img: 'higienizacao_sv.jpg'
        }
    };

    // Funções para abrir e fechar o modal
    window.abrirModal = function(id) {
        // Verifica se o ID passado existe na lista
        if(!dadosServicos[id]) return;

        const dados = dadosServicos[id];
        document.getElementById('modal-titulo').innerText = dados.titulo;
        document.getElementById('modal-descricao').innerText = dados.descricao;
        document.getElementById('modal-img').src = dados.img;
        
        // Efeito de entrada suave
        modal.style.display = 'flex';
        modal.style.opacity = '0';
        setTimeout(() => { modal.style.opacity = '1'; }, 10);
        
        document.body.style.overflow = 'hidden'; // Trava a rolagem
    };

    window.fecharModal = function() {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Destrava a rolagem
        }, 300); // Espera a animação de opacidade
    };

    // Fecha se clicar fora da janela (fundo escuro)
    window.onclick = function(event) {
        if (event.target == modal) {
            fecharModal();
        }
    };
}

// --- SLIDER DE FUNDO (CARROSSEL) ---
// Verifica se o slider existe na página
const track = document.querySelector('.slider-track');

if (track) {
    let slideAtual = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = slides.length;

    window.irParaSlide = function(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;

        // Move o trilho
        track.style.transform = `translateX(-${index * 100}%)`;
        
        // Atualiza as bolinhas
        dots.forEach(dot => dot.classList.remove('active'));
        if(dots[index]) dots[index].classList.add('active');

        // Reinicia o vídeo do slide atual (se tiver)
        slides.forEach(slide => {
            const video = slide.querySelector('video');
            if (video) video.pause();
        });

        const slideAtivo = slides[index];
        const videoAtivo = slideAtivo.querySelector('video');
        if (videoAtivo) {
            videoAtivo.currentTime = 0;
            videoAtivo.play();
        }

        slideAtual = index;
    }

    // Passar automático
    let intervaloSlider = setInterval(() => {
        irParaSlide(slideAtual + 1);
    }, 6000); 

    // Pausar slider ao passar o mouse nas bolinhas
    const navDots = document.querySelector('.slider-dots');
    if (navDots) {
        navDots.addEventListener('mouseenter', () => clearInterval(intervaloSlider));
        navDots.addEventListener('mouseleave', () => {
            intervaloSlider = setInterval(() => irParaSlide(slideAtual + 1), 6000);
        });
    }
}

// --- MENU MOBILE TOGGLE (Otimizado) ---
window.toggleMenu = function() {
    const menu = document.getElementById('mobileMenu');
    const btn = document.getElementById('hamburgerBtn');
    
    // Verifica se os elementos existem antes de tentar alterar classes
    if (menu && btn) {
        menu.classList.toggle('active');
        btn.classList.toggle('active');
    }
}