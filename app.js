class SAEPSystem {
    constructor() {
        // System data
        this.questions = [
            {
               id: 1,
    weight: 1,
    difficulty: 0.6,
    discrimination: 1.4,
    guessing: 0.2,
    text: "Uma indústria está implementando um novo sistema de automação para otimizar o controle de sua linha de produção. A equipe de projeto deve detalhar a infraestrutura necessária para garantir a eficiência operacional e atender às normas técnicas de segurança e sustentabilidade. Identifique a alternativa que melhor descreve um componente essencial que deve ser considerado no detalhamento da infraestrutura de automação.",
    options: [
      "A ( ) Sensores de temperatura para monitoramento contínuo do ambiente do processo.",
      "B ( ) Câmeras de segurança para monitoramento da área fabril.",
      "C ( ) Um sistema de ventilação para controle da umidade do ar.",
      "D ( ) Atuadores elétricos para controle de válvulas e dispositivos de fluxo.",
      "E ( ) Sistema de iluminação LED para redução do consumo energético."
    ],
    correctIndex: 3
  },
  {
    id: 2,
    weight: 1,
    difficulty: 0.3,
    discrimination: 1.3,
    guessing: 0.2,
    text: "Durante o comissionamento de uma linha de produção automatizada, foi identificado que um dos sensores de proximidade estava apresentando leituras inconsistentes, afetando o desempenho do sistema. É necessário analisar os procedimentos de manutenção para garantir a integração adequada dos dispositivos. Identifique o procedimento mais eficaz para solucionar a inconsistência do sensor e garantir o correto funcionamento do sistema automatizado.",
    options: [
      "A ( ) Realizar a calibração do sensor de proximidade, verificando sua configuração e alinhamento.",
      "B ( ) Substituir o sensor de proximidade por um novo sem verificar as configurações.",
      "C ( ) Desconectar o sensor e ignorar sua utilização temporariamente até que um técnico chegue.",
      "D ( ) Revisar a fiação e conexões do sensor, mas não realizar a calibração.",
      "E ( ) Reinicializar todo o sistema de controle para resolver o problema do sensor."
    ],
    correctIndex: 0
  },
  {
    id: 3,
    weight: 1,
    difficulty: 0.8,
    discrimination: 1.6,
    guessing: 0.2,
    text: "Um sistema de controle de temperatura para um forno industrial requer a instalação de um circuito eletrônico que utilize um microcontrolador para regular a potência de aquecimento com base na leitura de um sensor de temperatura. O circuito deve ser projetado para operar em corrente alternada (CA) e garantir a precisão da temperatura dentro de uma faixa pré-definida. Calcule o valor da resistência R necessária para limitar a corrente em um circuito de aquecimento resistivo alimentado por uma tensão alternada de 220V RMS, considerando uma potência de aquecimento de 1000W e uma tolerância de 5%.",
    options: [
      "A ( ) 48,4 Ω",
      "B ( ) 46,2 Ω",
      "C ( ) 40,0 Ω",
      "D ( ) 50,0 Ω",
      "E ( ) 44,0 Ω"
    ],
    correctIndex: 0
  },
  {
    id: 4,
    weight: 1,
    difficulty: 0.4,
    discrimination: 1.4,
    guessing: 0.2,
    text: "Uma empresa de automação industrial está iniciando a instalação de um novo sistema de controle em um ambiente que apresenta diversas características, incluindo áreas de risco e diferentes tipos de equipamentos. As normas técnicas específicas para segurança e instalação devem ser rigorosamente seguidas para garantir a integridade dos trabalhadores e a eficiência do sistema. Identifique a norma técnica mais relevante a ser considerada para garantir a segurança e a adequação do ambiente de instalação do sistema automatizado.",
    options: [
      "A ( ) NR 10 - Segurança em Instalações e Serviços em Eletricidade",
      "B ( ) NR 12 - Segurança no Trabalho em Máquinas e Equipamentos",
      "C ( ) NR 35 - Trabalho em Altura",
      "D ( ) NR 26 - Sinalização de Segurança",
      "E ( ) NR 06 - Equipamento de Proteção Individual"
    ],
    correctIndex: 0
  },
  {
    id: 5,
    weight: 1,
    difficulty: 0.5,
    discrimination: 1.5,
    guessing: 0.2,
    text: "Uma linha de produção automatizada utiliza o protocolo Modbus TCP para comunicação entre um CLP (Controlador Lógico Programável) e diversos sensores e atuadores. O sistema apresenta instabilidade na aquisição de dados de um sensor de temperatura crítico para o processo. Analise a situação e identifique a sequência de ações mais adequada para diagnosticar e solucionar a instabilidade na aquisição de dados do sensor de temperatura, considerando os protocolos de redes industriais.",
    options: [
      "A ( ) Verificar a configuração IP do sensor, testar a comunicação com o sensor diretamente via ferramenta de diagnóstico Modbus TCP, analisar logs do CLP para identificar erros de comunicação, e, se necessário, reconfigurar o sensor e o CLP.",
      "B ( ) Substituir o sensor de temperatura por um novo, assumindo que o problema é com o hardware do sensor.",
      "C ( ) Verificar apenas os logs do CLP, ignorando a possibilidade de problemas na configuração do sensor ou na rede.",
      "D ( ) Reinstalar o sistema operacional do CLP, como uma solução genérica para o problema de comunicação.",
      "E ( ) Desconectar todos os dispositivos da rede e reconectá-los um por vez."
    ],
    correctIndex: 0
  },
  {
    id: 6,
    weight: 1,
    difficulty: 0.2,
    discrimination: 1.3,
    guessing: 0.2,
    text: "Em uma indústria química, a equipe de manutenção precisa substituir um sensor de temperatura que apresentou falha. O sensor deve ser instalado de acordo com as normas técnicas de segurança e qualidade para garantir a precisão na medição e controle do processo. Identifique as etapas essenciais que devem ser seguidas para a instalação correta do sensor de temperatura.",
    options: [
      "A ( ) Verificar a compatibilidade do sensor com o sistema existente e realizar a calibração antes da instalação.",
      "B ( ) Instalar o sensor sem a necessidade de verificar as especificações do fabricante, pois todos os sensores são intercambiáveis.",
      "C ( ) Realizar a instalação do sensor e, após a instalação, verificar se a medição está dentro dos padrões esperados, sem necessidade de calibração.",
      "D ( ) Instalar o sensor em qualquer posição, desde que esteja conectado ao sistema elétrico.",
      "E ( ) Trocar o sensor por um modelo mais moderno sem verificar compatibilidade."
    ],
    correctIndex: 0
  },
  {
    id: 7,
    weight: 1,
    difficulty: 0.7,
    discrimination: 1.6,
    guessing: 0.2,
    text: "Um técnico em automação industrial está realizando a parametrização de um inversor de frequência para um motor elétrico em uma linha de produção. Ele deve considerar as especificações do motor e as necessidades do processo para garantir um funcionamento eficiente e seguro. Identifique a configuração que deve ser realizada no inversor de frequência para otimizar o acionamento do motor elétrico na linha de produção.",
    options: [
      "A ( ) Configurar a frequência máxima de operação do motor de acordo com a tensão nominal.",
      "B ( ) Definir a rampa de aceleração e desaceleração como zero para maximizar a eficiência.",
      "C ( ) Ajustar a proteção contra sobrecarga do motor para um valor baixo, visando maior segurança.",
      "D ( ) Configurar a curva de torque do motor como constante para todas as aplicações.",
      "E ( ) Programar apenas a frequência mínima sem considerar outros parâmetros."
    ],
    correctIndex: 0
  },
  {
    id: 8,
    weight: 1,
    difficulty: 0.6,
    discrimination: 1.4,
    guessing: 0.2,
    text: "Em uma indústria que utiliza acionamento eletrônico de motores, foi solicitado a você que realize a parametrização de um inversor de frequência para otimizar o controle de um motor que opera em um processo de automação. É essencial que a configuração atenda às normas técnicas e de segurança estabelecidas na empresa. Identifique a configuração correta que deve ser aplicada no inversor de frequência para garantir o funcionamento adequado do motor no processo automatizado.",
    options: [
      "A ( ) Definir a frequência máxima do motor igual a 60 Hz.",
      "B ( ) Programar a rampa de aceleração para 10 segundos.",
      "C ( ) Configurar o controle de torque do motor para um valor padrão sem ajustes.",
      "D ( ) Ajustar a frequência de operação de acordo com a curva de carga do motor.",
      "E ( ) Manter todas as configurações de fábrica do inversor."
    ],
    correctIndex: 3
  },
  {
    id: 9,
    weight: 1,
    difficulty: 0.4,
    discrimination: 1.3,
    guessing: 0.2,
    text: "Um engenheiro de automação está projetando um sistema de controle para uma linha de montagem que utiliza um CLP para acionar diversos atuadores. Ele precisa analisar o diagrama de circuito elétrico para garantir que todos os componentes interajam corretamente e que o sistema funcione de acordo com as normas de segurança. Identifique a função de um relé de segurança no circuito apresentado.",
    options: [
      "A ( ) O relé de segurança atua como um dispositivo de proteção, interrompendo a alimentação elétrica em caso de falha, garantindo a segurança do sistema.",
      "B ( ) O relé de segurança serve para amplificar o sinal de controle enviado pelo CLP, aumentando a potência do circuito.",
      "C ( ) O relé de segurança é utilizado apenas para monitorar a temperatura dos componentes do circuito, evitando superaquecimento.",
      "D ( ) O relé de segurança serve para realizar a programação do CLP, definindo as sequências de operação do sistema.",
      "E ( ) O relé de segurança funciona apenas como indicador luminoso do status do sistema."
    ],
    correctIndex: 0
  },
  {
    id: 10,
    weight: 1,
    difficulty: 0.5,
    discrimination: 1.4,
    guessing: 0.2,
    text: "Uma indústria de automação deseja implementar um sistema de controle para uma linha de montagem que utiliza CLPs para gerenciar sensores e atuadores. É necessário dimensionar os componentes adequados para garantir a eficiência e a segurança do processo. Identifique o componente mais crítico que deve ser dimensionado para garantir a comunicação eficaz entre o CLP e os atuadores na linha de montagem.",
    options: [
      "A ( ) A escolha de uma fonte de alimentação adequada para o CLP.",
      "B ( ) A seleção de um protocolo de comunicação compatível.",
      "C ( ) A utilização de sensores de proximidade para detectar a posição dos atuadores.",
      "D ( ) A definição da quantidade de atuadores a serem utilizados.",
      "E ( ) A instalação de um sistema de refrigeração para os componentes."
    ],
    correctIndex: 1
  }
];


        this.performanceLevels = {
            "Insuficiente": { min: 0, max: 350, description: "O aluno não demonstra domínio esperado das competências técnicas" },
            "Intermediário": { min: 350, max: 450, description: "O aluno atende parcialmente às competências esperadas" },
            "Adequado": { min: 450, max: 650, description: "O aluno demonstra domínio técnico adequado" },
            "Avançado": { min: 650, max: 1000, description: "O aluno supera expectativas e demonstra excelência técnica" }
        };

        // State management
        this.currentQuestionIndex = 0;
        this.answers = new Array(this.questions.length).fill(null);
        this.studentData = {};
        this.examStartTime = null;
        this.questionStartTime = null;
        this.timer = null;
        this.results = {};

        this.init();
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupEventListeners();
                this.showTab('identificacao');
            });
        } else {
            this.setupEventListeners();
            this.showTab('identificacao');
        }
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Tab navigation
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                console.log('Tab clicked:', btn.dataset.tab);
                if (!btn.classList.contains('disabled')) {
                    this.showTab(btn.dataset.tab);
                }
            });
        });

        // Identification form
        const identForm = document.getElementById('identificationForm');
        if (identForm) {
            identForm.addEventListener('submit', (e) => {
                console.log('Form submitted');
                e.preventDefault();
                this.handleIdentificationSubmit();
            });
        }

        // Exam navigation
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const finishBtn = document.getElementById('finishBtn');
        
        if (prevBtn) prevBtn.addEventListener('click', () => this.goToPreviousQuestion());
        if (nextBtn) nextBtn.addEventListener('click', () => this.goToNextQuestion());
        if (finishBtn) finishBtn.addEventListener('click', () => this.finishExam());

        // Report generation
        const pdfBtn = document.getElementById('generatePdfBtn');
        const driveBtn = document.getElementById('saveToGoogleDriveBtn');
        
        if (pdfBtn) pdfBtn.addEventListener('click', () => this.generatePDF());
        if (driveBtn) driveBtn.addEventListener('click', () => this.authenticateGoogleDrive());
        
        console.log('Event listeners set up complete');
    }

    showTab(tabName) {
        console.log('Showing tab:', tabName);
        
        // Hide all tabs
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach(tab => {
            tab.classList.remove('active');
        });
        
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.classList.remove('active');
        });

        // Show selected tab
        const selectedTab = document.getElementById(tabName);
        const selectedBtn = document.querySelector(`[data-tab="${tabName}"]`);
        
        if (selectedTab) selectedTab.classList.add('active');
        if (selectedBtn) selectedBtn.classList.add('active');
    }

    handleIdentificationSubmit() {
        console.log('Handling identification submit');
        
        // Get form values directly from elements
        const nome = document.getElementById('nomeAluno').value.trim();
        const matricula = document.getElementById('matricula').value.trim();
        const curso = document.getElementById('curso').value;
        const turma = document.getElementById('turma').value.trim();

        // Validate required fields
        if (!nome || !matricula || !curso || !turma) {
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }

        this.studentData = {
            nome: nome,
            matricula: matricula,
            curso: curso,
            turma: turma
        };

        console.log('Student data:', this.studentData);

        // Enable exam tab
        const provaTab = document.getElementById('provaTab');
        if (provaTab) {
            provaTab.classList.remove('disabled');
        }
        
        // Initialize exam
        this.initializeExam();
        this.showTab('prova');
    }

    initializeExam() {
        console.log('Initializing exam');
        this.examStartTime = new Date();
        this.currentQuestionIndex = 0;
        this.answers = new Array(this.questions.length).fill(null);
        
        this.displayQuestion();
        this.startQuestionTimer();
        this.updateProgress();
        this.updateNavigationButtons();
        
        // Show timer
        const timerContainer = document.getElementById('timerContainer');
        if (timerContainer) {
            timerContainer.style.display = 'block';
        }
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        const container = document.getElementById('questionContainer');
        
        if (!container || !question) {
            console.error('Question container or question not found');
            return;
        }
        
        container.innerHTML = `
            <div class="question-text">
                <strong>Questão ${this.currentQuestionIndex + 1}:</strong><br>
                ${question.text}
            </div>
            <div class="options-list">
                ${question.options.map((option, index) => `
                    <div class="option-item ${this.answers[this.currentQuestionIndex] === index ? 'selected' : ''}" 
                         data-index="${index}">
                        ${option}
                    </div>
                `).join('')}
            </div>
        `;

        // Add event listeners to options
        const optionItems = container.querySelectorAll('.option-item');
        optionItems.forEach(option => {
            option.addEventListener('click', (e) => {
                // Remove previous selection
                optionItems.forEach(opt => opt.classList.remove('selected'));
                // Add selection to clicked option
                option.classList.add('selected');
                // Store answer
                this.answers[this.currentQuestionIndex] = parseInt(option.dataset.index);
                
                console.log('Answer selected:', this.answers[this.currentQuestionIndex]);
                
                // Enable next button
                const nextBtn = document.getElementById('nextBtn');
                if (nextBtn) nextBtn.disabled = false;
            });
        });

        // Update question counter
        const currentQuestion = document.getElementById('currentQuestion');
        const totalQuestions = document.getElementById('totalQuestions');
        if (currentQuestion) currentQuestion.textContent = this.currentQuestionIndex + 1;
        if (totalQuestions) totalQuestions.textContent = this.questions.length;
    }

    startQuestionTimer() {
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        this.questionStartTime = new Date();
        let timeLeft = 180; // 3 minutes per question
        
        const updateTimer = () => {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            const timerDisplay = document.getElementById('timerDisplay');
            if (timerDisplay) {
                timerDisplay.textContent = 
                    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
            
            if (timeLeft <= 0) {
                this.goToNextQuestion();
                return;
            }
            
            timeLeft--;
        };

        updateTimer();
        this.timer = setInterval(updateTimer, 1000);
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            progressFill.style.width = `${progress}%`;
        }
    }

    goToPreviousQuestion() {
        if (this.currentQuestionIndex > 0) {
            clearInterval(this.timer);
            this.currentQuestionIndex--;
            this.displayQuestion();
            this.startQuestionTimer();
            this.updateProgress();
            this.updateNavigationButtons();
        }
    }

    goToNextQuestion() {
        clearInterval(this.timer);
        
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
            this.startQuestionTimer();
            this.updateProgress();
            this.updateNavigationButtons();
        } else {
            this.finishExam();
        }
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const finishBtn = document.getElementById('finishBtn');

        if (prevBtn) prevBtn.disabled = this.currentQuestionIndex === 0;
        
        if (this.currentQuestionIndex === this.questions.length - 1) {
            if (nextBtn) nextBtn.style.display = 'none';
            if (finishBtn) finishBtn.style.display = 'inline-flex';
        } else {
            if (nextBtn) nextBtn.style.display = 'inline-flex';
            if (finishBtn) finishBtn.style.display = 'none';
        }
    }

    finishExam() {
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        const timerContainer = document.getElementById('timerContainer');
        if (timerContainer) {
            timerContainer.style.display = 'none';
        }
        
        // Calculate results
        this.calculateResults();
        
        // Enable results and reports tabs
        const resultadosTab = document.getElementById('resultadosTab');
        const relatoriosTab = document.getElementById('relatoriosTab');
        if (resultadosTab) resultadosTab.classList.remove('disabled');
        if (relatoriosTab) relatoriosTab.classList.remove('disabled');
        
        // Show results
        this.displayResults();
        this.showTab('resultados');
    }

    calculateResults() {
        console.log('Calculating results...');
        
        // TRI calculation using 3-parameter logistic model
        const theta = this.estimateAbility();
        const triScore = Math.round(500 + 100 * theta); // Convert to SAEP scale
        
        // Performance analysis
        const correctAnswers = this.answers.reduce((count, answer, index) => {
            return count + (answer === this.questions[index].correctIndex ? 1 : 0);
        }, 0);

        const coherenceIndex = this.calculateCoherenceIndex();
        const performanceLevel = this.getPerformanceLevel(triScore);

        this.results = {
            triScore,
            theta,
            correctAnswers,
            totalQuestions: this.questions.length,
            coherenceIndex,
            performanceLevel,
            recommendations: this.generateRecommendations(correctAnswers, coherenceIndex)
        };
        
        console.log('Results calculated:', this.results);
    }

    estimateAbility() {
        // Newton-Raphson method for maximum likelihood estimation
        let theta = 0; // Initial estimate
        const maxIterations = 20;
        const tolerance = 0.001;

        for (let iter = 0; iter < maxIterations; iter++) {
            let firstDerivative = 0;
            let secondDerivative = 0;

            for (let i = 0; i < this.questions.length; i++) {
                const question = this.questions[i];
                const response = this.answers[i] === question.correctIndex ? 1 : 0;
                
                const probability = this.calculateProbability(theta, question.discrimination, question.difficulty, question.guessing);
                
                // First derivative (score function)
                const qi = 1 - probability;
                if (probability > 0 && qi > 0) {
                    firstDerivative += question.discrimination * ((response - probability) / (probability * qi));
                    
                    // Second derivative (information function)
                    secondDerivative -= question.discrimination * question.discrimination * 
                        ((probability * qi) / Math.pow(probability * qi, 2));
                }
            }

            if (Math.abs(secondDerivative) < 0.0001) break;

            // Newton-Raphson update
            const newTheta = theta - (firstDerivative / secondDerivative);
            
            if (Math.abs(newTheta - theta) < tolerance) {
                return newTheta;
            }
            
            theta = newTheta;
        }

        return theta;
    }

    calculateProbability(theta, a, b, c) {
        // 3-parameter logistic model: P(θ) = c + (1-c) * e^(a*(θ-b)) / (1 + e^(a*(θ-b)))
        const exponent = a * (theta - b);
        const exponential = Math.exp(Math.max(-10, Math.min(10, exponent))); // Prevent overflow
        return c + (1 - c) * (exponential / (1 + exponential));
    }

    calculateCoherenceIndex() {
        // Analyze coherence by checking if easier questions are answered correctly
        let coherentAnswers = 0;
        let totalComparisons = 0;

        for (let i = 0; i < this.questions.length; i++) {
            for (let j = i + 1; j < this.questions.length; j++) {
                const q1 = this.questions[i];
                const q2 = this.questions[j];
                
                if (q1.difficulty < q2.difficulty) { // q1 is easier
                    totalComparisons++;
                    const a1 = this.answers[i] === q1.correctIndex ? 1 : 0;
                    const a2 = this.answers[j] === q2.correctIndex ? 1 : 0;
                    
                    if (a1 >= a2) { // Expected pattern: easier question score >= harder question score
                        coherentAnswers++;
                    }
                }
            }
        }

        return totalComparisons > 0 ? Math.round((coherentAnswers / totalComparisons) * 100) : 100;
    }

    getPerformanceLevel(score) {
        for (const [level, range] of Object.entries(this.performanceLevels)) {
            if (score >= range.min && score <= range.max) {
                return { name: level, ...range };
            }
        }
        return { name: 'Indefinido', min: 0, max: 0, description: 'Nível não identificado' };
    }

    generateRecommendations(correctAnswers, coherenceIndex) {
        const recommendations = [];

        // Performance-based recommendations
        if (correctAnswers < 5) {
            recommendations.push({
                category: 'Revisão Fundamental',
                text: 'Recomenda-se revisar os conceitos básicos de automação industrial, especialmente sistemas de controle com CLP e integração de sensores.'
            });
        }

        if (correctAnswers >= 5 && correctAnswers < 7) {
            recommendations.push({
                category: 'Aprofundamento',
                text: 'Concentre-se no estudo de lógicas de controle mais complexas e sistemas de segurança industrial.'
            });
        }

        if (correctAnswers >= 7) {
            recommendations.push({
                category: 'Excelência',
                text: 'Parabéns! Continue aprimorando seus conhecimentos em automação avançada e sistemas industriais integrados.'
            });
        }

        // Coherence-based recommendations
        if (coherenceIndex < 70) {
            recommendations.push({
                category: 'Estratégia de Resposta',
                text: 'Analise cuidadosamente cada questão antes de responder. Evite respostas por eliminação ou tentativa.'
            });
        }

        // Topic-specific recommendations based on wrong answers
        const difficultQuestions = this.answers.map((answer, index) => {
            return answer !== this.questions[index].correctIndex ? index : null;
        }).filter(index => index !== null);

        if (difficultQuestions.length > 0) {
            recommendations.push({
                category: 'Tópicos para Reforço',
                text: 'Foque especialmente em: sistemas de segurança industrial, programação de CLPs e integração de sensores digitais.'
            });
        }

        return recommendations;
    }

    displayResults() {
        console.log('Displaying results...');
        
        // Display student info
        const studentInfo = document.getElementById('studentInfo');
        if (studentInfo) {
            studentInfo.innerHTML = `
                <div><strong>Nome:</strong> ${this.studentData.nome}</div>
                <div><strong>Matrícula:</strong> ${this.studentData.matricula}</div>
                <div><strong>Curso:</strong> ${this.studentData.curso}</div>
                <div><strong>Turma:</strong> ${this.studentData.turma}</div>
            `;
        }

        // Display TRI score and performance level
        const triScore = document.getElementById('triScore');
        if (triScore) triScore.textContent = this.results.triScore;
        
        const levelElement = document.getElementById('performanceLevel');
        if (levelElement) {
            levelElement.textContent = this.results.performanceLevel.name;
            levelElement.className = `performance-level level-${this.results.performanceLevel.name.toLowerCase()}`;
        }

        // Display performance stats
        const correctAnswers = document.getElementById('correctAnswers');
        if (correctAnswers) {
            correctAnswers.textContent = `${this.results.correctAnswers}/${this.results.totalQuestions}`;
        }
        
        const coherenceIndex = document.getElementById('coherenceIndex');
        if (coherenceIndex) {
            coherenceIndex.textContent = `${this.results.coherenceIndex}%`;
        }

        // Display coherence analysis
        this.displayCoherenceAnalysis();
        
        // Display recommendations
        this.displayRecommendations();
        
        // Create difficulty chart
        this.createDifficultyChart();
    }

    displayCoherenceAnalysis() {
        const container = document.getElementById('coherenceAnalysis');
        if (!container) return;
        
        const analysis = this.analyzeQuestionsByDifficulty();
        
        container.innerHTML = `
            <div class="coherence-item">
                <span>Questões Fáceis:</span>
                <span>${analysis.easy.correct}/${analysis.easy.total}</span>
            </div>
            <div class="coherence-item">
                <span>Questões Médias:</span>
                <span>${analysis.medium.correct}/${analysis.medium.total}</span>
            </div>
            <div class="coherence-item">
                <span>Questões Difíceis:</span>
                <span>${analysis.hard.correct}/${analysis.hard.total}</span>
            </div>
        `;
    }

    analyzeQuestionsByDifficulty() {
        const easy = { correct: 0, total: 0 };
        const medium = { correct: 0, total: 0 };
        const hard = { correct: 0, total: 0 };

        this.questions.forEach((question, index) => {
            const isCorrect = this.answers[index] === question.correctIndex;
            
            if (question.difficulty <= -0.3) {
                easy.total++;
                if (isCorrect) easy.correct++;
            } else if (question.difficulty <= 0.3) {
                medium.total++;
                if (isCorrect) medium.correct++;
            } else {
                hard.total++;
                if (isCorrect) hard.correct++;
            }
        });

        return { easy, medium, hard };
    }

    displayRecommendations() {
        const container = document.getElementById('recommendationsList');
        if (!container) return;
        
        container.innerHTML = this.results.recommendations.map(rec => `
            <div class="recommendation-item">
                <div class="recommendation-category">${rec.category}</div>
                <div class="recommendation-text">${rec.text}</div>
            </div>
        `).join('');
    }

    createDifficultyChart() {
        const canvas = document.getElementById('difficultyChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const analysis = this.analyzeQuestionsByDifficulty();
        
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Fáceis', 'Médias', 'Difíceis'],
                datasets: [{
                    label: 'Acertos',
                    data: [analysis.easy.correct, analysis.medium.correct, analysis.hard.correct],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C']
                }, {
                    label: 'Total',
                    data: [analysis.easy.total, analysis.medium.total, analysis.hard.total],
                    backgroundColor: ['#ECEBD5', '#ECEBD5', '#ECEBD5']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: Math.max(analysis.easy.total, analysis.medium.total, analysis.hard.total)
                    }
                }
            }
        });
    }

    generatePDF() {
        if (!window.jspdf || !this.results) {
            alert('PDF não pode ser gerado. Verifique se a prova foi concluída.');
            return;
        }
        
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Header
        doc.setFontSize(20);
        doc.setTextColor(0, 102, 204); // SENAI blue
        doc.text('SENAI - SAEP', 20, 20);
        
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text('Sistema de Avaliação da Educação Profissional', 20, 30);
        
        // Student info
        doc.setFontSize(12);
        doc.text(`Nome: ${this.studentData.nome}`, 20, 50);
        doc.text(`Matrícula: ${this.studentData.matricula}`, 20, 60);
        doc.text(`Curso: ${this.studentData.curso}`, 20, 70);
        doc.text(`Turma: ${this.studentData.turma}`, 20, 80);
        
        // Results
        doc.setFontSize(16);
        doc.setTextColor(0, 102, 204);
        doc.text('Resultados da Avaliação', 20, 100);
        
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text(`Nota TRI: ${this.results.triScore}`, 20, 120);
        doc.text(`Nível de Desempenho: ${this.results.performanceLevel.name}`, 20, 130);
        doc.text(`Acertos: ${this.results.correctAnswers}/${this.results.totalQuestions}`, 20, 140);
        doc.text(`Índice de Coerência: ${this.results.coherenceIndex}%`, 20, 150);
        
        // Performance description
        doc.text('Descrição do Nível:', 20, 170);
        const description = doc.splitTextToSize(this.results.performanceLevel.description, 170);
        doc.text(description, 20, 180);
        
        // Recommendations
        doc.setFontSize(16);
        doc.setTextColor(0, 102, 204);
        doc.text('Sugestões Pedagógicas', 20, 210);
        
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        let yPos = 220;
        this.results.recommendations.forEach(rec => {
            if (yPos > 270) { // Add new page if needed
                doc.addPage();
                yPos = 20;
            }
            doc.setFont(undefined, 'bold');
            doc.text(`${rec.category}:`, 20, yPos);
            doc.setFont(undefined, 'normal');
            const recText = doc.splitTextToSize(rec.text, 170);
            doc.text(recText, 20, yPos + 10);
            yPos += 25;
        });

        // Save PDF
        const fileName = `SENAI_${this.studentData.curso}_${this.studentData.turma}_${this.studentData.nome}.pdf`;
        doc.save(fileName);

        // Show success message
        this.showStatusMessage('PDF gerado com sucesso!', 'success');
    }

    authenticateGoogleDrive() {
        // This is a simulation - in a real application, you would implement OAuth2
        this.showStatusMessage('Conectando ao Google Drive...', 'loading');
        
        // Simulate authentication delay
        setTimeout(() => {
            this.showStatusMessage('Funcionalidade em desenvolvimento. Por favor, baixe o PDF e faça upload manual.', 'error');
        }, 2000);
    }

    showStatusMessage(message, type) {
        const statusContainer = document.getElementById('uploadStatus');
        const messageElement = document.getElementById('statusMessage');
        
        if (statusContainer && messageElement) {
            messageElement.textContent = message;
            messageElement.className = `status-message ${type}`;
            statusContainer.style.display = 'block';
            
            if (type === 'success' || type === 'error') {
                setTimeout(() => {
                    statusContainer.style.display = 'none';
                }, 5000);
            }
        }
    }
}

// Initialize the system when the page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing SAEP system...');
    new SAEPSystem();
});