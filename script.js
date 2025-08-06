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
    { spanish: "Mesa", english: "Table", options: ["Table", "Desk", "Furniture", "Surface"], level: 1 },
    { spanish: "Silla", english: "Chair", options: ["Chair", "Seat", "Furniture", "Sit"], level: 1 },
    { spanish: "Puerta", english: "Door", options: ["Door", "Entrance", "Exit", "Gate"], level: 1 },
    { spanish: "Ventana", english: "Window", options: ["Window", "Glass", "View", "Opening"], level: 1 },
    { spanish: "Tierra", english: "Earth", options: ["Earth", "Ground", "Soil", "Planet"], level: 1 },
    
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
    { spanish: "Teatro", english: "Theater", options: ["Theater", "Stage", "Performance", "Show"], level: 2 },
    { spanish: "Banco", english: "Bank", options: ["Bank", "Money", "Finance", "Account"], level: 2 },
    { spanish: "Farmacia", english: "Pharmacy", options: ["Pharmacy", "Medicine", "Drugstore", "Health"], level: 2 },
    { spanish: "Gasolinera", english: "Gas Station", options: ["Gas Station", "Fuel", "Petrol", "Service"], level: 2 },
    { spanish: "Parque", english: "Park", options: ["Park", "Garden", "Recreation", "Nature"], level: 2 },
    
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
    { spanish: "Geografía", english: "Geography", options: ["Geography", "Earth", "Places", "World"], level: 3 },
    
    // Nivel 4 - Palabras expertas
    { spanish: "Antropología", english: "Anthropology", options: ["Anthropology", "Culture", "Human", "Society"], level: 4 },
    { spanish: "Sociología", english: "Sociology", options: ["Sociology", "Society", "Social", "Behavior"], level: 4 },
    { spanish: "Paleontología", english: "Paleontology", options: ["Paleontology", "Fossils", "Dinosaurs", "Ancient"], level: 4 },
    { spanish: "Astronomía", english: "Astronomy", options: ["Astronomy", "Stars", "Space", "Universe"], level: 4 },
    { spanish: "Meteorología", english: "Meteorology", options: ["Meteorology", "Weather", "Climate", "Atmosphere"], level: 4 },
    { spanish: "Oceanografía", english: "Oceanography", options: ["Oceanography", "Ocean", "Marine", "Sea"], level: 4 },
    { spanish: "Neurología", english: "Neurology", options: ["Neurology", "Brain", "Nervous", "Medical"], level: 4 },
    { spanish: "Cardiología", english: "Cardiology", options: ["Cardiology", "Heart", "Cardiac", "Medical"], level: 4 },
    { spanish: "Oncología", english: "Oncology", options: ["Oncology", "Cancer", "Tumor", "Medical"], level: 4 },
    { spanish: "Dermatología", english: "Dermatology", options: ["Dermatology", "Skin", "Dermatological", "Medical"], level: 4 },
    
    // Nivel 5 - Palabras maestras
    { spanish: "Bioquímica", english: "Biochemistry", options: ["Biochemistry", "Biology", "Chemistry", "Science"], level: 5 },
    { spanish: "Nanotecnología", english: "Nanotechnology", options: ["Nanotechnology", "Nano", "Technology", "Science"], level: 5 },
    { spanish: "Criptografía", english: "Cryptography", options: ["Cryptography", "Security", "Encryption", "Code"], level: 5 },
    { spanish: "Robótica", english: "Robotics", options: ["Robotics", "Robots", "Automation", "Technology"], level: 5 },
    { spanish: "Inteligencia Artificial", english: "Artificial Intelligence", options: ["Artificial Intelligence", "AI", "Machine Learning", "Technology"], level: 5 },
    { spanish: "Biotecnología", english: "Biotechnology", options: ["Biotechnology", "Bio", "Technology", "Science"], level: 5 },
    { spanish: "Farmacología", english: "Pharmacology", options: ["Pharmacology", "Drugs", "Medicine", "Science"], level: 5 },
    { spanish: "Inmunología", english: "Immunology", options: ["Immunology", "Immune", "System", "Medical"], level: 5 },
    { spanish: "Genética", english: "Genetics", options: ["Genetics", "Genes", "DNA", "Biology"], level: 5 },
    { spanish: "Física Cuántica", english: "Quantum Physics", options: ["Quantum Physics", "Quantum", "Physics", "Science"], level: 5 },
    
    // Nivel 6 - Palabras especializadas avanzadas
    { spanish: "Neurocirugía", english: "Neurosurgery", options: ["Neurosurgery", "Brain Surgery", "Neural", "Medical"], level: 6 },
    { spanish: "Cardiocirugía", english: "Cardiac Surgery", options: ["Cardiac Surgery", "Heart Surgery", "Cardiovascular", "Medical"], level: 6 },
    { spanish: "Transplantología", english: "Transplantology", options: ["Transplantology", "Transplant", "Organ", "Medical"], level: 6 },
    { spanish: "Radiología Intervencionista", english: "Interventional Radiology", options: ["Interventional Radiology", "Radiology", "Medical Imaging", "Procedure"], level: 6 },
    { spanish: "Oncología Molecular", english: "Molecular Oncology", options: ["Molecular Oncology", "Cancer", "Molecular", "Medical"], level: 6 },
    { spanish: "Bioinformática", english: "Bioinformatics", options: ["Bioinformatics", "Biology", "Computing", "Data"], level: 6 },
    { spanish: "Farmacogenómica", english: "Pharmacogenomics", options: ["Pharmacogenomics", "Genetics", "Drugs", "Personalized"], level: 6 },
    { spanish: "Nanomedicina", english: "Nanomedicine", options: ["Nanomedicine", "Nano", "Medicine", "Technology"], level: 6 },
    { spanish: "Telemedicina", english: "Telemedicine", options: ["Telemedicine", "Remote", "Medical", "Technology"], level: 6 },
    { spanish: "Medicina Regenerativa", english: "Regenerative Medicine", options: ["Regenerative Medicine", "Stem Cells", "Regeneration", "Medical"], level: 6 },
    
    // Nivel 7 - Palabras ultra especializadas
    { spanish: "Neurotecnología", english: "Neurotechnology", options: ["Neurotechnology", "Brain", "Technology", "Neural"], level: 7 },
    { spanish: "Criogenia", english: "Cryogenics", options: ["Cryogenics", "Freezing", "Low Temperature", "Science"], level: 7 },
    { spanish: "Plasmónica", english: "Plasmonics", options: ["Plasmonics", "Plasma", "Physics", "Nanotechnology"], level: 7 },
    { spanish: "Fotónica", english: "Photonics", options: ["Photonics", "Light", "Optics", "Technology"], level: 7 },
    { spanish: "Grafeno", english: "Graphene", options: ["Graphene", "Carbon", "Material", "Nanotechnology"], level: 7 },
    { spanish: "Computación Cuántica", english: "Quantum Computing", options: ["Quantum Computing", "Quantum", "Computing", "Technology"], level: 7 },
    { spanish: "Blockchain", english: "Blockchain", options: ["Blockchain", "Cryptocurrency", "Distributed", "Technology"], level: 7 },
    { spanish: "Machine Learning", english: "Machine Learning", options: ["Machine Learning", "AI", "Algorithm", "Computing"], level: 7 },
    { spanish: "Deep Learning", english: "Deep Learning", options: ["Deep Learning", "Neural Networks", "AI", "Computing"], level: 7 },
    { spanish: "Internet de las Cosas", english: "Internet of Things", options: ["Internet of Things", "IoT", "Connected", "Technology"], level: 7 },
    
    // Nivel 8 - Palabras de investigación avanzada
    { spanish: "Epigenética", english: "Epigenetics", options: ["Epigenetics", "Gene Expression", "DNA", "Biology"], level: 8 },
    { spanish: "Proteómica", english: "Proteomics", options: ["Proteomics", "Proteins", "Genomics", "Biology"], level: 8 },
    { spanish: "Metabolómica", english: "Metabolomics", options: ["Metabolomics", "Metabolism", "Biochemistry", "Science"], level: 8 },
    { spanish: "Transcriptómica", english: "Transcriptomics", options: ["Transcriptomics", "RNA", "Gene Expression", "Biology"], level: 8 },
    { spanish: "Genómica Comparativa", english: "Comparative Genomics", options: ["Comparative Genomics", "Genomes", "Evolution", "Biology"], level: 8 },
    { spanish: "Farmacodinámica", english: "Pharmacodynamics", options: ["Pharmacodynamics", "Drug Effects", "Pharmacology", "Medical"], level: 8 },
    { spanish: "Farmacocinética", english: "Pharmacokinetics", options: ["Pharmacokinetics", "Drug Metabolism", "Pharmacology", "Medical"], level: 8 },
    { spanish: "Terapia Génica", english: "Gene Therapy", options: ["Gene Therapy", "Genes", "Treatment", "Medical"], level: 8 },
    { spanish: "Inmunoterapia", english: "Immunotherapy", options: ["Immunotherapy", "Immune System", "Cancer", "Treatment"], level: 8 },
    { spanish: "Terapia Celular", english: "Cell Therapy", options: ["Cell Therapy", "Stem Cells", "Treatment", "Medical"], level: 8 },
    
    // Nivel 9 - Palabras de vanguardia científica
    { spanish: "CRISPR-Cas9", english: "CRISPR-Cas9", options: ["CRISPR-Cas9", "Gene Editing", "DNA", "Technology"], level: 9 },
    { spanish: "Síntesis Química", english: "Chemical Synthesis", options: ["Chemical Synthesis", "Chemistry", "Molecules", "Science"], level: 9 },
    { spanish: "Cristalografía de Rayos X", english: "X-ray Crystallography", options: ["X-ray Crystallography", "Crystals", "Structure", "Science"], level: 9 },
    { spanish: "Espectrometría de Masas", english: "Mass Spectrometry", options: ["Mass Spectrometry", "Molecules", "Analysis", "Chemistry"], level: 9 },
    { spanish: "Cromatografía Líquida", english: "Liquid Chromatography", options: ["Liquid Chromatography", "Separation", "Analysis", "Chemistry"], level: 9 },
    { spanish: "Resonancia Magnética Nuclear", english: "Nuclear Magnetic Resonance", options: ["Nuclear Magnetic Resonance", "NMR", "Spectroscopy", "Chemistry"], level: 9 },
    { spanish: "Microscopía Electrónica", english: "Electron Microscopy", options: ["Electron Microscopy", "Microscopy", "Imaging", "Science"], level: 9 },
    { spanish: "Secuenciación de ADN", english: "DNA Sequencing", options: ["DNA Sequencing", "Genomics", "DNA", "Biology"], level: 9 },
    { spanish: "Clonación Molecular", english: "Molecular Cloning", options: ["Molecular Cloning", "DNA", "Recombinant", "Biology"], level: 9 },
    { spanish: "Expresión Génica", english: "Gene Expression", options: ["Gene Expression", "Genes", "Transcription", "Biology"], level: 9 },
    
    // Nivel 10 - Palabras de investigación de élite
    { spanish: "Superconductividad", english: "Superconductivity", options: ["Superconductivity", "Physics", "Electrical", "Science"], level: 10 },
    { spanish: "Fusión Nuclear", english: "Nuclear Fusion", options: ["Nuclear Fusion", "Energy", "Plasma", "Physics"], level: 10 },
    { spanish: "Antimateria", english: "Antimatter", options: ["Antimatter", "Particles", "Physics", "Science"], level: 10 },
    { spanish: "Agujeros de Gusano", english: "Wormholes", options: ["Wormholes", "Spacetime", "Physics", "Theoretical"], level: 10 },
    { spanish: "Teoría de Cuerdas", english: "String Theory", options: ["String Theory", "Physics", "Unified", "Theoretical"], level: 10 },
    { spanish: "Computación Cuántica Topológica", english: "Topological Quantum Computing", options: ["Topological Quantum Computing", "Quantum", "Topology", "Computing"], level: 10 },
    { spanish: "Inteligencia Artificial General", english: "Artificial General Intelligence", options: ["Artificial General Intelligence", "AGI", "AI", "Computing"], level: 10 },
    { spanish: "Consciencia Artificial", english: "Artificial Consciousness", options: ["Artificial Consciousness", "AI", "Consciousness", "Philosophy"], level: 10 },
    { spanish: "Singularidad Tecnológica", english: "Technological Singularity", options: ["Technological Singularity", "AI", "Future", "Technology"], level: 10 },
    { spanish: "Transhumanismo", english: "Transhumanism", options: ["Transhumanism", "Human Enhancement", "Technology", "Philosophy"], level: 10 }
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

// Generar preguntas para el juego con dificultad progresiva
function generateQuestions() {
    const questions = [];
    
    // Combinar palabras y frases
    const allData = [...vocabularyData, ...phrasesData];
    
    // Obtener datos por nivel
    const level1Data = allData.filter(item => item.level === 1);
    const level2Data = allData.filter(item => item.level === 2);
    const level3Data = allData.filter(item => item.level === 3);
    const level4Data = allData.filter(item => item.level === 4);
    const level5Data = allData.filter(item => item.level === 5);
    const level6Data = allData.filter(item => item.level === 6);
    const level7Data = allData.filter(item => item.level === 7);
    const level8Data = allData.filter(item => item.level === 8);
    const level9Data = allData.filter(item => item.level === 9);
    const level10Data = allData.filter(item => item.level === 10);
    
    // Mezclar los datos para obtener variedad
    const shuffledLevel1 = shuffleArray([...level1Data]);
    const shuffledLevel2 = shuffleArray([...level2Data]);
    const shuffledLevel3 = shuffleArray([...level3Data]);
    const shuffledLevel4 = shuffleArray([...level4Data]);
    const shuffledLevel5 = shuffleArray([...level5Data]);
    const shuffledLevel6 = shuffleArray([...level6Data]);
    const shuffledLevel7 = shuffleArray([...level7Data]);
    const shuffledLevel8 = shuffleArray([...level8Data]);
    const shuffledLevel9 = shuffleArray([...level9Data]);
    const shuffledLevel10 = shuffleArray([...level10Data]);
    
    // Generar 10 preguntas con dificultad progresiva basada en el nivel actual
    for (let i = 0; i < 10; i++) {
        let dataPool;
        let currentLevel = currentGame.level;
        
        // Determinar qué nivel de datos usar basado en el nivel del jugador
        if (currentLevel >= 10) {
            // Nivel 10+: Usar datos de nivel 9 y 10 (principalmente frases)
            if (i < 3) {
                dataPool = shuffledLevel9;
            } else {
                dataPool = shuffledLevel10;
            }
        } else if (currentLevel >= 9) {
            // Nivel 9: Usar datos de nivel 8 y 9 (mezcla de palabras y frases)
            if (i < 4) {
                dataPool = shuffledLevel8;
            } else {
                dataPool = shuffledLevel9;
            }
        } else if (currentLevel >= 8) {
            // Nivel 8: Usar datos de nivel 7 y 8 (mezcla de palabras y frases)
            if (i < 4) {
                dataPool = shuffledLevel7;
            } else {
                dataPool = shuffledLevel8;
            }
        } else if (currentLevel >= 7) {
            // Nivel 7: Usar datos de nivel 6 y 7 (mezcla de palabras y frases)
            if (i < 4) {
                dataPool = shuffledLevel6;
            } else {
                dataPool = shuffledLevel7;
            }
        } else if (currentLevel >= 6) {
            // Nivel 6: Usar datos de nivel 5 y 6 (mezcla de palabras y frases)
            if (i < 4) {
                dataPool = shuffledLevel5;
            } else {
                dataPool = shuffledLevel6;
            }
        } else if (currentLevel >= 5) {
            // Nivel 5: Usar datos de nivel 4 y 5 (mezcla de palabras y frases)
            if (i < 4) {
                dataPool = shuffledLevel4;
            } else {
                dataPool = shuffledLevel5;
            }
        } else if (currentLevel >= 4) {
            // Nivel 4: Usar datos de nivel 3 y 4 (mezcla de palabras y frases)
            if (i < 4) {
                dataPool = shuffledLevel3;
            } else {
                dataPool = shuffledLevel4;
            }
        } else if (currentLevel >= 3) {
            // Nivel 3: Usar datos de nivel 2 y 3 (mezcla de palabras y frases)
            if (i < 4) {
                dataPool = shuffledLevel2;
            } else {
                dataPool = shuffledLevel3;
            }
        } else if (currentLevel >= 2) {
            // Nivel 2: Usar datos de nivel 1 y 2 (mezcla de palabras y frases)
            if (i < 4) {
                dataPool = shuffledLevel1;
            } else {
                dataPool = shuffledLevel2;
            }
        } else {
            // Nivel 1: Usar solo datos básicos (palabras y frases básicas)
            dataPool = shuffledLevel1;
        }
        
        const question = dataPool[i % dataPool.length];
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
    const oldLevel = currentGame.level;
    updateLevel();
    
    // Si subió de nivel, mostrar mensaje especial
    if (currentGame.level > oldLevel) {
        let difficultyMessage = "";
        if (currentGame.level >= 8) {
            difficultyMessage = " ¡NIVEL ÉLITE! Las palabras son extremadamente difíciles.";
        } else if (currentGame.level >= 6) {
            difficultyMessage = " ¡NIVEL EXPERTO! Las palabras son muy especializadas.";
        } else if (currentGame.level >= 4) {
            difficultyMessage = " ¡NIVEL AVANZADO! Las palabras son más complejas.";
        } else {
            difficultyMessage = " ¡Las palabras serán más difíciles!";
        }
        
        feedbackElement.textContent += ` ¡Subiste al nivel ${currentGame.level}!${difficultyMessage}`;
        
        // Regenerar preguntas con mayor dificultad para las siguientes preguntas
        if (currentGame.currentQuestion < currentGame.totalQuestions - 1) {
            const remainingQuestions = currentGame.totalQuestions - currentGame.currentQuestion - 1;
            const newQuestions = generateQuestions().slice(0, remainingQuestions);
            
            // Reemplazar las preguntas restantes con preguntas más difíciles
            for (let i = 0; i < newQuestions.length; i++) {
                currentGame.questions[currentGame.currentQuestion + 1 + i] = newQuestions[i];
            }
        }
    }
    
    // Mostrar botón siguiente
    document.getElementById('next-btn').style.display = 'inline-block';
    
    updateGameDisplay();
}

// Actualizar nivel del jugador
function updateLevel() {
    const newLevel = Math.floor(currentGame.score / 30) + 1;
    if (newLevel > currentGame.level) {
        currentGame.level = newLevel;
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
        if (currentGame.level >= 8) {
            performanceMessage.textContent = '¡INCREÍBLE! 🏆 Eres un GENIO del inglés - Nivel Élite alcanzado!';
        } else if (currentGame.level >= 6) {
            performanceMessage.textContent = '¡EXCELENTE! 🌟 Eres un EXPERTO del inglés - Nivel Avanzado alcanzado!';
        } else if (currentGame.level >= 4) {
            performanceMessage.textContent = '¡FANTÁSTICO! 🎯 Eres un MAESTRO del inglés - Nivel Intermedio alcanzado!';
        } else {
            performanceMessage.textContent = '¡Excelente trabajo! 🏆 Eres un maestro del inglés';
        }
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