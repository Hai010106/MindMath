/**
 * MindMath Main Module
 * Điều khiển giao diện và luồng trò chơi
 */

// Các biến trạng thái game
let currentScore = 0;
let timeLeft = 60;
let gameTimer = null;
let currentQuestion = null;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const gameOverScreen = document.getElementById('game-over-screen');

const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');
const equationEl = document.getElementById('equation');
const optionsEl = document.getElementById('options');
const finalScoreEl = document.getElementById('final-score');
const feedbackOverlay = document.getElementById('feedback-overlay');
const feedbackImg = document.getElementById('feedback-img');

const btnStart = document.getElementById('btn-start');
const btnRestart = document.getElementById('btn-restart');

// Khởi tạo sự kiện
btnStart.addEventListener('click', startGame);
btnRestart.addEventListener('click', startGame);

/**
 * Bắt đầu trò chơi
 */
function startGame() {
    currentScore = 0;
    timeLeft = 60;
    
    scoreEl.textContent = currentScore;
    timerEl.textContent = timeLeft;

    // Chuyển màn hình
    showScreen(gameScreen);
    
    // Bắt đầu đếm ngược
    startTimer();
    
    // Tạo câu hỏi đầu tiên
    nextQuestion();
}

/**
 * Hiển thị màn hình cụ thể
 */
function showScreen(screen) {
    [startScreen, gameScreen, gameOverScreen].forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

/**
 * Quản lý bộ đếm giờ
 */
function startTimer() {
    if (gameTimer) clearInterval(gameTimer);
    
    gameTimer = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

/**
 * Tạo và hiển thị câu hỏi mới
 */
function nextQuestion() {
    currentQuestion = MindMathLogic.generateQuestion();
    equationEl.textContent = currentQuestion.text;
    
    // Render các nút đáp án
    optionsEl.innerHTML = '';
    currentQuestion.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(opt);
        optionsEl.appendChild(btn);
    });
}

/**
 * Kiểm tra đáp án
 */
function checkAnswer(selected) {
    if (selected === currentQuestion.answer) {
        // Đúng
        currentScore += 10;
        scoreEl.textContent = currentScore;
        showFeedback(true);
    } else {
        // Sai (có thể trừ điểm hoặc rung lắc giao diện)
        showFeedback(false);
    }
    
    // Luôn chuyển sang câu hỏi tiếp theo
    nextQuestion();
}

/**
 * Hiển thị hiệu ứng feedback (đúng/sai)
 */
function showFeedback(isCorrect) {
    feedbackOverlay.classList.remove('hidden');
    
    // Sử dụng check.png cho đúng, star.png cho hiệu ứng đặc biệt (ở đây dùng check cho đơn giản)
    // Bạn có thể random giữa check và star nếu muốn
    const imgSource = isCorrect ? 'assets/images/check.png' : 'assets/images/star.png';
    feedbackImg.src = imgSource;

    // Tự động ẩn sau khi animation kết thúc (0.5s)
    setTimeout(() => {
        feedbackOverlay.classList.add('hidden');
    }, 500);
}

/**
 * Kết thúc game
 */
function endGame() {
    clearInterval(gameTimer);
    finalScoreEl.textContent = currentScore;
    showScreen(gameOverScreen);
}
