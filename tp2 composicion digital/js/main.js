/**
 * JS Principal - TP2 Composición Digital
 * "¿Cuánto estás cargando?"
 */

document.addEventListener('DOMContentLoaded', () => {
    initTestPage();
    initResultsPage();
    initPausePage();
    initRadioOptionListeners();
    initMobileNavbar();
    initContactForm();
});

function initMobileNavbar() {
    const navLinks = document.querySelectorAll('.nav-links-list .nav-link');
    const menuCollapse = document.getElementById('navbarResponsiveMenu');
    if (navLinks.length && menuCollapse && window.bootstrap) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                const bsCollapse = bootstrap.Collapse.getInstance(menuCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            });
        });
    }
}

/* ==========================================================================
   PÁGINA 2: LÓGICA INTERACTIVA DEL TEST
   ========================================================================== */

const testQuestions = [
    {
        q: "1. ¿Cómo te sentís la mayor parte del día?",
        options: ["Tranquilo/a", "Ansioso/a", "Cansado/a", "Irritable"],
        axis: "Presión"
    },
    {
        q: "2. Al terminar tu jornada de estudio o trabajo, ¿lográs desconectar?",
        options: ["Sí, sin dificultad", "Me cuesta dejar de pensar en lo pendiente", "Sigo chequeando mensajes o correos", "Siento culpa si descanso"],
        axis: "Presión"
    },
    {
        q: "3. ¿Con qué frecuencia sentís que el tiempo no te alcanza para todo?",
        options: ["Raras veces", "Algunos días a la semana", "Casi todos los días", "Todo el tiempo"],
        axis: "Saturación"
    },
    {
        q: "4. Cuando ves los avances o proyectos de otras personas en redes sociales:",
        options: ["Me alegro o me resulta indiferente", "A veces me pregunto si voy atrasado/a", "Siento que no hago lo suficiente", "Me genera una gran frustración"],
        axis: "Comparación"
    },
    {
        q: "5. ¿Cómo enfrentás las decisiones sobre tu futuro profesional o personal?",
        options: ["Con calma y flexibilidad", "Con dudas pero avanzando", "Con bastante parálisis por sobreanálisis", "Con miedo o angustia constante"],
        axis: "Incertidumbre"
    },
    {
        q: "6. ¿Sentís que la cantidad de tareas simultáneas supera tu energía?",
        options: ["Casi nunca", "En momentos de entregas", "Frecuentemente", "Constante sobrecarga"],
        axis: "Saturación"
    },
    {
        q: "7. ¿Qué tan seguido te exiges la perfección en lo que producís?",
        options: ["Priorizo terminar sobre ser perfecto", "Busco un buen estándar", "Me cuesta entregar si no está impecable", "La autoexigencia me agota"],
        axis: "Presión"
    },
    {
        q: "8. Cuando pensás en tus metas a mediano plazo, la emoción predominante es:",
        options: ["Entusiasmo o curiosidad", "Expectativa con cierta cautela", "Inseguridad", "Incertidumbre abrumadora"],
        axis: "Incertidumbre"
    },
    {
        q: "9. ¿Tendés a medir tu valor personal según tu rendimiento o productividad?",
        options: ["No, separo ambas cosas", "A veces influye", "Bastante a menudo", "Totalmente, si no produzco me siento mal"],
        axis: "Comparación"
    },
    {
        q: "10. ¿Experimentás cansancio mental o niebla mental durante el día?",
        options: ["Rara vez", "Solo al final del día", "A mitad de la jornada", "Desde que me despierto"],
        axis: "Saturación"
    },
    {
        q: "11. ¿Te resulta difícil pedir ayuda cuando estás desbordado/a?",
        options: ["Pido ayuda sin problemas", "Intento resolver solo/a primero", "Me cuesta admitir que no llego", "Siento que pedir ayuda es fallar"],
        axis: "Presión"
    },
    {
        q: "12. ¿Sentís que podés tolerar los imprevistos o cambios de planes?",
        options: ["Me adapto con facilidad", "Me incomoda pero me acomodo", "Me desestabiliza bastante", "Me genera bloqueo total"],
        axis: "Incertidumbre"
    }
];

let currentQuestionIndex = 0;
let userAnswers = {};

function initTestPage() {
    const questionContainer = document.getElementById('test-question-container');
    if (!questionContainer) return;

    renderCurrentQuestion();

    const btnNext = document.getElementById('btn-next-question');
    if (btnNext) {
        btnNext.addEventListener('click', (e) => {
            e.preventDefault();
            const selected = document.querySelector('input[name="test-option"]:checked');
            if (!selected) {
                // Highlight gently to pick one
                const optionsGroup = document.querySelector('.test-options-group');
                if (optionsGroup) {
                    optionsGroup.style.transform = 'translateX(4px)';
                    setTimeout(() => optionsGroup.style.transform = 'translateX(-4px)', 100);
                    setTimeout(() => optionsGroup.style.transform = 'none', 200);
                }
                return;
            }

            userAnswers[currentQuestionIndex] = selected.value;

            if (currentQuestionIndex < testQuestions.length - 1) {
                currentQuestionIndex++;
                renderCurrentQuestion();
            } else {
                // Finished test, store and redirect to resultados
                localStorage.setItem('cargando_test_completed', 'true');
                const isSubfolder = window.location.pathname.includes('/html/');
                window.location.href = isSubfolder ? 'pagina3.html' : 'html/pagina3.html';
            }
        });
    }
}

function renderCurrentQuestion() {
    const qData = testQuestions[currentQuestionIndex];
    const qText = document.getElementById('test-question-text');
    const qCounter = document.getElementById('test-question-counter');
    const progressBar = document.getElementById('test-progress-fill');
    const optionsContainer = document.getElementById('test-options-container');

    if (!qData || !qText || !optionsContainer) return;

    qText.textContent = qData.q;
    if (qCounter) {
        qCounter.textContent = `${currentQuestionIndex + 1} de ${testQuestions.length}`;
    }

    if (progressBar) {
        const percent = ((currentQuestionIndex + 1) / testQuestions.length) * 100;
        progressBar.style.width = `${percent}%`;
    }

    // Render options
    optionsContainer.innerHTML = '';
    qData.options.forEach((opt, index) => {
        const label = document.createElement('label');
        label.className = 'test-option-label';
        
        const isChecked = userAnswers[currentQuestionIndex] === opt ? 'checked' : '';
        if (isChecked) label.classList.add('selected');

        label.innerHTML = `
            <input type="radio" name="test-option" value="${opt}" id="opt-${index}" ${isChecked}>
            <span>${opt}</span>
        `;

        label.addEventListener('click', () => {
            document.querySelectorAll('.test-option-label').forEach(l => l.classList.remove('selected'));
            label.classList.add('selected');
        });

        optionsContainer.appendChild(label);
    });

    const btnNext = document.getElementById('btn-next-question');
    if (btnNext) {
        if (currentQuestionIndex === testQuestions.length - 1) {
            btnNext.innerHTML = 'Ver Resultados <i class="bi bi-arrow-right"></i>';
        } else {
            btnNext.innerHTML = 'Siguiente <i class="bi bi-arrow-right"></i>';
        }
    }
}

function initRadioOptionListeners() {
    document.querySelectorAll('.test-option-label').forEach(label => {
        label.addEventListener('click', function() {
            document.querySelectorAll('.test-option-label').forEach(l => l.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
}

/* ==========================================================================
   PÁGINA 3: ANIMACIÓN DE RESULTADOS
   ========================================================================== */

function initResultsPage() {
    const fillBars = document.querySelectorAll('.metric-progress-fill');
    if (fillBars.length === 0) return;

    fillBars.forEach(bar => {
        const targetWidth = bar.getAttribute('data-width') || '70%';
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = targetWidth;
        }, 200);
    });
}

/* ==========================================================================
   PÁGINA 4: PAUSA Y EJERCICIO DE RESPIRACIÓN GUIADA
   ========================================================================== */

function initPausePage() {
    const btnToggleBreathing = document.getElementById('btn-toggle-breathing');
    const circle = document.getElementById('breathing-circle');
    const textState = document.getElementById('breathing-state-text');
    let breathingInterval = null;
    let isRunning = false;

    if (!btnToggleBreathing || !circle) return;

    btnToggleBreathing.addEventListener('click', () => {
        if (!isRunning) {
            isRunning = true;
            btnToggleBreathing.innerHTML = '<i class="bi bi-pause-fill"></i> Detener ejercicio';
            runBreathingCycle();
            breathingInterval = setInterval(runBreathingCycle, 12000);
        } else {
            isRunning = false;
            clearInterval(breathingInterval);
            circle.className = 'breathing-circle';
            textState.textContent = 'Respira';
            btnToggleBreathing.innerHTML = '<i class="bi bi-play-fill"></i> Iniciar respiración guiada';
        }
    });

    function runBreathingCycle() {
        if (!isRunning) return;
        // Inhalar (4s)
        textState.textContent = 'Inhala...';
        circle.className = 'breathing-circle expand';
        
        setTimeout(() => {
            if (!isRunning) return;
            // Sostener (4s)
            textState.textContent = 'Sostén...';
        }, 4000);

        setTimeout(() => {
            if (!isRunning) return;
            // Exhalar (4s)
            textState.textContent = 'Exhala...';
            circle.className = 'breathing-circle contract';
        }, 8000);
    }
}

/* ==========================================================================
   VALIDACIÓN DE FORMULARIOS (BOOTSTRAP 5 + CLIENT-SIDE)
   ========================================================================== */

function initContactForm() {
    const forms = document.querySelectorAll('.needs-validation');
    if (!forms.length) return;

    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
}
