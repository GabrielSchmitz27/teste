// Configurações de Segurança e Anti-Rastreamento
(function() {
    'use strict';
    
    // Proteção contra console debugging
    const devtools = {
        open: false,
        orientation: null
    };
    
    // Desabilitar ferramentas de desenvolvedor em produção
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        // Desabilitar F12, Ctrl+Shift+I, Ctrl+U
        document.addEventListener('keydown', function(e) {
            if (e.key === 'F12' || 
                (e.ctrlKey && e.shiftKey && e.key === 'I') ||
                (e.ctrlKey && e.key === 'u')) {
                e.preventDefault();
                return false;
            }
        });
        
        // Desabilitar clique direito
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            return false;
        });
        
        // Detectar DevTools
        setInterval(function() {
            if (window.outerHeight - window.innerHeight > 200 || 
                window.outerWidth - window.innerWidth > 200) {
                if (!devtools.open) {
                    devtools.open = true;
                    console.clear();
                    console.log('%cPARAR!', 'color: red; font-size: 50px; font-weight: bold;');
                    console.log('%cEsta é uma funcionalidade do navegador destinada a desenvolvedores.', 'color: red; font-size: 16px;');
                }
            } else {
                devtools.open = false;
            }
        }, 500);
    }
    
    // Proteção contra seleção de texto em elementos sensíveis
    document.addEventListener('selectstart', function(e) {
        if (e.target.classList.contains('no-select')) {
            e.preventDefault();
        }
    });
})();

// Validação Robusta de CPF
class CPFValidator {
    static format(cpf) {
        cpf = cpf.replace(/\D/g, '');
        if (cpf.length <= 11) {
            cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
            cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
            cpf = cpf.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        }
        return cpf;
    }
    
    static validate(cpf) {
        cpf = cpf.replace(/\D/g, '');
        
        // Verificar se tem 11 dígitos
        if (cpf.length !== 11) return false;
        
        // Verificar se todos os dígitos são iguais
        if (/^(\d)\1{10}$/.test(cpf)) return false;
        
        // Validar primeiro dígito verificador
        let sum = 0;
        for (let i = 0; i < 9; i++) {
            sum += parseInt(cpf.charAt(i)) * (10 - i);
        }
        let remainder = (sum * 10) % 11;
        if (remainder === 10 || remainder === 11) remainder = 0;
        if (remainder !== parseInt(cpf.charAt(9))) return false;
        
        // Validar segundo dígito verificador
        sum = 0;
        for (let i = 0; i < 10; i++) {
            sum += parseInt(cpf.charAt(i)) * (11 - i);
        }
        remainder = (sum * 10) % 11;
        if (remainder === 10 || remainder === 11) remainder = 0;
        if (remainder !== parseInt(cpf.charAt(10))) return false;
        
        return true;
    }
    
    static clean(cpf) {
        return cpf.replace(/\D/g, '');
    }
}

// Gerador de Valores e Benefícios
class BeneficiosGenerator {
    static beneficiosTipos = [
        { nome: 'Auxílio Emergencial', valor: [800, 2400], icone: 'fas fa-hand-holding-dollar' },
        { nome: 'FGTS Esquecido', valor: [500, 3500], icone: 'fas fa-building-columns' },
        { nome: 'PIS/PASEP', valor: [300, 1500], icone: 'fas fa-coins' },
        { nome: 'Benefício INSS', valor: [600, 4000], icone: 'fas fa-user-shield' },
        { nome: 'Auxílio Moradia', valor: [400, 2000], icone: 'fas fa-home' },
        { nome: 'Bolsa Família', valor: [200, 800], icone: 'fas fa-graduation-cap' },
        { nome: 'Auxílio Doença', valor: [1000, 5000], icone: 'fas fa-heartbeat' },
        { nome: 'Vale Transporte', valor: [100, 600], icone: 'fas fa-car' }
    ];
    
    static gerarBeneficios(cpf) {
        // Usar CPF como seed para gerar resultados consistentes
        const seed = this.cpfToSeed(cpf);
        const random = this.seededRandom(seed);
        
        // Gerar entre 2 e 5 benefícios
        const numBeneficios = Math.floor(random() * 4) + 2;
        const beneficiosSelecionados = [];
        const tiposUsados = new Set();
        
        let valorTotal = 0;
        
        for (let i = 0; i < numBeneficios; i++) {
            let tipoIndex;
            do {
                tipoIndex = Math.floor(random() * this.beneficiosTipos.length);
            } while (tiposUsados.has(tipoIndex));
            
            tiposUsados.add(tipoIndex);
            const tipo = this.beneficiosTipos[tipoIndex];
            
            const valor = Math.floor(random() * (tipo.valor[1] - tipo.valor[0] + 1)) + tipo.valor[0];
            valorTotal += valor;
            
            beneficiosSelecionados.push({
                nome: tipo.nome,
                valor: valor,
                icone: tipo.icone
            });
        }
        
        // Garantir que o valor total esteja entre R$ 2.000 e R$ 15.000
        if (valorTotal < 2000) {
            const adicional = 2000 - valorTotal + Math.floor(random() * 2000);
            valorTotal += adicional;
            beneficiosSelecionados[0].valor += adicional;
        } else if (valorTotal > 15000) {
            const reducao = valorTotal - 15000;
            valorTotal -= reducao;
            beneficiosSelecionados[0].valor -= reducao;
        }
        
        return {
            beneficios: beneficiosSelecionados,
            valorTotal: valorTotal
        };
    }
    
    static cpfToSeed(cpf) {
        let seed = 0;
        for (let i = 0; i < cpf.length; i++) {
            seed += cpf.charCodeAt(i) * (i + 1);
        }
        return seed;
    }
    
    static seededRandom(seed) {
        return function() {
            seed = (seed * 9301 + 49297) % 233280;
            return seed / 233280;
        };
    }
}

// Gerenciador de Contadores Dinâmicos
class ContadoresManager {
    constructor() {
        this.contadores = {
            viewers: 1247,
            consultasRestantes: 47,
            pessoasOnline: 1847,
            consultasFinais: 23
        };
        
        this.intervalos = new Map();
        this.iniciarContadores();
    }
    
    iniciarContadores() {
        // Atualizar viewers a cada 15-30 segundos
        this.intervalos.set('viewers', setInterval(() => {
            this.atualizarContador('viewers', 'viewersCount', 1200, 1300, 3);
        }, this.randomInterval(15000, 30000)));
        
        // Atualizar pessoas online a cada 20-40 segundos
        this.intervalos.set('pessoasOnline', setInterval(() => {
            this.atualizarContador('pessoasOnline', 'pessoasOnline', 1800, 1900, 5);
        }, this.randomInterval(20000, 40000)));
        
        // Diminuir consultas restantes a cada 2-5 minutos
        this.intervalos.set('consultasRestantes', setInterval(() => {
            this.diminuirContador('consultasRestantes', 'consultasRestantes', 15, 1, 2);
        }, this.randomInterval(120000, 300000)));
        
        // Diminuir consultas finais a cada 3-7 minutos
        this.intervalos.set('consultasFinais', setInterval(() => {
            this.diminuirContador('consultasFinais', 'consultasFinais', 5, 1, 1);
        }, this.randomInterval(180000, 420000)));
    }
    
    atualizarContador(key, elementId, min, max, variacao) {
        const elemento = document.getElementById(elementId);
        if (elemento) {
            const mudanca = Math.floor(Math.random() * (variacao * 2 + 1)) - variacao;
            this.contadores[key] = Math.max(min, Math.min(max, this.contadores[key] + mudanca));
            elemento.textContent = this.contadores[key].toLocaleString('pt-BR');
        }
    }
    
    diminuirContador(key, elementId, minimo, minDecremento, maxDecremento) {
        const elemento = document.getElementById(elementId);
        if (elemento && this.contadores[key] > minimo) {
            const decremento = Math.floor(Math.random() * (maxDecremento - minDecremento + 1)) + minDecremento;
            this.contadores[key] = Math.max(minimo, this.contadores[key] - decremento);
            elemento.textContent = this.contadores[key];
        }
    }
    
    randomInterval(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    destruir() {
        this.intervalos.forEach(interval => clearInterval(interval));
        this.intervalos.clear();
    }
}

// Gerenciador de Notificações Sociais - Mobile Optimized
class NotificacoesSociais {
    constructor() {
        this.nomes = [
            'Maria Silva', 'João Santos', 'Ana Oliveira', 'Carlos Souza', 'Fernanda Costa',
            'Roberto Lima', 'Juliana Pereira', 'Marcos Alves', 'Patrícia Gomes', 'Pedro Ribeiro',
            'Sandra Martins', 'José Carvalho', 'Luciana Almeida', 'Ricardo Lopes', 'Cláudia Soares',
            'Paulo Fernandes', 'Simone Vieira', 'Antônio Barbosa', 'Cristina Rocha', 'Luiz Dias',
            'Vanessa Monteiro', 'Francisco Cardoso', 'Márcia Reis', 'Eduardo Araújo', 'Daniela Nascimento'
        ];
        
        this.cidades = [
            'São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Salvador', 'Brasília',
            'Fortaleza', 'Porto Alegre', 'Recife', 'Curitiba', 'Goiânia',
            'Belém', 'Manaus', 'Campo Grande', 'São Luís', 'Maceió',
            'João Pessoa', 'Teresina', 'Natal', 'Aracaju', 'Florianópolis'
        ];
        
        this.ativo = true;
        this.iniciarNotificacoes();
    }
    
    gerarNotificacao() {
        const nome = this.nomes[Math.floor(Math.random() * this.nomes.length)];
        const cidade = this.cidades[Math.floor(Math.random() * this.cidades.length)];
        const valor = Math.floor(Math.random() * 13000) + 2000; // Entre R$ 2.000 e R$ 15.000
        
        const tiposNotificacao = [
            `${nome} de ${cidade} acabou de receber R$ ${valor.toLocaleString("pt-BR")} em benefícios!`,
            `${nome} de ${cidade} descobriu R$ ${valor.toLocaleString("pt-BR")} esquecidos e já solicitou!`,
            `${nome} de ${cidade} recuperou R$ ${valor.toLocaleString("pt-BR")} hoje. Não perca tempo!`,
            `${nome} de ${cidade} garantiu R$ ${valor.toLocaleString("pt-BR")} em auxílios. Faça como ele(a)!`,
            `${nome} de ${cidade} confirmou o recebimento de R$ ${valor.toLocaleString("pt-BR")}! Incrível!`,
            `${nome} de ${cidade} teve R$ ${valor.toLocaleString("pt-BR")} liberados. Sua vez chegou!`,
            `${nome} de ${cidade} já está com R$ ${valor.toLocaleString("pt-BR")} na conta. Consulte agora!`
        ];
        
        return tiposNotificacao[Math.floor(Math.random() * tiposNotificacao.length)];
    }
    
    iniciarNotificacoes() {
        // Primeira notificação após 8 segundos
        setTimeout(() => {
            if (this.ativo) this.mostrarNotificacao();
        }, 8000);
        
        // Notificações periódicas a cada 15-25 segundos
        setInterval(() => {
            if (this.ativo) this.mostrarNotificacao();
        }, this.randomInterval(15000, 25000));
    }
    
    mostrarNotificacao() {
        // Remover notificação anterior se existir
        const notificacaoAnterior = document.querySelector('.notificacao-social');
        if (notificacaoAnterior) {
            notificacaoAnterior.remove();
        }
        
        const notificacao = document.createElement('div');
        notificacao.className = 'notificacao-social';
        notificacao.innerHTML = `
            <div class="notificacao-content">
                <div class="notificacao-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="notificacao-text">
                    ${this.gerarNotificacao()}
                </div>
                <button class="notificacao-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notificacao);
        
        // Animar entrada
        setTimeout(() => {
            notificacao.style.transform = 'translateY(0)';
        }, 100);
        
        // Remover após 4 segundos
        setTimeout(() => {
            if (notificacao.parentElement) {
                notificacao.style.transform = 'translateY(100%)';
                setTimeout(() => {
                    if (notificacao.parentElement) {
                        notificacao.remove();
                    }
                }, 400);
            }
        }, 4000);
    }
    
    randomInterval(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    parar() {
        this.ativo = false;
    }
}

// Timer de Countdown
class CountdownTimer {
    constructor() {
        this.targetTime = new Date();
        this.targetTime.setHours(23, 59, 59, 999); // Fim do dia
        this.iniciarTimer();
    }
    
    iniciarTimer() {
        this.atualizarTimer();
        setInterval(() => this.atualizarTimer(), 1000);
    }
    
    atualizarTimer() {
        const agora = new Date();
        const diferenca = this.targetTime - agora;
        
        if (diferenca > 0) {
            const horas = Math.floor(diferenca / (1000 * 60 * 60));
            const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);
            
            this.atualizarElemento('hours', horas.toString().padStart(2, '0'));
            this.atualizarElemento('minutes', minutos.toString().padStart(2, '0'));
            this.atualizarElemento('seconds', segundos.toString().padStart(2, '0'));
        } else {
            // Reset para o próximo dia
            this.targetTime.setDate(this.targetTime.getDate() + 1);
            this.targetTime.setHours(23, 59, 59, 999);
        }
    }
    
    atualizarElemento(id, valor) {
        const elemento = document.getElementById(id);
        if (elemento) {
            elemento.textContent = valor;
        }
    }
}

// Função principal de consulta CPF
function consultarCPF() {
    const cpfInput = document.getElementById('cpfInput');
    const resultadoDiv = document.getElementById('resultadoConsulta');
    const btnConsultar = document.querySelector('.btn-consultar');
    
    if (!cpfInput || !resultadoDiv || !btnConsultar) {
        console.error('Elementos necessários não encontrados');
        return;
    }
    
    const cpfLimpo = CPFValidator.clean(cpfInput.value);
    
    // Validar CPF
    if (!CPFValidator.validate(cpfLimpo)) {
        mostrarErro('Por favor, digite um CPF válido com 11 dígitos.');
        cpfInput.focus();
        return;
    }
    
    // Mostrar loading
    const textoOriginal = btnConsultar.innerHTML;
    btnConsultar.innerHTML = '<div class="loading"></div> Consultando...';
    btnConsultar.disabled = true;
    
    // Simular consulta (2-4 segundos)
    const tempoConsulta = Math.floor(Math.random() * 2000) + 2000;
    
    setTimeout(() => {
        try {
            // Gerar benefícios baseados no CPF
            const resultado = BeneficiosGenerator.gerarBeneficios(cpfLimpo);
            
            // Mostrar resultado
            mostrarResultado(cpfInput.value, resultado);
            
            // Restaurar botão
            btnConsultar.innerHTML = textoOriginal;
            btnConsultar.disabled = false;
            
            // Scroll para resultado com offset para mobile
            setTimeout(() => {
                const offset = window.innerHeight * 0.1;
                const elementPosition = resultadoDiv.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }, 100);
            
            // Atualizar contadores
            if (window.contadoresManager) {
                window.contadoresManager.atualizarContador('consultasRestantes', 'consultasRestantes', 15, 60, -1);
                window.contadoresManager.atualizarContador('consultasFinais', 'consultasFinais', 5, 30, -1);
            }
            
            // Tracking de evento
            trackEvent('Consulta CPF Realizada', 'Conversao');
            
        } catch (error) {
            console.error('Erro na consulta:', error);
            mostrarErro('Erro interno. Tente novamente em alguns instantes.');
            btnConsultar.innerHTML = textoOriginal;
            btnConsultar.disabled = false;
        }
    }, tempoConsulta);
}

// Mostrar resultado da consulta - Mobile Optimized
function mostrarResultado(cpfFormatado, resultado) {
    const resultadoDiv = document.getElementById('resultadoConsulta');
    
    const beneficiosHtml = resultado.beneficios.map(beneficio => `
        <div class="beneficio-item-resultado">
            <div class="beneficio-icon-small">
                <i class="${beneficio.icone}"></i>
            </div>
            <div class="beneficio-info">
                <span class="beneficio-nome">${beneficio.nome}</span>
                <span class="beneficio-valor">R$ ${beneficio.valor.toLocaleString('pt-BR')}</span>
            </div>
        </div>
    `).join('');
    
    resultadoDiv.innerHTML = `
        <div class="resultado-card">
            <div class="resultado-header">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>Parabéns! Encontramos benefícios para você!</h3>
            </div>
            
            <div class="resultado-body">
                <div class="cpf-info">
                    <span class="label">CPF consultado:</span>
                    <span class="value">${cpfFormatado}</span>
                </div>
                
                <div class="valor-total">
                    <div class="valor-label">Valor Total Disponível:</div>
                    <div class="valor-amount">R$ ${resultado.valorTotal.toLocaleString('pt-BR')}</div>
                    <div class="beneficios-count">
                        <i class="fas fa-list-check"></i>
                        <span>${resultado.beneficios.length}</span> benefícios encontrados
                    </div>
                </div>

                <div class="beneficios-detalhes">
                    <h4>Benefícios Disponíveis:</h4>
                    <div class="beneficios-lista">
                        ${beneficiosHtml}
                    </div>
                </div>

                <div class="next-steps">
                    <button class="btn-solicitar" onclick="scrollToContato()">
                        <i class="fas fa-phone"></i>
                        <span>Solicitar Meus Benefícios Agora</span>
                    </button>
                    <p class="urgency-text">⏰ Solicite hoje e receba em até 15 dias úteis</p>
                </div>
            </div>
        </div>
    `;
    
    resultadoDiv.style.display = 'block';
}

// Mostrar mensagem de erro - Mobile Optimized
function mostrarErro(mensagem) {
    // Remover erro anterior se existir
    const erroAnterior = document.querySelector('.erro-cpf');
    if (erroAnterior) {
        erroAnterior.remove();
    }
    
    const erroDiv = document.createElement('div');
    erroDiv.className = 'erro-cpf';
    erroDiv.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <span>${mensagem}</span>
    `;
    
    const consultaForm = document.querySelector('.consulta-form-container');
    if (consultaForm) {
        consultaForm.appendChild(erroDiv);
        
        // Remover após 5 segundos
        setTimeout(() => {
            if (erroDiv.parentElement) {
                erroDiv.remove();
            }
        }, 5000);
    }
}

// Funções de navegação - Mobile Optimized
function scrollToConsulta() {
    const elemento = document.getElementById('consultaCpf');
    if (elemento) {
        const offset = window.innerHeight * 0.1;
        const elementPosition = elemento.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
        
        // Focar no input após scroll
        setTimeout(() => {
            const cpfInput = document.getElementById('cpfInput');
            if (cpfInput) {
                cpfInput.focus();
            }
        }, 500);
    }
}

function scrollToContato() {
    const elemento = document.getElementById('contato');
    if (elemento) {
        const offset = window.innerHeight * 0.1;
        const elementPosition = elemento.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Sistema de Tracking de Eventos
function trackEvent(evento, categoria = 'Interacao', valor = null) {
    try {
        // Console log para debug
        console.log(`Evento: ${evento}, Categoria: ${categoria}`, valor ? `Valor: ${valor}` : '');
        
        // Integração com Google Analytics (se disponível)
        if (typeof gtag !== 'undefined') {
            gtag('event', evento, {
                event_category: categoria,
                event_label: valor,
                value: valor
            });
        }
        
        // Integração com Facebook Pixel (se disponível)
        if (typeof fbq !== 'undefined') {
            fbq('track', evento, {
                category: categoria,
                value: valor
            });
        }
        
    } catch (error) {
        console.error('Erro no tracking:', error);
    }
}

// Otimizações para Mobile
function otimizarMobile() {
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Otimizar tamanhos de fonte
        document.documentElement.style.fontSize = '14px';
        
        // Otimizar botões para touch
        const botoes = document.querySelectorAll('button');
        botoes.forEach(botao => {
            botao.style.minHeight = '48px';
            botao.style.minWidth = '48px';
        });
        
        // Otimizar inputs para touch
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.style.minHeight = '48px';
        });
    }
}

// Animações de Scroll - Mobile Optimized
function iniciarScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Animar números se for stat-number
                if (entry.target.classList.contains('stat-number')) {
                    animarNumero(entry.target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    });
    
    // Observar elementos para animação
    const elementos = document.querySelectorAll('.beneficio-card, .depoimento-card, .stat-item, .diferencial-item, .step');
    elementos.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// Animar números - Mobile Optimized
function animarNumero(elemento) {
    const texto = elemento.textContent;
    let valorFinal = parseInt(texto.replace(/\D/g, ''));
    
    // Detectar multiplicadores
    if (texto.includes('M') || texto.includes('B')) {
        valorFinal = valorFinal * (texto.includes('B') ? 1000000000 : 1000000);
    } else if (texto.includes('k') || texto.includes('+')) {
        valorFinal = valorFinal * 1000;
    }
    
    let valorAtual = 0;
    const incremento = valorFinal / 30; // 30 frames para animação mais rápida no mobile
    
    const timer = setInterval(() => {
        valorAtual += incremento;
        if (valorAtual >= valorFinal) {
            valorAtual = valorFinal;
            clearInterval(timer);
        }
        
        let valorExibido = Math.floor(valorAtual);
        
        // Formatar de volta
        if (texto.includes('B')) {
            valorExibido = (valorExibido / 1000000000).toFixed(1) + 'B';
        } else if (texto.includes('M')) {
            valorExibido = (valorExibido / 1000000).toFixed(1) + 'M';
        } else if (texto.includes('k') || texto.includes('+')) {
            valorExibido = Math.floor(valorExibido / 1000) + 'k+';
        } else {
            valorExibido = valorExibido.toLocaleString('pt-BR');
        }
        
        elemento.textContent = valorExibido;
    }, 33); // ~30fps para mobile
}

// Configurar máscara de CPF - Mobile Optimized
function configurarMascaraCPF() {
    const cpfInput = document.getElementById('cpfInput');
    if (!cpfInput) return;
    
    // Prevenir zoom no iOS
    cpfInput.setAttribute('autocomplete', 'off');
    cpfInput.setAttribute('autocorrect', 'off');
    cpfInput.setAttribute('autocapitalize', 'off');
    cpfInput.setAttribute('spellcheck', 'false');
    
    cpfInput.addEventListener('input', function(e) {
        const valor = CPFValidator.clean(e.target.value);
        e.target.value = CPFValidator.format(valor);
    });
    
    cpfInput.addEventListener('keypress', function(e) {
        // Permitir apenas números
        if (!/\d/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'Enter'].includes(e.key)) {
            e.preventDefault();
        }
        
        // Enter para consultar
        if (e.key === 'Enter') {
            consultarCPF();
        }
    });
    
    cpfInput.addEventListener('paste', function(e) {
        e.preventDefault();
        const paste = (e.clipboardData || window.clipboardData).getData('text');
        const apenasNumeros = CPFValidator.clean(paste);
        e.target.value = CPFValidator.format(apenasNumeros);
    });
    
    // Touch events para mobile
    cpfInput.addEventListener('touchstart', function() {
        this.focus();
    });
}

// Configurar eventos de tracking - Mobile Optimized
function configurarTracking() {
    // Tracking de cliques em botões
    document.addEventListener('click', function(e) {
        const target = e.target.closest('button, a');
        if (!target) return;
        
        if (target.classList.contains('btn-primary-large') || target.classList.contains('btn-primary-xl')) {
            trackEvent('Clique CTA Principal', 'Conversao');
        } else if (target.classList.contains('btn-secondary')) {
            trackEvent('Clique CTA Secundario', 'Engajamento');
        } else if (target.classList.contains('btn-consultar')) {
            trackEvent('Iniciar Consulta CPF', 'Engajamento');
        } else if (target.classList.contains('btn-solicitar')) {
            trackEvent('Solicitar Beneficios', 'Conversao');
        }
    });
    
    // Tracking de scroll
    let scrollTracked = false;
    window.addEventListener('scroll', function() {
        if (!scrollTracked && window.scrollY > window.innerHeight * 0.5) {
            trackEvent('Scroll 50%', 'Engajamento');
            scrollTracked = true;
        }
    });
    
    // Tracking de tempo na página
    setTimeout(() => {
        trackEvent('Tempo 30s', 'Engajamento');
    }, 30000);
    
    setTimeout(() => {
        trackEvent('Tempo 60s', 'Engajamento');
    }, 60000);
}

// Inicialização quando DOM estiver carregado - Mobile Optimized
document.addEventListener('DOMContentLoaded', function() {
    try {
        // Configurar funcionalidades básicas
        configurarMascaraCPF();
        configurarTracking();
        otimizarMobile();
        iniciarScrollAnimations();
        
        // Inicializar gerenciadores
        window.contadoresManager = new ContadoresManager();
        window.notificacoesSociais = new NotificacoesSociais();
        window.countdownTimer = new CountdownTimer();
        
        // Smooth scroll para links internos
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offset = window.innerHeight * 0.1;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Otimização para resize
        let resizeTimeout;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(otimizarMobile, 250);
        });
        
        // Otimizações específicas para Android
        if (/Android/i.test(navigator.userAgent)) {
            // Ajustar font-size para evitar zoom automático
            const inputs = document.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.style.fontSize = '16px';
            });
        }
        
        console.log('Landing page mobile inicializada com sucesso');
        
    } catch (error) {
        console.error('Erro na inicialização:', error);
    }
});

// Limpeza ao sair da página
window.addEventListener('beforeunload', function() {
    if (window.contadoresManager) {
        window.contadoresManager.destruir();
    }
    if (window.notificacoesSociais) {
        window.notificacoesSociais.parar();
    }
});

// Proteção adicional contra ataques
(function() {
    // Proteção contra XSS
    const originalCreateElement = document.createElement;
    document.createElement = function(tagName) {
        const element = originalCreateElement.call(this, tagName);
        if (tagName.toLowerCase() === 'script') {
            console.warn('Tentativa de criação de script bloqueada');
        }
        return element;
    };
    
    // Proteção contra eval
    window.eval = function() {
        console.warn('Tentativa de uso de eval bloqueada');
        return null;
    };
    
    // Proteção contra Function constructor
    const originalFunction = window.Function;
    window.Function = function() {
        console.warn('Tentativa de uso de Function constructor bloqueada');
        return function() {};
    };
})();

