// Base de datos de palabras para el juego
const vocabularyData = [
    // Nivel 1 - Palabras básicas
    { spanish: "Casa", english: "House", options: ["House", "Home", "Building", "Room"], level: 1 },
    { spanish: "Perro", english: "Dog", options: ["Dog", "Cat", "Pet", "Animal"], level: 1 },
    { spanish: "Gato", english: "Cat", options: ["Cat", "Dog", "Pet", "Kitty"], level: 1 },
    { spanish: "Agua", english: "Water", options: ["Water", "Drink", "Liquid", "Bottle"], level: 1 },
    { spanish: "Pan", english: "Bread", options: ["Bread", "Food", "Toast", "Sandwich"], level: 1 },
    { spanish: "Libro", english: "Book", options: ["Book", "Read", "Page", "Story"], level: 1 },
    { spanish: "Coche", english: "Car", options: ["Car", "Vehicle", "Auto", "Transport"], level: 1 },
    { spanish: "Árbol", english: "Tree", options: ["Tree", "Plant", "Nature", "Green"], level: 1 },
    { spanish: "Sol", english: "Sun", options: ["Sun", "Star", "Light", "Day"], level: 1 },
    { spanish: "Luna", english: "Moon", options: ["Moon", "Night", "Sky", "Star"], level: 1 },
    
    // Nivel 2 - Palabras intermedias
    { spanish: "Computadora", english: "Computer", options: ["Computer", "Laptop", "Device", "Machine"], level: 2 },
    { spanish: "Teléfono", english: "Phone", options: ["Phone", "Mobile", "Call", "Device"], level: 2 },
    { spanish: "Restaurante", english: "Restaurant", options: ["Restaurant", "Food", "Dining", "Place"], level: 2 },
    { spanish: "Hospital", english: "Hospital", options: ["Hospital", "Medical", "Doctor", "Health"], level: 2 },
    { spanish: "Universidad", english: "University", options: ["University", "College", "School", "Education"], level: 2 },
    { spanish: "Aeropuerto", english: "Airport", options: ["Airport", "Travel", "Plane", "Flight"], level: 2 },
    { spanish: "Supermercado", english: "Supermarket", options: ["Supermarket", "Store", "Food", "Shopping"], level: 2 },
    { spanish: "Biblioteca", english: "Library", options: ["Library", "Books", "Study", "Reading"], level: 2 },
    { spanish: "Estación", english: "Station", options: ["Station", "Train", "Transport", "Platform"], level: 2 },
    { spanish: "Museo", english: "Museum", options: ["Museum", "Art", "Exhibit", "Culture"], level: 2 },
    
    // Nivel 3 - Palabras avanzadas
    { spanish: "Tecnología", english: "Technology", options: ["Technology", "Digital", "Innovation", "Science"], level: 3 },
    { spanish: "Medicina", english: "Medicine", options: ["Medicine", "Medical", "Health", "Treatment"], level: 3 },
    { spanish: "Arquitectura", english: "Architecture", options: ["Architecture", "Design", "Building", "Construction"], level: 3 },
    { spanish: "Filosofía", english: "Philosophy", options: ["Philosophy", "Thinking", "Ideas", "Wisdom"], level: 3 },
    { spanish: "Psicología", english: "Psychology", options: ["Psychology", "Mind", "Mental", "Behavior"], level: 3 },
    { spanish: "Economía", english: "Economics", options: ["Economics", "Money", "Finance", "Business"], level: 3 },
    { spanish: "Literatura", english: "Literature", options: ["Literature", "Books", "Writing", "Stories"], level: 3 },
    { spanish: "Matemáticas", english: "Mathematics", options: ["Mathematics", "Math", "Numbers", "Science"], level: 3 },
    { spanish: "Historia", english: "History", options: ["History", "Past", "Events", "Time"], level: 3 },
    { spanish: "Geografía", english: "Geography", options: ["Geography", "Earth", "Places", "World"], level: 3 }
];

// Variables del juego
let currentGame = {
    score: 0,
    level: 1,
    currentQuestion: 0,
    totalQuestions: 10,
    correctAnswers: 0,
    questions: [],
    isPaused: false
};

// Estadísticas del jugador
let playerStats = {
    bestScore: 0,
    gamesPlayed: 0,
    wordsLearned: 0,
    maxLevel: 1
};

// Cargar estadísticas guardadas
function loadStats() {
    const savedStats = localStorage.getItem('englishGameStats');
    if (savedStats) {
        playerStats = JSON.parse(savedStats);
    }
}

// Guardar estadísticas
function saveStats() {
    localStorage.setItem('englishGameStats', JSON.stringify(playerStats));
}

// Inicializar el juego
function initGame() {
    loadStats();
    updateStatsDisplay();
    showScreen('start-screen');
}

// Mostrar pantalla específica
function showScreen(screenId) {
    // Ocultar todas las pantallas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Mostrar la pantalla especificada
    document.getElementById(screenId).classList.add('active');
}

// Generar preguntas para el juego
function generateQuestions() {
    const questions = [];
    const level1Words = vocabularyData.filter(word => word.level === 1);
    const level2Words = vocabularyData.filter(word => word.level === 2);
    const level3Words = vocabularyData.filter(word => word.level === 3);
    
    // Mezclar las palabras para obtener variedad
    const shuffledLevel1 = shuffleArray([...level1Words]);
    const shuffledLevel2 = shuffleArray([...level2Words]);
    const shuffledLevel3 = shuffleArray([...level3Words]);
    
    // Generar 10 preguntas con dificultad progresiva
    for (let i = 0; i < 10; i++) {
        let wordPool;
        if (i < 4) {
            wordPool = shuffledLevel1;
        } else if (i < 7) {
            wordPool = shuffledLevel2;
        } else {
            wordPool = shuffledLevel3;
        }
        
        const question = wordPool[i % wordPool.length];
        questions.push({
            ...question,
            options: shuffleArray([...question.options])
        });
    }
    
    return questions;
}

// Función para mezclar array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Iniciar nuevo juego
function startNewGame() {
    currentGame = {
        score: 0,
        level: 1,
        currentQuestion: 0,
        totalQuestions: 10,
        correctAnswers: 0,
        questions: generateQuestions(),
        isPaused: false
    };
    
    updateGameDisplay();
    showScreen('game-screen');
    displayQuestion();
}

// Mostrar pregunta actual
function displayQuestion() {
    const question = currentGame.questions[currentGame.currentQuestion];
    
    document.getElementById('spanish-word').textContent = question.spanish;
    
    const optionButtons = document.querySelectorAll('.option-btn');
    optionButtons.forEach((button, index) => {
        button.textContent = question.options[index];
        button.className = 'option-btn';
        button.disabled = false;
    });
    
    // Ocultar feedback y botón siguiente
    document.getElementById('feedback-message').textContent = '';
    document.getElementById('feedback-message').className = 'feedback-message';
    document.getElementById('next-btn').style.display = 'none';
}

// Manejar respuesta del jugador
function handleAnswer(selectedIndex) {
    const question = currentGame.questions[currentGame.currentQuestion];
    const isCorrect = question.options[selectedIndex] === question.english;
    
    // Deshabilitar todos los botones
    const optionButtons = document.querySelectorAll('.option-btn');
    optionButtons.forEach(button => {
        button.disabled = true;
    });
    
    // Marcar respuesta correcta e incorrecta
    optionButtons.forEach((button, index) => {
        if (question.options[index] === question.english) {
            button.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            button.classList.add('incorrect');
        }
    });
    
    // Mostrar feedback
    const feedbackElement = document.getElementById('feedback-message');
    if (isCorrect) {
        feedbackElement.textContent = `¡Correcto! "${question.spanish}" = "${question.english}"`;
        feedbackElement.className = 'feedback-message correct';
        currentGame.score += 10;
        currentGame.correctAnswers++;
    } else {
        feedbackElement.textContent = `Incorrecto. La respuesta correcta es "${question.english}"`;
        feedbackElement.className = 'feedback-message incorrect';
    }
    
    // Actualizar nivel basado en la puntuación
    updateLevel();
    
    // Mostrar botón siguiente
    document.getElementById('next-btn').style.display = 'inline-block';
    
    updateGameDisplay();
}

// Actualizar nivel del jugador
function updateLevel() {
    const newLevel = Math.floor(currentGame.score / 30) + 1;
    if (newLevel > currentGame.level) {
        currentGame.level = newLevel;
        // Mostrar mensaje de subida de nivel
        const feedbackElement = document.getElementById('feedback-message');
        feedbackElement.textContent += ` ¡Subiste al nivel ${currentGame.level}!`;
    }
}

// Siguiente pregunta
function nextQuestion() {
    currentGame.currentQuestion++;
    
    if (currentGame.currentQuestion >= currentGame.totalQuestions) {
        endGame();
    } else {
        displayQuestion();
    }
}

// Finalizar juego
function endGame() {
    // Actualizar estadísticas
    playerStats.gamesPlayed++;
    playerStats.wordsLearned += currentGame.correctAnswers;
    
    if (currentGame.score > playerStats.bestScore) {
        playerStats.bestScore = currentGame.score;
    }
    
    if (currentGame.level > playerStats.maxLevel) {
        playerStats.maxLevel = currentGame.level;
    }
    
    saveStats();
    
    // Mostrar resultados
    document.getElementById('final-score').textContent = currentGame.score;
    document.getElementById('correct-answers').textContent = currentGame.correctAnswers;
    document.getElementById('final-level').textContent = currentGame.level;
    
    // Mensaje de rendimiento
    const performanceMessage = document.getElementById('performance-message');
    if (currentGame.correctAnswers >= 9) {
        performanceMessage.textContent = '¡Excelente trabajo! 🏆 Eres un maestro del inglés';
    } else if (currentGame.correctAnswers >= 7) {
        performanceMessage.textContent = '¡Muy buen trabajo! 🌟 Sigues mejorando';
    } else if (currentGame.correctAnswers >= 5) {
        performanceMessage.textContent = '¡Buen trabajo! 👍 Sigue practicando';
    } else {
        performanceMessage.textContent = '¡Sigue intentando! 💪 La práctica hace al maestro';
    }
    
    showScreen('results-screen');
}

// Actualizar display del juego
function updateGameDisplay() {
    document.getElementById('score').textContent = currentGame.score;
    document.getElementById('level').textContent = currentGame.level;
    document.getElementById('question-number').textContent = currentGame.currentQuestion + 1;
}

// Actualizar display de estadísticas
function updateStatsDisplay() {
    document.getElementById('best-score').textContent = playerStats.bestScore;
    document.getElementById('games-played').textContent = playerStats.gamesPlayed;
    document.getElementById('words-learned').textContent = playerStats.wordsLearned;
    document.getElementById('max-level').textContent = playerStats.maxLevel;
}

// Pausar juego
function pauseGame() {
    currentGame.isPaused = true;
    document.getElementById('pause-score').textContent = currentGame.score;
    document.getElementById('pause-level').textContent = currentGame.level;
    showScreen('pause-screen');
}

// Reanudar juego
function resumeGame() {
    currentGame.isPaused = false;
    showScreen('game-screen');
}

// Reiniciar juego
function restartGame() {
    startNewGame();
}

// Salir al menú principal
function quitToMenu() {
    showScreen('start-screen');
}

// Resetear estadísticas
function resetStats() {
    if (confirm('¿Estás seguro de que quieres resetear todas las estadísticas?')) {
        playerStats = {
            bestScore: 0,
            gamesPlayed: 0,
            wordsLearned: 0,
            maxLevel: 1
        };
        saveStats();
        updateStatsDisplay();
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    initGame();
    
    // Botones del menú principal
    document.getElementById('start-btn').addEventListener('click', startNewGame);
    document.getElementById('instructions-btn').addEventListener('click', () => showScreen('instructions-screen'));
    document.getElementById('stats-btn').addEventListener('click', () => {
        updateStatsDisplay();
        showScreen('stats-screen');
    });
    
    // Botones de instrucciones
    document.getElementById('back-from-instructions').addEventListener('click', () => showScreen('start-screen'));
    
    // Botones del juego
    document.getElementById('pause-btn').addEventListener('click', pauseGame);
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    
    // Opciones de respuesta
    document.querySelectorAll('.option-btn').forEach(button => {
        button.addEventListener('click', function() {
            const selectedIndex = parseInt(this.getAttribute('data-index'));
            handleAnswer(selectedIndex);
        });
    });
    
    // Botones de pausa
    document.getElementById('resume-btn').addEventListener('click', resumeGame);
    document.getElementById('restart-btn').addEventListener('click', restartGame);
    document.getElementById('quit-btn').addEventListener('click', quitToMenu);
    
    // Botones de resultados
    document.getElementById('play-again-btn').addEventListener('click', startNewGame);
    document.getElementById('back-to-menu-btn').addEventListener('click', () => showScreen('start-screen'));
    
    // Botones de estadísticas
    document.getElementById('back-from-stats').addEventListener('click', () => showScreen('start-screen'));
    document.getElementById('reset-stats-btn').addEventListener('click', resetStats);
});

// Función para agregar efectos de sonido (opcional)
function playSound(type) {
    // Aquí podrías agregar efectos de sonido
    // Por ejemplo, usando Web Audio API o archivos de audio
    console.log(`Playing ${type} sound`);
}

// Función para agregar animaciones adicionales
function addAnimation(element, animationClass) {
    element.classList.add(animationClass);
    setTimeout(() => {
        element.classList.remove(animationClass);
    }, 1000);
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        animation: slideInRight 0.5s ease-in-out;
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Agregar estilos CSS para animaciones adicionales
const additionalStyles = `
@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

.notification {
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}
`;

// Insertar estilos adicionales
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet); 