const quizData = {
            general: {
                easy: [
                    { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], correct: 2 },
                    { question: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 },
                    { question: "What color is the sky on a clear day?", options: ["Green", "Blue", "Red", "Yellow"], correct: 1 },
                    { question: "How many days are in a week?", options: ["5", "6", "7", "8"], correct: 2 },
                    { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], correct: 1 },
                    { question: "Which animal is known as 'King of the Jungle'?", options: ["Tiger", "Lion", "Elephant", "Bear"], correct: 1 },
                    { question: "How many months have 31 days?", options: ["5", "6", "7", "8"], correct: 2 },
                    { question: "What is the largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
                    { question: "How many legs does a spider have?", options: ["6", "8", "10", "12"], correct: 1 },
                    { question: "What is the boiling point of water?", options: ["90°C", "100°C", "110°C", "120°C"], correct: 1 }
                ],
                medium: [
                    { question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], correct: 1 },
                    { question: "What is the chemical symbol for gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2 },
                    { question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2 },
                    { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], correct: 2 },
                    { question: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Mars", "Earth"], correct: 1 },
                    { question: "What is the currency of Japan?", options: ["Yuan", "Won", "Yen", "Ringgit"], correct: 2 },
                    { question: "Who painted the Mona Lisa?", options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"], correct: 1 },
                    { question: "What is the largest mammal?", options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"], correct: 1 },
                    { question: "How many bones are in the human body?", options: ["186", "196", "206", "216"], correct: 2 },
                    { question: "What is the square root of 144?", options: ["10", "11", "12", "13"], correct: 2 }
                ],
                hard: [
                    { question: "What is the speed of light in vacuum?", options: ["299,792 km/s", "300,000 km/s", "299,792,458 m/s", "300,000,000 m/s"], correct: 2 },
                    { question: "Who developed the theory of relativity?", options: ["Isaac Newton", "Albert Einstein", "Stephen Hawking", "Niels Bohr"], correct: 1 },
                    { question: "What is the Fibonacci sequence?", options: ["1,2,3,5,8", "1,1,2,3,5", "0,1,1,2,3", "1,2,4,8,16"], correct: 1 },
                    { question: "In which year was the first programmable computer invented?", options: ["1936", "1941", "1945", "1950"], correct: 1 },
                    { question: "What is the half-life of Carbon-14?", options: ["5,370 years", "5,570 years", "5,730 years", "5,930 years"], correct: 2 },
                    { question: "Who wrote 'The Divine Comedy'?", options: ["Dante Alighieri", "Geoffrey Chaucer", "John Milton", "Homer"], correct: 0 },
                    { question: "What is Planck's constant?", options: ["6.626 × 10⁻³⁴ J·s", "6.626 × 10⁻³³ J·s", "6.626 × 10⁻³⁵ J·s", "6.626 × 10⁻³² J·s"], correct: 0 },
                    { question: "Which programming language was developed by Bjarne Stroustrup?", options: ["Java", "Python", "C++", "C#"], correct: 2 },
                    { question: "What is the chemical formula of sulfuric acid?", options: ["H2SO3", "H2SO4", "H3SO4", "HSO4"], correct: 1 },
                    { question: "In which year did the French Revolution begin?", options: ["1787", "1788", "1789", "1790"], correct: 2 }
                ]
            },
            science: {
                easy: [
                    { question: "What planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
                    { question: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correct: 2 },
                    { question: "How many teeth does an adult human have?", options: ["28", "30", "32", "34"], correct: 2 },
                    { question: "What is the center of an atom called?", options: ["Electron", "Proton", "Neutron", "Nucleus"], correct: 3 },
                    { question: "What is H2O?", options: ["Oxygen", "Hydrogen", "Water", "Carbon"], correct: 2 },
                    { question: "Which organ pumps blood through the body?", options: ["Brain", "Heart", "Liver", "Lungs"], correct: 1 },
                    { question: "What is the hardest natural substance?", options: ["Gold", "Iron", "Diamond", "Steel"], correct: 2 },
                    { question: "What force keeps us on the ground?", options: ["Magnetism", "Gravity", "Friction", "Pressure"], correct: 1 },
                    { question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], correct: 1 },
                    { question: "What is the largest organ in the human body?", options: ["Heart", "Brain", "Skin", "Liver"], correct: 2 }
                ],
                medium: [
                    { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi Body"], correct: 1 },
                    { question: "What is the atomic number of Carbon?", options: ["4", "6", "8", "12"], correct: 1 },
                    { question: "What type of blood vessels carry blood away from the heart?", options: ["Veins", "Arteries", "Capillaries", "Venules"], correct: 1 },
                    { question: "What is Newton's first law of motion?", options: ["F=ma", "Inertia", "Action-Reaction", "Momentum"], correct: 1 },
                    { question: "What is the most abundant gas in Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], correct: 2 },
                    { question: "How many chromosomes do humans have?", options: ["23", "44", "46", "48"], correct: 2 },
                    { question: "What is the process by which plants make food?", options: ["Respiration", "Photosynthesis", "Transpiration", "Digestion"], correct: 1 },
                    { question: "What is the pH of pure water?", options: ["5", "6", "7", "8"], correct: 2 },
                    { question: "What particle has no electric charge?", options: ["Electron", "Proton", "Neutron", "Photon"], correct: 2 },
                    { question: "What is the study of earthquakes called?", options: ["Geology", "Seismology", "Meteorology", "Volcanology"], correct: 1 }
                ],
                hard: [
                    { question: "What is the Heisenberg Uncertainty Principle?", options: ["Position and momentum cannot both be precisely measured", "Energy is quantized", "Matter waves exist", "Speed of light is constant"], correct: 0 },
                    { question: "What is CRISPR used for?", options: ["Gene editing", "Protein synthesis", "DNA replication", "Cell division"], correct: 0 },
                    { question: "What is Schrödinger's equation used for?", options: ["Classical mechanics", "Quantum mechanics", "Thermodynamics", "Electromagnetism"], correct: 1 },
                    { question: "What is the Avogadro constant?", options: ["6.022 × 10²³", "6.022 × 10²²", "6.022 × 10²⁴", "6.022 × 10²¹"], correct: 0 },
                    { question: "What is the strong nuclear force?", options: ["Electromagnetic interaction", "Weak interaction", "Force binding quarks", "Gravitational force"], correct: 2 },
                    { question: "What is quantum entanglement?", options: ["Wave-particle duality", "Correlated quantum states", "Superposition", "Quantum tunneling"], correct: 1 },
                    { question: "What is RNA interference?", options: ["Gene silencing mechanism", "Protein degradation", "DNA repair", "Cell signaling"], correct: 0 },
                    { question: "What is the Chandrasekhar limit?", options: ["1.4 solar masses", "2.0 solar masses", "3.0 solar masses", "5.0 solar masses"], correct: 0 },
                    { question: "What is the Drake equation used for?", options: ["Estimating extraterrestrial civilizations", "Calculating orbital mechanics", "Predicting stellar evolution", "Measuring cosmic expansion"], correct: 0 },
                    { question: "What is the Standard Model in physics?", options: ["Model of planetary motion", "Theory of particle physics", "Model of atomic structure", "Theory of relativity"], correct: 1 }
                ]
            },
            history: {
                easy: [
                    { question: "Who discovered America in 1492?", options: ["Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "Marco Polo"], correct: 1 },
                    { question: "In which year did World War I begin?", options: ["1912", "1914", "1916", "1918"], correct: 1 },
                    { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"], correct: 1 },
                    { question: "Which ancient wonder is still standing?", options: ["Hanging Gardens", "Colossus of Rhodes", "Great Pyramid of Giza", "Lighthouse of Alexandria"], correct: 2 },
                    { question: "In which city was Jesus born?", options: ["Jerusalem", "Nazareth", "Bethlehem", "Galilee"], correct: 2 },
                    { question: "Who was known as the Iron Lady?", options: ["Indira Gandhi", "Margaret Thatcher", "Golda Meir", "Angela Merkel"], correct: 1 },
                    { question: "What year did the Titanic sink?", options: ["1910", "1911", "1912", "1913"], correct: 2 },
                    { question: "Who was the first man on the moon?", options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"], correct: 1 },
                    { question: "Which empire built Machu Picchu?", options: ["Aztec", "Maya", "Inca", "Olmec"], correct: 2 },
                    { question: "In which year did the Berlin Wall fall?", options: ["1987", "1988", "1989", "1990"], correct: 2 }
                ],
                medium: [
                    { question: "Who was the longest reigning British monarch before Elizabeth II?", options: ["Victoria", "George III", "Edward VII", "Henry VIII"], correct: 0 },
                    { question: "What was the name of the first atomic bomb dropped on Hiroshima?", options: ["Fat Man", "Little Boy", "Trinity", "Big Boy"], correct: 1 },
                    { question: "Who led the Mongol Empire?", options: ["Attila the Hun", "Genghis Khan", "Kublai Khan", "Tamerlane"], correct: 1 },
                    { question: "In which year was the Declaration of Independence signed?", options: ["1774", "1775", "1776", "1777"], correct: 2 },
                    { question: "What was the capital of the Byzantine Empire?", options: ["Rome", "Athens", "Constantinople", "Alexandria"], correct: 2 },
                    { question: "Who was the first female Prime Minister of India?", options: ["Pratibha Patil", "Indira Gandhi", "Sarojini Naidu", "Sonia Gandhi"], correct: 1 },
                    { question: "What year did the Cold War end?", options: ["1989", "1990", "1991", "1992"], correct: 2 },
                    { question: "Who wrote the Communist Manifesto?", options: ["Vladimir Lenin", "Joseph Stalin", "Karl Marx", "Leon Trotsky"], correct: 2 },
                    { question: "What was the name of the ship that brought the Pilgrims to America?", options: ["Santa Maria", "Mayflower", "Beagle", "Endeavour"], correct: 1 },
                    { question: "Which country gifted the Statue of Liberty to the US?", options: ["England", "France", "Spain", "Italy"], correct: 1 }
                ],
                hard: [
                    { question: "What was the Treaty of Westphalia (1648) known for?", options: ["Ending Thirty Years' War", "Establishing UN", "Napoleon's defeat", "WWI armistice"], correct: 0 },
                    { question: "Who was the first Caliph after Muhammad?", options: ["Ali", "Umar", "Abu Bakr", "Uthman"], correct: 2 },
                    { question: "What was the Magna Carta?", options: ["Religious text", "Charter of rights", "Trade agreement", "Military treaty"], correct: 1 },
                    { question: "In which year did the Ottoman Empire fall?", options: ["1918", "1920", "1922", "1924"], correct: 2 },
                    { question: "Who was the last Tsar of Russia?", options: ["Nicholas I", "Alexander III", "Nicholas II", "Alexander II"], correct: 2 },
                    { question: "What was the Silk Road?", options: ["Maritime route", "Trade route network", "Military campaign", "Religious pilgrimage"], correct: 1 },
                    { question: "Who wrote 'The Prince'?", options: ["Dante", "Machiavelli", "Hobbes", "Locke"], correct: 1 },
                    { question: "What was the Meiji Restoration?", options: ["Japanese industrialization", "Chinese dynasty change", "Korean unification", "Vietnamese independence"], correct: 0 },
                    { question: "When did the Spanish Inquisition begin?", options: ["1378", "1428", "1478", "1528"], correct: 2 },
                    { question: "What was the Hanseatic League?", options: ["Military alliance", "Commercial confederation", "Religious order", "Political party"], correct: 1 }
                ]
            },
            geography: {
                easy: [
                    { question: "What is the largest country by area?", options: ["Canada", "China", "Russia", "USA"], correct: 2 },
                    { question: "Which river is the longest in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], correct: 1 },
                    { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Brisbane"], correct: 2 },
                    { question: "How many countries are in Africa?", options: ["48", "52", "54", "56"], correct: 2 },
                    { question: "Which is the smallest continent?", options: ["Europe", "Australia", "Antarctica", "South America"], correct: 1 },
                    { question: "What is the highest mountain in the world?", options: ["K2", "Kilimanjaro", "Mount Everest", "Denali"], correct: 2 },
                    { question: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
                    { question: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Montreal", "Ottawa"], correct: 3 },
                    { question: "Which desert is the largest hot desert?", options: ["Gobi", "Sahara", "Arabian", "Kalahari"], correct: 1 },
                    { question: "What is the longest mountain range?", options: ["Rockies", "Himalayas", "Andes", "Alps"], correct: 2 }
                ],
                medium: [
                    { question: "What is the capital of Mongolia?", options: ["Astana", "Ulaanbaatar", "Bishkek", "Tashkent"], correct: 1 },
                    { question: "Which country has the most time zones?", options: ["Russia", "USA", "France", "China"], correct: 2 },
                    { question: "What is the deepest ocean trench?", options: ["Puerto Rico Trench", "Java Trench", "Mariana Trench", "Tonga Trench"], correct: 2 },
                    { question: "Which African country was never colonized?", options: ["Liberia", "Ethiopia", "Both", "Neither"], correct: 2 },
                    { question: "What is the largest island in the Mediterranean?", options: ["Crete", "Cyprus", "Sicily", "Sardinia"], correct: 2 },
                    { question: "Which river flows through the most countries?", options: ["Nile", "Amazon", "Danube", "Rhine"], correct: 2 },
                    { question: "What is the smallest country in the world?", options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"], correct: 2 },
                    { question: "Which city is located on two continents?", options: ["Cairo", "Istanbul", "Moscow", "Jerusalem"], correct: 1 },
                    { question: "What is the driest place on Earth?", options: ["Death Valley", "Atacama Desert", "Sahara", "Gobi Desert"], correct: 1 },
                    { question: "Which country has the longest coastline?", options: ["Australia", "Russia", "Canada", "Indonesia"], correct: 2 }
                ],
                hard: [
                    { question: "What is the antipode of Madrid?", options: ["Wellington NZ", "Auckland NZ", "Canterbury NZ", "Christchurch NZ"], correct: 0 },
                    { question: "Which country has the most UNESCO World Heritage Sites?", options: ["China", "Italy", "Spain", "France"], correct: 1 },
                    { question: "What is the Ring of Fire?", options: ["Desert region", "Mountain range", "Volcanic belt", "Ocean current"], correct: 2 },
                    { question: "Which strait separates Asia from North America?", options: ["Bering Strait", "Strait of Magellan", "Drake Passage", "Gibraltar Strait"], correct: 0 },
                    { question: "What is a fjord?", options: ["Glacial valley", "Volcanic crater", "Coral reef", "Sand dune"], correct: 0 },
                    { question: "Which country has the most islands?", options: ["Indonesia", "Philippines", "Sweden", "Canada"], correct: 2 },
                    { question: "What is the Great Rift Valley?", options: ["Ocean trench", "Tectonic feature", "Mountain range", "River delta"], correct: 1 },
                    { question: "Which sea has no coastline?", options: ["Dead Sea", "Caspian Sea", "Sargasso Sea", "Aral Sea"], correct: 2 },
                    { question: "What is the Tropic of Capricorn?", options: ["Mountain range", "Latitude line", "River", "Ocean current"], correct: 1 },
                    { question: "Which capital city is at the highest elevation?", options: ["Quito", "La Paz", "Bogotá", "Kathmandu"], correct: 1 }
                ]
            }
        };

        let currentCategory = 'general';
        let currentDifficulty = 'easy';
        let currentQuestions = [];
        let currentQuestionIndex = 0;
        let userAnswers = [];
        let questionStartTime = 0;
        let timeTaken = [];
        let timerInterval = null;
        let timeRemaining = 30;

        const setupScreen = document.querySelector('.setup-screen');
        const quizScreen = document.querySelector('.quiz-screen');
        const resultScreen = document.querySelector('.result-screen');

        document.getElementById('startQuiz').addEventListener('click', startQuiz);
        document.getElementById('prevBtn').addEventListener('click', previousQuestion);
        document.getElementById('nextBtn').addEventListener('click', nextQuestion);
        document.getElementById('restartBtn').addEventListener('click', restartQuiz);

        function startQuiz() {
            currentCategory = document.getElementById('category').value;
            currentDifficulty = document.getElementById('difficulty').value;
            currentQuestions = quizData[currentCategory][currentDifficulty];
            currentQuestionIndex = 0;
            userAnswers = new Array(currentQuestions.length).fill(null);
            timeTaken = new Array(currentQuestions.length).fill(0);
            
            setupScreen.classList.remove('active');
            quizScreen.classList.add('active');
            
            displayQuestion();
        }

        function displayQuestion() {
            const question = currentQuestions[currentQuestionIndex];
            document.getElementById('questionNumber').textContent = 
                `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
            document.getElementById('questionText').textContent = question.question;
            
            const optionsContainer = document.getElementById('options');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                optionDiv.textContent = option;
                optionDiv.dataset.index = index;
                
                if (userAnswers[currentQuestionIndex] === index) {
                    optionDiv.classList.add('selected');
                }
                
                optionDiv.addEventListener('click', () => selectOption(index));
                optionsContainer.appendChild(optionDiv);
            });
            
            updateNavigationButtons();
            startTimer();
            questionStartTime = Date.now();
        }

        function selectOption(index) {
            userAnswers[currentQuestionIndex] = index;
            
            const options = document.querySelectorAll('.option');
            options.forEach((opt, i) => {
                opt.classList.toggle('selected', i === index);
            });
            
            const elapsedTime = Math.floor((Date.now() - questionStartTime) / 1000);
            timeTaken[currentQuestionIndex] = elapsedTime;
        }

        function startTimer() {
            clearInterval(timerInterval);
            timeRemaining = 30;
            
            updateTimerDisplay();
            
            timerInterval = setInterval(() => {
                timeRemaining--;
                updateTimerDisplay();
                
                if (timeRemaining <= 0) {
                    clearInterval(timerInterval);
                    const elapsedTime = Math.floor((Date.now() - questionStartTime) / 1000);
                    timeTaken[currentQuestionIndex] = elapsedTime;
                    
                    if (currentQuestionIndex < currentQuestions.length - 1) {
                        currentQuestionIndex++;
                        displayQuestion();
                    } else {
                        showResults();
                    }
                }
            }, 1000);
        }

        function updateTimerDisplay() {
            document.getElementById('timer').textContent = `Time: ${timeRemaining}s`;
        }

        function previousQuestion() {
            if (currentQuestionIndex > 0) {
                const elapsedTime = Math.floor((Date.now() - questionStartTime) / 1000);
                if (userAnswers[currentQuestionIndex] !== null) {
                    timeTaken[currentQuestionIndex] = elapsedTime;
                }
                
                currentQuestionIndex--;
                displayQuestion();
            }
        }

        function nextQuestion() {
            const elapsedTime = Math.floor((Date.now() - questionStartTime) / 1000);
            if (userAnswers[currentQuestionIndex] !== null) {
                timeTaken[currentQuestionIndex] = elapsedTime;
            }
            
            if (currentQuestionIndex < currentQuestions.length - 1) {
                currentQuestionIndex++;
                displayQuestion();
            } else {
                showResults();
            }
        }

        function updateNavigationButtons() {
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            prevBtn.style.display = currentQuestionIndex === 0 ? 'none' : 'block';
            
            if (currentQuestionIndex === currentQuestions.length - 1) {
                nextBtn.textContent = 'Submit Quiz';
                nextBtn.className = 'nav-btn submit-btn';
            } else {
                nextBtn.textContent = 'Next';
                nextBtn.className = 'nav-btn next-btn';
            }
        }

        function showResults() {
            clearInterval(timerInterval);
            quizScreen.classList.remove('active');
            resultScreen.classList.add('active');
            
            let correctCount = 0;
            let incorrectCount = 0;
            
            currentQuestions.forEach((question, index) => {
                if (userAnswers[index] === question.correct) {
                    correctCount++;
                } else if (userAnswers[index] !== null) {
                    incorrectCount++;
                }
            });
            
            const totalQuestions = currentQuestions.length;
            const scorePercentage = Math.round((correctCount / totalQuestions) * 100);
            const avgTime = Math.round(timeTaken.reduce((a, b) => a + b, 0) / totalQuestions);
            
            document.getElementById('finalScore').textContent = `${scorePercentage}%`;
            document.getElementById('correctCount').textContent = correctCount;
            document.getElementById('incorrectCount').textContent = incorrectCount;
            document.getElementById('avgTime').textContent = `${avgTime}s`;
            
            createPerformanceChart(correctCount, incorrectCount, totalQuestions - correctCount - incorrectCount);
            createTimeChart();
        }

        function createPerformanceChart(correct, incorrect, unanswered) {
            const ctx = document.getElementById('performanceChart').getContext('2d');
            
            if (window.performanceChartInstance) {
                window.performanceChartInstance.destroy();
            }
            
            window.performanceChartInstance = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Correct', 'Incorrect', 'Unanswered'],
                    datasets: [{
                        data: [correct, incorrect, unanswered],
                        backgroundColor: [
                            'rgba(102, 126, 234, 0.8)',
                            'rgba(255, 107, 107, 0.8)',
                            'rgba(224, 224, 224, 0.8)'
                        ],
                        borderWidth: 2,
                        borderColor: '#fff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                font: { size: 14 },
                                padding: 15
                            }
                        },
                        title: {
                            display: true,
                            text: 'Answer Distribution',
                            font: { size: 18, weight: 'bold' }
                        }
                    }
                }
            });
        }

        function createTimeChart() {
            const ctx = document.getElementById('timeChart').getContext('2d');
            
            if (window.timeChartInstance) {
                window.timeChartInstance.destroy();
            }
            
            const labels = currentQuestions.map((_, i) => `Q${i + 1}`);
            
            window.timeChartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Time Spent (seconds)',
                        data: timeTaken,
                        backgroundColor: 'rgba(102, 126, 234, 0.6)',
                        borderColor: 'rgba(102, 126, 234, 1)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { font: { size: 12 } }
                        },
                        x: {
                            ticks: { font: { size: 12 } }
                        }
                    },
                    plugins: {
                        legend: {
                            display: true,
                            position: 'bottom'
                        },
                        title: {
                            display: true,
                            text: 'Time Spent Per Question',
                            font: { size: 18, weight: 'bold' }
                        }
                    }
                }
            });
        }

        function restartQuiz() {
            resultScreen.classList.remove('active');
            setupScreen.classList.add('active');
            
            if (window.performanceChartInstance) {
                window.performanceChartInstance.destroy();
            }
            if (window.timeChartInstance) {
                window.timeChartInstance.destroy();
            }
        }