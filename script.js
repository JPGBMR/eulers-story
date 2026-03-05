const quizData = [
  {
    question: "What is the number e approximately equal to?",
    options: ["2.17", "2.71828", "3.14", "1.618"],
    correct: 1
  },
  {
    question: "If you invest $1 at 100% interest compounded continuously, approximately how much do you get?",
    options: ["$2.00", "$2.71", "$3.00", "$1.00"],
    correct: 1
  },
  {
    question: "Why is the number e important?",
    options: [
      "It's just a random number mathematicians made up",
      "It helps calculate maximum growth in nature and finance",
      "It's only used in video games",
      "It doesn't really matter"
    ],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQSpan = document.getElementById('current-q');
const totalQSpan = document.getElementById('total-q');
const feedback = document.getElementById('feedback');
const feedbackText = feedback.querySelector('.feedback-text');
const nextBtn = document.getElementById('next-btn');
const quizContainer = document.getElementById('quiz-container');
const scoreContainer = document.getElementById('score-container');
const scoreValue = document.getElementById('score-value');
const scoreTotal = document.getElementById('score-total');
const scoreMessage = document.getElementById('score-message');
const scoreEmoji = document.getElementById('score-emoji');
const retryBtn = document.getElementById('retry-btn');

totalQSpan.textContent = quizData.length;

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionText.textContent = q.question;
  currentQSpan.textContent = currentQuestion + 1;
  
  const buttons = optionsContainer.querySelectorAll('.option-btn');
  buttons.forEach((btn, index) => {
    btn.textContent = q.options[index];
    btn.className = 'option-btn';
    btn.disabled = false;
  });
  
  selectedAnswer = null;
  answered = false;
  nextBtn.disabled = true;
  feedback.classList.remove('show', 'correct', 'incorrect');
}

function checkAnswer() {
  if (selectedAnswer === null || answered) return;
  
  answered = true;
  const q = quizData[currentQuestion];
  const buttons = optionsContainer.querySelectorAll('.option-btn');
  
  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === q.correct) {
      btn.classList.add('correct');
    } else if (index === selectedAnswer) {
      btn.classList.add('incorrect');
    }
  });
  
  if (selectedAnswer === q.correct) {
    score++;
    feedback.classList.add('show', 'correct');
    feedbackText.textContent = "✓ Correct! Great job!";
  } else {
    feedback.classList.add('show', 'incorrect');
    feedbackText.textContent = "✗ Not quite. The right answer is: " + q.options[q.correct];
  }
  
  nextBtn.disabled = false;
}

function showFeedback() {
  checkAnswer();
}

function showScore() {
  quizContainer.classList.add('hidden');
  scoreContainer.classList.remove('hidden');
  scoreValue.textContent = score;
  scoreTotal.textContent = quizData.length;
  
  const percentage = (score / quizData.length) * 100;
  
  if (percentage === 100) {
    scoreEmoji.textContent = '🏆';
    scoreMessage.textContent = "Perfect score! You're a math wizard!";
  } else if (percentage >= 66) {
    scoreEmoji.textContent = '🎉';
    scoreMessage.textContent = "Great job! You really understand e!";
  } else if (percentage >= 33) {
    scoreEmoji.textContent = '👍';
    scoreMessage.textContent = "Good effort! Keep learning about e!";
  } else {
    scoreEmoji.textContent = '💪';
    scoreMessage.textContent = "Keep trying! Read the story again!";
  }
}

function resetQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = null;
  answered = false;
  quizContainer.classList.remove('hidden');
  scoreContainer.classList.add('hidden');
  loadQuestion();
}

optionsContainer.addEventListener('click', (e) => {
  if (e.target.classList.contains('option-btn') && !answered) {
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
    e.target.classList.add('selected');
    selectedAnswer = parseInt(e.target.dataset.index);
    showFeedback();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showScore();
  }
});

retryBtn.addEventListener('click', resetQuiz);

loadQuestion();

// Intersection Observer for animations
const fadeSections = document.querySelectorAll('.fade-section');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

fadeSections.forEach(section => {
  fadeObserver.observe(section);
});

// Bar chart animation
const bars = document.querySelectorAll('.bar');
const chartContainer = document.getElementById('diagram');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      bars.forEach((bar, index) => {
        setTimeout(() => {
          bar.classList.add('animate');
        }, index * 150);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.3
});

if (chartContainer) {
  barObserver.observe(chartContainer);
}

// Animated counter for e value
const eCounterSection = document.querySelector('.e-display');
const eValueSpan = document.querySelector('.e-value');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter();
      counterObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.5
});

if (eCounterSection) {
  counterObserver.observe(eCounterSection);
}

function animateCounter() {
  const targetValue = 2.71828;
  const duration = 2000;
  const startTime = performance.now();
  
  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const currentValue = targetValue * easeOut;
    
    eValueSpan.textContent = currentValue.toFixed(5);
    
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      eValueSpan.textContent = '2.71828...';
    }
  }
  
  requestAnimationFrame(updateCounter);
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});