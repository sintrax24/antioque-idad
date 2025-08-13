// Script del Día de la Antioqueñidad - VERSIÓN INTERACTIVA COMPLETA
console.log('🎮 Iniciando script del Día de la Antioqueñidad...');

// Variables globales para el carrusel
let currentFraseIndex = 0;
let autoPlayInterval;
let isAutoPlaying = true;

// Variables globales para los juegos
const gameQuestions = {
    phrase: [
        {
            question: '¿Qué significa "¡Ey, ave María pues!"?',
            options: ['Es un saludo', 'Expresión de sorpresa', 'Despedida'],
            correct: 1,
            explanation: '¡Correcto! Es una expresión de sorpresa típicamente paisa.'
        },
        {
            question: '¿Qué significa "hacer una vaca"?',
            options: ['Comprar ganado', 'Colaborar entre varios para comprar algo', 'Ir al campo'],
            correct: 1,
            explanation: '¡Exacto! Hacer una vaca es cuando nos juntamos para colaborar económicamente.'
        },
        {
            question: '¿Cómo se dice "amigo" en paisa?',
            options: ['Parcero', 'Pana', 'Hermano'],
            correct: 0,
            explanation: '¡Muy bien! Parcero es la forma más típica de decir amigo en Antioquia.'
        },
        {
            question: '¿Qué significa "¡Qué gonorrea tan buena!"?',
            options: ['Algo malo', 'Algo excelente', 'Una pregunta'],
            correct: 1,
            explanation: '¡Perfecto! En jerga paisa significa que algo es excelente o extraordinario.'
        }
    ],
    coffee: [
        {
            question: '¿En qué región de Colombia se cultiva el mejor café?',
            options: ['Costa Caribe', 'Eje Cafetero y Antioquia', 'Amazonía'],
            correct: 1,
            explanation: '¡Perfecto! El Eje Cafetero y Antioquia son famosos mundialmente por su café de alta calidad.'
        },
        {
            question: '¿A qué altura se cultiva el mejor café?',
            options: ['Menos de 1000m', 'Entre 1200-1800m', 'Más de 2500m'],
            correct: 1,
            explanation: '¡Correcto! La altura ideal para el café de calidad está entre 1200-1800 metros.'
        },
        {
            question: '¿Cuál es el nombre del café típico antioqueño?',
            options: ['Tinto', 'Espresso', 'Cappuccino'],
            correct: 0,
            explanation: '¡Excelente! El "tinto" es como llamamos al café negro tradicional en Antioquia.'
        }
    ],
    music: [
        {
            question: '¿Qué género musical es típico de Antioquia?',
            options: ['Salsa', 'Carrilera', 'Vallenato'],
            correct: 1,
            explanation: '¡Excelente! La música carrilera o carranga es muy típica de Antioquia.'
        },
        {
            question: '¿Qué instrumento es fundamental en la música carrilera?',
            options: ['Guitarra', 'Acordeón', 'Piano'],
            correct: 1,
            explanation: '¡Correcto! El acordeón es el alma de la música carrilera antioqueña.'
        }
    ]
};

let currentGameQuestions = {
    phrase: 0,
    coffee: 0,
    music: 0
};

// FUNCIONES DEL CARRUSEL
function showFrase(index) {
    const frases = document.querySelectorAll('.frase-card');
    frases.forEach((frase, i) => {
        frase.classList.remove('active');
        if (i === index) {
            frase.classList.add('active');
        }
    });
    updateCarouselCounter();
}

function nextFrase() {
    const frases = document.querySelectorAll('.frase-card');
    currentFraseIndex = (currentFraseIndex + 1) % frases.length;
    showFrase(currentFraseIndex);
}

function previousFrase() {
    const frases = document.querySelectorAll('.frase-card');
    currentFraseIndex = (currentFraseIndex - 1 + frases.length) % frases.length;
    showFrase(currentFraseIndex);
}

function updateCarouselCounter() {
    const counter = document.getElementById('carousel-counter');
    const frases = document.querySelectorAll('.frase-card');
    if (counter) {
        counter.textContent = `${currentFraseIndex + 1} / ${frases.length}`;
    }
}

function toggleAutoPlay() {
    const btn = document.getElementById('autoPlayBtn');
    if (isAutoPlaying) {
        clearInterval(autoPlayInterval);
        btn.textContent = '▶️ Reproducir';
        isAutoPlaying = false;
    } else {
        startAutoPlay();
        btn.textContent = '⏸️ Pausar';
        isAutoPlaying = true;
    }
}

function startAutoPlay() {
    autoPlayInterval = setInterval(nextFrase, 4000);
}

// FUNCIONES DE VOTACIÓN
function voteFrase(index) {
    const frases = document.querySelectorAll('.frase-card');
    const fraseCard = frases[index];
    if (!fraseCard) return;
    
    let currentVotes = parseInt(fraseCard.dataset.votes) || 0;
    currentVotes++;
    fraseCard.dataset.votes = currentVotes;
    
    const voteCount = fraseCard.querySelector('.vote-count');
    if (voteCount) {
        voteCount.textContent = `${currentVotes} voto${currentVotes !== 1 ? 's' : ''}`;
    }
    
    const voteBtn = fraseCard.querySelector('.vote-btn');
    if (voteBtn) {
        voteBtn.classList.add('voted');
        voteBtn.textContent = '❤️ ¡Votado!';
        voteBtn.disabled = true;
    }
    
    localStorage.setItem(`frase_votes_${index}`, currentVotes);
    showNotification('¡Gracias por tu voto, parcero! 😊');
}

function loadSavedVotes() {
    const frases = document.querySelectorAll('.frase-card');
    frases.forEach((frase, index) => {
        const savedVotes = localStorage.getItem(`frase_votes_${index}`);
        if (savedVotes) {
            frase.dataset.votes = savedVotes;
            const voteCount = frase.querySelector('.vote-count');
            if (voteCount) {
                voteCount.textContent = `${savedVotes} voto${savedVotes !== '1' ? 's' : ''}`;
            }
        }
    });
}

// FUNCIONES DEL MODAL
function openModal(imageSrc, title, description = '') {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    
    if (modal && modalImage && modalTitle) {
        modalImage.src = imageSrc;
        modalTitle.textContent = title;
        if (modalDescription && description) {
            modalDescription.textContent = description;
        }
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// FUNCIONES DE LOS JUEGOS - CORREGIDAS PARA SER INTERACTIVAS
function loadGameQuestion(gameType) {
    console.log(`Cargando pregunta para juego: ${gameType}`);
    const questions = gameQuestions[gameType];
    if (!questions || questions.length === 0) {
        console.error(`No hay preguntas para el juego: ${gameType}`);
        return;
    }
    
    const currentIndex = currentGameQuestions[gameType] % questions.length;
    const question = questions[currentIndex];
    
    const questionElement = document.getElementById(`${gameType}-question`);
    const resultElement = document.getElementById(`${gameType}-result`);
    
    if (!questionElement) {
        console.error(`No se encontró el elemento pregunta para: ${gameType}`);
        return;
    }
    
    questionElement.textContent = question.question;
    
    if (resultElement) {
        resultElement.textContent = '';
        resultElement.style.color = '';
    }
    
    // Actualizar los botones con las nuevas opciones
    const gameContainer = document.getElementById(`${gameType}-game`);
    const optionsContainer = gameContainer.querySelector('.game-options');
    
    if (optionsContainer) {
        // Limpiar botones existentes
        optionsContainer.innerHTML = '';
        
        // Crear nuevos botones para cada opción
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.textContent = option;
            button.onclick = () => checkAnswer(index, gameType);
            button.className = 'game-option-btn';
            optionsContainer.appendChild(button);
        });
    }
    
    console.log(`Pregunta cargada para ${gameType}: ${question.question}`);
}

function checkAnswer(selectedIndex, gameType) {
    console.log(`Verificando respuesta ${selectedIndex} para ${gameType}`);
    
    const questions = gameQuestions[gameType];
    const currentIndex = currentGameQuestions[gameType] % questions.length;
    const question = questions[currentIndex];
    const resultElement = document.getElementById(`${gameType}-result`);
    const gameContainer = document.getElementById(`${gameType}-game`);
    const buttons = gameContainer.querySelectorAll('.game-option-btn');
    
    // Deshabilitar todos los botones
    buttons.forEach(btn => {
        btn.disabled = true;
        btn.style.opacity = '0.7';
    });
    
    // Marcar respuesta correcta e incorrecta
    buttons.forEach((btn, index) => {
        if (index === question.correct) {
            btn.style.backgroundColor = '#4CAF50';
            btn.style.color = 'white';
        } else if (index === selectedIndex && index !== question.correct) {
            btn.style.backgroundColor = '#f44336';
            btn.style.color = 'white';
        }
    });
    
    // Mostrar resultado
    if (resultElement) {
        if (selectedIndex === question.correct) {
            resultElement.innerHTML = `✅ ${question.explanation}`;
            resultElement.style.color = '#4CAF50';
            showNotification('¡Muy bien, parcero! 🎉');
        } else {
            resultElement.innerHTML = `❌ ${question.explanation}`;
            resultElement.style.color = '#f44336';
            showNotification('¡Inténtalo de nuevo! 🤔');
        }
    }
    
    // Cargar siguiente pregunta después de 3 segundos
    setTimeout(() => {
        currentGameQuestions[gameType]++;
        loadGameQuestion(gameType);
    }, 3000);
}

// FUNCIÓN DE MÚSICA - CORREGIDA
function playPaisaMusic() {
    console.log('Reproduciendo música paisa...');
    const musicControls = document.getElementById('music-controls');
    const playButton = document.querySelector('.play-button');
    
    if (musicControls) {
        musicControls.style.display = 'block';
    }
    
    if (playButton) {
        playButton.innerHTML = '🎶 <span style="animation: bounce 1s infinite;">♪</span><span style="animation: bounce 1s infinite 0.2s;">♫</span><span style="animation: bounce 1s infinite 0.4s;">♪</span> Reproduciendo...';
        playButton.disabled = true;
    }
    
    // Cargar la pregunta de música después de un momento
    setTimeout(() => {
        loadGameQuestion('music');
    }, 1000);
    
    setTimeout(() => {
        if (playButton) {
            playButton.innerHTML = '🎶 Reproducir otra vez';
            playButton.disabled = false;
        }
    }, 3000);
    
    showNotification('¡Escucha ese acordeón paisa! 🎵');
}

// SISTEMA DE NOTIFICACIONES
function showNotification(message, duration = 3000) {
    // Remover notificación anterior si existe
    const existingNotification = document.querySelector('.game-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'game-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(45deg, #4CAF50, #45a049);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        font-size: 16px;
        font-weight: bold;
        animation: slideIn 0.5s ease;
    `;
    
    // Agregar animación CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(-50%) translateY(-100px); opacity: 0; }
            to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(-50%) translateY(0); opacity: 1; }
            to { transform: translateX(-50%) translateY(-100px); opacity: 0; }
        }
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            60% { transform: translateY(-5px); }
        }
    `;
    
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.animation = 'slideOut 0.5s ease forwards';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 500);
        }
    }, duration);
}

// EFECTOS ADICIONALES
function mostrarSaludoPersonalizado() {
    const ahora = new Date();
    const hora = ahora.getHours();
    let saludo = '';
    
    if (hora >= 5 && hora < 12) {
        saludo = '¡Buenos días, parcero! ☀️';
    } else if (hora >= 12 && hora < 18) {
        saludo = '¡Buenas tardes, mi amor! 🌤️';
    } else {
        saludo = '¡Buenas noches, querido! 🌙';
    }
    
    const saludoDiv = document.createElement('div');
    saludoDiv.innerHTML = saludo + '<br><small>¡Bienvenido a la celebración del Día de la Antioqueñidad!</small>';
    saludoDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #2d5a3d, #4a7c3a);
        color: white;
        padding: 15px 20px;
        border-radius: 15px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        z-index: 9999;
        font-size: 14px;
        text-align: center;
        transform: translateX(100%);
        transition: transform 0.5s ease;
        cursor: pointer;
    `;
    
    document.body.appendChild(saludoDiv);
    
    setTimeout(() => {
        saludoDiv.style.transform = 'translateX(0)';
    }, 1000);
    
    saludoDiv.addEventListener('click', () => {
        saludoDiv.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(saludoDiv)) {
                document.body.removeChild(saludoDiv);
            }
        }, 500);
    });
    
    setTimeout(() => {
        if (document.body.contains(saludoDiv)) {
            saludoDiv.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(saludoDiv)) {
                    document.body.removeChild(saludoDiv);
                }
            }, 500);
        }
    }, 5000);
}

function createFloatingParticles() {
    const particles = ['☕', '🏔️', '🌿', '🦋', '🌸', '☁️'];
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
        particle.style.cssText = `
            position: fixed;
            left: ${Math.random() * window.innerWidth}px;
            top: ${window.innerHeight}px;
            font-size: ${Math.random() * 20 + 10}px;
            pointer-events: none;
            z-index: 1000;
            opacity: 0.7;
            transition: all 8s linear;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.style.top = '-100px';
            particle.style.opacity = '0';
            particle.style.transform = 'rotate(360deg)';
        }, 100);
        
        setTimeout(() => {
            if (document.body.contains(particle)) {
                document.body.removeChild(particle);
            }
        }, 8000);
        
    }, 3000);
}

// INICIALIZACIÓN PRINCIPAL - UNA SOLA VEZ
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎉 Iniciando página del Día de la Antioqueñidad...');
    
    // CONFIGURAR CARRUSEL
    const frases = document.querySelectorAll('.frase-card');
    if (frases.length > 0) {
        frases[0].classList.add('active');
        updateCarouselCounter();
        startAutoPlay();
    }
    
    // CARGAR VOTOS GUARDADOS
    loadSavedVotes();
    
    // INICIALIZAR JUEGOS DESPUÉS DE UN PEQUEÑO DELAY
    setTimeout(() => {
        console.log('Inicializando juegos...');
        loadGameQuestion('phrase');
        loadGameQuestion('coffee');
        // El juego de música se inicializa cuando se hace clic en "Reproducir"
    }, 1000);
    
    // CONTADOR DE VISITANTES
    let visitorCount = localStorage.getItem('visitorCount') || 0;
    visitorCount++;
    localStorage.setItem('visitorCount', visitorCount);
    
    const counter = document.createElement('div');
    counter.innerHTML = `👥 Visitante #${visitorCount}`;
    counter.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: rgba(45, 90, 61, 0.9);
        color: white;
        padding: 10px 15px;
        border-radius: 10px;
        font-size: 12px;
        z-index: 9999;
    `;
    
    document.body.appendChild(counter);
    
    console.log('✅ Página inicializada correctamente');
    showNotification('¡Bienvenido a la celebración de la Antioqueñidad! 🎉');
});

// EFECTOS ADICIONALES AL CARGAR
window.addEventListener('load', function() {
    setTimeout(mostrarSaludoPersonalizado, 1500);
    setTimeout(createFloatingParticles, 2000);
});

// EVENTOS ADICIONALES
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

console.log('🎮 Script del Día de la Antioqueñidad cargado y listo ✅');
