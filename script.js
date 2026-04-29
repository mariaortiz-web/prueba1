// Preguntas del test de razas de gatos
const questions = [
    {
        text: "En una reunión social, tú prefieres:",
        answers: [
            { text: "Ser el centro de atención", points: { europeo: 0, siames: 3, persa: 0, egipcio: 0 } },
            { text: "Pasar desapercibido", points: { europeo: 0, siames: 0, persa: 3, egipcio: 0 } },
            { text: "Mezclarte naturalmente con la gente", points: { europeo: 3, siames: 0, persa: 0, egipcio: 0 } },
            { text: "Observar y estar atento a todo", points: { europeo: 0, siames: 0, persa: 0, egipcio: 3 } }
        ]
    },
    {
        text: "Tu estilo de vida ideal es:",
        answers: [
            { text: "Aventurero y activo", points: { europeo: 1, siames: 1, persa: 0, egipcio: 3 } },
            { text: "Tranquilo y confortable", points: { europeo: 0, siames: 0, persa: 3, egipcio: 0 } },
            { text: "Variable y adaptable", points: { europeo: 3, siames: 1, persa: 0, egipcio: 0 } },
            { text: "Independiente y selectivo", points: { europeo: 1, siames: 2, persa: 0, egipcio: 2 } }
        ]
    },
    {
        text: "Cuando estás con personas que amas:",
        answers: [
            { text: "Te acercas físicamente y buscas contacto", points: { europeo: 2, siames: 3, persa: 1, egipcio: 0 } },
            { text: "Disfrutas en compañía pero mantienes distancia", points: { europeo: 2, siames: 0, persa: 2, egipcio: 1 } },
            { text: "Eres muy demostrativo y expresivo", points: { europeo: 1, siames: 3, persa: 0, egipcio: 0 } },
            { text: "Eres leal pero necesitas tu espacio", points: { europeo: 0, siames: 0, persa: 1, egipcio: 3 } }
        ]
    },
    {
        text: "Tu inteligencia se caracteriza por ser:",
        answers: [
            { text: "Práctica e instintiva", points: { europeo: 3, siames: 1, persa: 0, egipcio: 1 } },
            { text: "Aguda y analítica", points: { europeo: 0, siames: 3, persa: 0, egipcio: 2 } },
            { text: "Artística y sensorial", points: { europeo: 1, siames: 1, persa: 3, egipcio: 0 } },
            { text: "Atlética y estratégica", points: { europeo: 0, siames: 1, persa: 0, egipcio: 3 } }
        ]
    },
    {
        text: "Cuando algo te desagrada, tú:",
        answers: [
            { text: "Lo expresas claramente", points: { europeo: 1, siames: 3, persa: 0, egipcio: 1 } },
            { text: "Te haces notar pero también escuchas", points: { europeo: 2, siames: 1, persa: 0, egipcio: 0 } },
            { text: "Simplemente te vas del lugar", points: { europeo: 1, siames: 0, persa: 2, egipcio: 2 } },
            { text: "Observas y actúas estratégicamente", points: { europeo: 0, siames: 1, persa: 0, egipcio: 3 } }
        ]
    },
    {
        text: "Tu relación con la belleza y la estética es:",
        answers: [
            { text: "Natural y sin complicaciones", points: { europeo: 3, siames: 1, persa: 0, egipcio: 0 } },
            { text: "Me encanta ser elegante y sofisticado", points: { europeo: 0, siames: 1, persa: 3, egipcio: 0 } },
            { text: "Prefiero lo funcional", points: { europeo: 1, siames: 0, persa: 0, egipcio: 2 } },
            { text: "Valoro la gracia y la agilidad", points: { europeo: 0, siames: 2, persa: 0, egipcio: 2 } }
        ]
    },
    {
        text: "En cuanto a cambios y adaptabilidad:",
        answers: [
            { text: "Me adapto fácilmente a casi cualquier situación", points: { europeo: 3, siames: 2, persa: 0, egipcio: 0 } },
            { text: "Prefiero la estabilidad y la rutina", points: { europeo: 0, siames: 0, persa: 3, egipcio: 0 } },
            { text: "Me gusta explorar cosas nuevas", points: { europeo: 1, siames: 2, persa: 0, egipcio: 2 } },
            { text: "Soy solo selectivo con quién me relaciono", points: { europeo: 0, siames: 1, persa: 1, egipcio: 2 } }
        ]
    },
    {
        text: "Tu nivel de independencia es:",
        answers: [
            { text: "Muy independiente, puedo hacer lo que quiera", points: { europeo: 2, siames: 1, persa: 0, egipcio: 3 } },
            { text: "Independiente pero valoro la compañía", points: { europeo: 2, siames: 2, persa: 0, egipcio: 1 } },
            { text: "Prefiero tener alguien de quién depender", points: { europeo: 0, siames: 1, persa: 3, egipcio: 0 } },
            { text: "Soy independiente emocionalmente", points: { europeo: 1, siames: 1, persa: 1, egipcio: 2 } }
        ]
    },
    {
        text: "Tu humor y forma de ser es principalmente:",
        answers: [
            { text: "Equilibrado y realista", points: { europeo: 3, siames: 0, persa: 1, egipcio: 1 } },
            { text: "Vocal y comunicativo", points: { europeo: 0, siames: 3, persa: 0, egipcio: 0 } },
            { text: "Tranquilo y sereno", points: { europeo: 0, siames: 0, persa: 3, egipcio: 0 } },
            { text: "Alerta y dinámico", points: { europeo: 1, siames: 1, persa: 0, egipcio: 3 } }
        ]
    },
    {
        text: "En cuanto a la lealtad, tú eres:",
        answers: [
            { text: "Leal con quien te lo demuestra", points: { europeo: 2, siames: 1, persa: 1, egipcio: 1 } },
            { text: "Muy leal y devotado", points: { europeo: 1, siames: 2, persa: 3, egipcio: 1 } },
            { text: "Leal solo con personas seleccionadas", points: { europeo: 0, siames: 0, persa: 1, egipcio: 3 } },
            { text: "Leal pero siempre libre", points: { europeo: 2, siames: 2, persa: 0, egipcio: 1 } }
        ]
    }
];

// Información sobre las razas de gatos
const catBreeds = {
    europeo: {
        name: "Gato Común Europeo",
        icon: "🐈",
        description: "Eres un gato común europeo. Adaptable, versátil e independiente, eres la definición de la flexibilidad felina. Con una mezcla perfecta de sociabilidad e independencia, te llevas bien en cualquier situación.",
        traits: [
            "Adaptable a cualquier ambiente",
            "Independiente pero sociable",
            "Práctico e instintivo",
            "Equilibrado y realista",
            "Versátil en tus relaciones",
            "Capaz de resolver problemas rápidamente"
        ]
    },
    siames: {
        name: "Gato Siamés",
        icon: "🤎",
        description: "Eres un gato siamés. Inteligente, vocal y demandante, posees una personalidad magnética. Te encanta la atención, eres expresivo y tienes una conexión profunda con las personas que amas.",
        traits: [
            "Inteligente y analítico",
            "Vocal y comunicativo",
            "Demandante de atención",
            "Apasionado y emocional",
            "Gran capacidad de conexión",
            "Personalidad magnética"
        ]
    },
    persa: {
        name: "Gato Persa",
        icon: "👑",
        description: "Eres un gato persa. Elegante, sereno y sofisticado, disfrutas de los placeres de la vida tranquila. Requieres de cuidado constante pero tu presencia es majestuosa y cautivadora.",
        traits: [
            "Elegante y sofisticado",
            "Tranquilo y sereno",
            "Aprecia la comodidad",
            "Requiere cuidado y atención constante",
            "Sensible y emotivo",
            "Presencia majestuosa"
        ]
    },
    egipcio: {
        name: "Gato Mau Egipcio",
        icon: "⚡",
        description: "Eres un gato Mau Egipcio. Ágil, atlético y leal con los pocos elegidos, eres dinámico y observador. Tu velocidad y estrategia te hacen especial, y tu lealtad es inquebrantable con quienes ganan tu confianza.",
        traits: [
            "Ágil y atlético",
            "Observador estratégico",
            "Selectivo en relaciones",
            "Leal inquebrantable",
            "Dinámico y enérgico",
            "Independencia emocional"
        ]
    }
};

// Variables de estado
let currentQuestion = 0;
let scores = {
    europeo: 0,
    siames: 0,
    persa: 0,
    egipcio: 0
};

// Iniciar el test
function startTest() {
    currentQuestion = 0;
    scores = {
        europeo: 0,
        siames: 0,
        persa: 0,
        egipcio: 0
    };

    document.getElementById('introScreen').classList.remove('active');
    document.getElementById('questionScreen').classList.add('active');
    document.getElementById('progressContainer').style.display = 'block';

    loadQuestion();
}

// Cargar pregunta actual
function loadQuestion() {
    const question = questions[currentQuestion];

    document.getElementById('questionText').textContent = question.text;
    document.getElementById('currentSection').textContent = `Pregunta ${currentQuestion + 1}`;

    // Limpiar opciones previas
    const likertScale = document.getElementById('likertScale');
    likertScale.innerHTML = '';

    // Crear opciones de respuesta
    question.answers.forEach((answer, index) => {
        const optionHtml = `
            <div class="likert-option">
                <input type="radio" id="option-${index}" name="answer" value="${index}" onchange="answerQuestion(${index})">
                <label for="option-${index}" class="likert-label">
                    <span class="likert-text">${answer.text}</span>
                </label>
            </div>
        `;
        likertScale.innerHTML += optionHtml;
    });

    updateProgress();
}

// Responder pregunta
function answerQuestion(index) {
    const question = questions[currentQuestion];
    const answer = question.answers[index];

    // Sumar puntos
    Object.keys(answer.points).forEach(breed => {
        scores[breed] += answer.points[breed];
    });

    // Siguiente pregunta o resultados
    currentQuestion++;

    if (currentQuestion < questions.length) {
        setTimeout(loadQuestion, 300);
    } else {
        showResults();
    }
}

// Actualizar barra de progreso
function updateProgress() {
    const progress = ((currentQuestion) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = `Pregunta ${currentQuestion + 1} de ${questions.length}`;
}

// Mostrar resultados
function showResults() {
    document.getElementById('questionScreen').classList.remove('active');
    document.getElementById('resultsScreen').classList.add('active');
    document.getElementById('progressContainer').style.display = 'none';

    // Determinar raza ganadora
    let maxScore = 0;
    let winningBreed = 'europeo';

    Object.keys(scores).forEach(breed => {
        if (scores[breed] > maxScore) {
            maxScore = scores[breed];
            winningBreed = breed;
        }
    });

    // Calcular porcentajes
    const percentages = {};
    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    Object.keys(scores).forEach(breed => {
        percentages[breed] = Math.round((scores[breed] / totalScore) * 100);
    });

    // Mostrar resultado principal
    const breed = catBreeds[winningBreed];
    const catResultHtml = `
        <div class="cat-result-icon">${breed.icon}</div>
        <h3>${breed.name}</h3>
        <p class="cat-result-description">${breed.description}</p>
        <div class="cat-result-traits">
            <h4>Características de tu raza felina:</h4>
            <ul>
                ${breed.traits.map(trait => `<li>${trait}</li>`).join('')}
            </ul>
        </div>
    `;

    document.getElementById('catResult').innerHTML = catResultHtml;

    // Mostrar otras razas
    const otherBreeds = Object.keys(scores)
        .filter(breed => breed !== winningBreed)
        .sort((a, b) => scores[b] - scores[a]);

    const similarCatsHtml = `
        <h4>También podrías ser:</h4>
        <div class="similar-cats-grid">
            ${otherBreeds.map(breed => `
                <div class="similar-cat-card">
                    <span class="similar-cat-card-icon">${catBreeds[breed].icon}</span>
                    <div class="similar-cat-card-name">${catBreeds[breed].name}</div>
                    <div class="similar-cat-card-percent">${percentages[breed]}%</div>
                </div>
            `).join('')}
        </div>
    `;

    document.getElementById('similarCats').innerHTML = similarCatsHtml;
}

// Reiniciar test
function restartTest() {
    document.getElementById('resultsScreen').classList.remove('active');
    document.getElementById('introScreen').classList.add('active');
}










