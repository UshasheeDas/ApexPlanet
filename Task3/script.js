// --- Utility Function to generate Products (Simulated Data - REMOVED) ---
// const PRODUCTS_DATA = [...]; // REMOVED

// =======================================================
// --- WELCOME MESSAGE / CONTACT FORM LOGIC ---
// =======================================================

function updateWelcomeMessage() {
    // NOTE: The ID 'greetingMessage' is not in the HTML, so this is unused but kept for completeness based on original intent.
    const messageElement = document.getElementById('greetingMessage');
    if (!messageElement) return; 

    const now = new Date();
    const hour = now.getHours();
    
    let greeting = 'Welcome!';
    if (hour < 12) {
        greeting = 'Good Morning';
    } else if (hour < 18) {
        greeting = 'Good Afternoon';
    } else {
        greeting = 'Good Evening';
    }

    const formattedDate = now.toLocaleDateString('en-US', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
    });
    const formattedTime = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true 
    });

    const detailedMessage = `
        ${greeting}! Your development environment is online and running. 
        <br>It's currently ${formattedTime} on ${formattedDate}.
        <br>Use this dashboard to test core frontend interactions and integrations.
    `;
    
    messageElement.innerHTML = detailedMessage;
}

// Contact form listener removed as the section was replaced.

// =======================================================
// --- INTERACTIVE QUIZ WITH API (UNCHANGED) ---
// =======================================================

const QUIZ_API_URL = 'https://opentdb.com/api.php?amount=5&category=9&type=multiple&encode=base64'; 
const startQuizBtn = document.getElementById('startQuizBtn');
const restartQuizBtn = document.getElementById('restartQuizBtn');
const quizContainer = document.getElementById('quizContainer');
const quizResults = document.getElementById('quizResults');
const questionTextEl = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const quizStatusEl = document.getElementById('quizStatus');
const finalScoreEl = document.getElementById('finalScore');
const questionAreaEl = document.getElementById('questionArea');

let questions = [];
let currentQuestionIndex = 0;
let score = 0;

startQuizBtn.addEventListener('click', fetchQuestions);
restartQuizBtn.addEventListener('click', resetQuiz);

function decodeBase64(str) {
    // Helper function to decode base64 strings from the API
    return decodeURIComponent(atob(str).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
}

async function fetchQuestions() {
    quizStatusEl.textContent = 'Loading questions...';
    startQuizBtn.disabled = true;

    try {
        const response = await fetch(QUIZ_API_URL);
        const data = await response.json();

        if (data.response_code === 0 && data.results.length > 0) {
            questions = data.results.map(q => {
                // Decode all strings from base64
                const decodedQuestion = decodeBase64(q.question);
                const decodedCorrect = decodeBase64(q.correct_answer);
                const decodedIncorrect = q.incorrect_answers.map(decodeBase64);
                
                // Combine and shuffle options
                const options = [...decodedIncorrect, decodedCorrect];
                // Shuffle array (Fisher-Yates algorithm)
                for (let i = options.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [options[i], options[j]] = [options[j], options[i]];
                }

                return {
                    question: decodedQuestion,
                    correct_answer: decodedCorrect,
                    options: options
                };
            });
            
            resetQuizState();
            displayQuestion();

        } else {
            quizStatusEl.textContent = 'Failed to load questions. API response error.';
        }
    } catch (error) {
        console.error('API Fetch Error:', error);
        quizStatusEl.textContent = 'Network error while fetching quiz data.';
    } finally {
        startQuizBtn.disabled = false;
    }
}

function resetQuizState() {
    currentQuestionIndex = 0;
    score = 0;
    quizContainer.style.display = 'block';
    quizResults.style.display = 'none';
    questionAreaEl.style.display = 'block';
    startQuizBtn.style.display = 'none';
    quizStatusEl.textContent = '';
}

function resetQuiz() {
    questions = [];
    currentQuestionIndex = 0;
    score = 0;
    quizContainer.style.display = 'block';
    quizResults.style.display = 'none';
    questionAreaEl.style.display = 'none';
    startQuizBtn.style.display = 'block';
    quizStatusEl.textContent = 'Click \'Start Quiz\' to load questions.';
    optionsContainer.innerHTML = '';
    questionTextEl.textContent = '';
}


function displayQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }

    const currentQ = questions[currentQuestionIndex];
    quizStatusEl.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionTextEl.textContent = currentQ.question;
    optionsContainer.innerHTML = ''; // Clear previous options

    currentQ.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.innerHTML = option;
        button.addEventListener('click', () => handleAnswer(button, option, currentQ.correct_answer));
        optionsContainer.appendChild(button);
    });
}

function handleAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Disable all buttons after an answer is chosen
    optionsContainer.querySelectorAll('.option-button').forEach(btn => btn.disabled = true);
    
    let isCorrect = (selectedAnswer === correctAnswer);

    if (isCorrect) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('incorrect');
        // Highlight the correct answer
        optionsContainer.querySelectorAll('.option-button').forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }

    // Wait 1.5 seconds before showing the next question
    setTimeout(() => {
        currentQuestionIndex++;
        displayQuestion();
    }, 1500);
}

function showResults() {
    quizContainer.style.display = 'none';
    quizResults.style.display = 'block';
    
    finalScoreEl.innerHTML = `You scored **${score}** out of **${questions.length}**!`;
}

// =======================================================
// --- PICTURE SLIDER (NEW) ---
// =======================================================

const SLIDER_IMAGES = [
    { url: "images.jpg", alt: "Sun Rise" },
    { url: "view.jpg", alt: "Sun Set" },
    { url: "spring-summer-landscape-blue-sky-clouds-river-boat-green-trees-narew-countryside-grass-poland-water-leaves-58070004.webp", alt: "Boat" },
];

const imageSlider = document.getElementById('imageSlider');
const prevSlideBtn = document.getElementById('prevSlideBtn');
const nextSlideBtn = document.getElementById('nextSlideBtn');
let currentSlideIndex = 0;
let slideInterval;

function renderSlider() {
    // Create image elements
    imageSlider.innerHTML = SLIDER_IMAGES.map((img, index) => `
        <img src="${img.url}" alt="${img.alt}" class="slider-image" data-index="${index}">
    `).join('');
    
    updateSliderPosition();
    startAutoSlide();
}

function updateSliderPosition() {
    const slideWidth = imageSlider.querySelector('.slider-image').offsetWidth;
    const offset = -currentSlideIndex * slideWidth;
    imageSlider.style.transform = `translateX(${offset}px)`;
}

function showNextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % SLIDER_IMAGES.length;
    updateSliderPosition();
}

function showPrevSlide() {
    currentSlideIndex = (currentSlideIndex - 1 + SLIDER_IMAGES.length) % SLIDER_IMAGES.length;
    updateSliderPosition();
}

function startAutoSlide() {
    clearInterval(slideInterval); // Clear any existing interval
    slideInterval = setInterval(showNextSlide, 4000); // Change slide every 4 seconds
}

prevSlideBtn.addEventListener('click', () => {
    showPrevSlide();
    startAutoSlide(); // Restart interval on manual navigation
});

nextSlideBtn.addEventListener('click', () => {
    showNextSlide();
    startAutoSlide(); // Restart interval on manual navigation
});

// Add a listener to recalculate slide position on window resize
window.addEventListener('resize', updateSliderPosition);


// =======================================================
// --- JOKE CRACKER WITH API (NEW) ---
// =======================================================

const JOKE_API_URL = 'https://v2.jokeapi.dev/joke/Programming?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=twopart';

const getJokeBtn = document.getElementById('getJokeBtn');
const punchlineBtn = document.getElementById('punchlineBtn');
const jokeSetupEl = document.getElementById('jokeSetup');
const jokeDeliveryEl = document.getElementById('jokeDelivery');
const jokeStatusEl = document.getElementById('jokeStatus');

let currentJoke = null;

getJokeBtn.addEventListener('click', fetchJoke);
punchlineBtn.addEventListener('click', revealPunchline);

async function fetchJoke() {
    jokeStatusEl.textContent = 'Fetching a joke...';
    jokeSetupEl.textContent = '';
    jokeDeliveryEl.textContent = '';
    punchlineBtn.style.display = 'none';
    getJokeBtn.disabled = true;

    try {
        const response = await fetch(JOKE_API_URL);
        const data = await response.json();

        if (data.error === false && data.setup && data.delivery) {
            currentJoke = data;
            jokeSetupEl.textContent = currentJoke.setup;
            jokeDeliveryEl.textContent = currentJoke.delivery;
            jokeDeliveryEl.style.display = 'none';
            punchlineBtn.style.display = 'inline-block';
            jokeStatusEl.textContent = 'Got one! Hit the button for the punchline.';
        } else {
            jokeStatusEl.textContent = 'Failed to load joke. Try again.';
            console.error('Joke API Error:', data);
        }
    } catch (error) {
        console.error('API Fetch Error:', error);
        jokeStatusEl.textContent = 'Network error while fetching joke data.';
    } finally {
        getJokeBtn.disabled = false;
    }
}

function revealPunchline() {
    if (currentJoke && jokeDeliveryEl.style.display === 'none') {
        jokeDeliveryEl.style.display = 'block';
        punchlineBtn.style.display = 'none';
        jokeStatusEl.textContent = '😂 That\'s the spirit!';
    }
}


// =======================================================
// --- TO-DO LIST WITH LOCAL STORAGE (UNCHANGED) ---
// =======================================================

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

function getTasks() {
    const tasksJSON = localStorage.getItem('tasks');
    return tasksJSON ? JSON.parse(tasksJSON) : [];
}

function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    const tasks = getTasks();
    taskList.innerHTML = ''; 

    tasks.forEach(taskText => {
        const listItem = document.createElement('li');
        listItem.textContent = taskText;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'remove-btn';

        removeBtn.addEventListener('click', () => {
            removeTask(taskText);
        });

        listItem.appendChild(removeBtn);
        taskList.appendChild(listItem);
    });
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task.');
        return;
    }

    const tasks = getTasks();
    if (!tasks.includes(taskText)) {
        tasks.push(taskText);
        saveTasks(tasks);
        renderTasks();
    }
    taskInput.value = '';
}

function removeTask(taskToRemove) {
    let tasks = getTasks();
    tasks = tasks.filter(task => task !== taskToRemove);
    saveTasks(tasks);
    renderTasks();
}


// =======================================================
// --- PRODUCT LISTING, FILTERING & SORTING (REMOVED) ---
// =======================================================
// All related product functions and listeners were removed.


// =======================================================
// --- INITIALIZATION ---
// =======================================================

document.addEventListener('DOMContentLoaded', () => {
    updateWelcomeMessage(); 
    renderTasks(); 
    renderSlider(); // Initialize the new slider
    // The Joke section starts in the default state.
});