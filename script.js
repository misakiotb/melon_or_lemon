class MelonLemonGame {
    constructor() {
        this.melonImages = [
            'img/character_melon.png',
            'img/fruit_melon.png',
            'img/fruit_melon_hitokuchi_green.png',
            'img/fruit_prince_melon.png'
        ];
        
        this.lemonImages = [
            'img/cut_fruit_lomon.png',
            'img/fruit_lemon.png',
            'img/fruit_lemon_tategiri.png',
            'img/character_lemon.png'
        ];
        
        this.currentDifficulty = 'easy'; // easy: 1秒, medium: 0.5秒, hard: 0.2秒
        this.currentQuestion = 0;
        this.totalQuestions = 10;
        this.gameImages = [];
        
        this.initializeElements();
        this.bindEvents();
        this.generateGameImages();
    }
    
    initializeElements() {
        // 画面要素
        this.startScreen = document.getElementById('start-screen');
        this.countdownScreen = document.getElementById('countdown-screen');
        this.gameScreen = document.getElementById('game-screen');
        this.endScreen = document.getElementById('end-screen');
        
        // ボタン要素
        this.easyBtn = document.getElementById('easy-btn');
        this.mediumBtn = document.getElementById('medium-btn');
        this.hardBtn = document.getElementById('hard-btn');
        this.startBtn = document.getElementById('start-btn');
        this.backToStartBtn = document.getElementById('back-to-start-btn');
        
        // ゲーム要素
        this.countdownNumber = document.getElementById('countdown-number');
        this.questionCounter = document.getElementById('question-counter');
        this.gameImage = document.getElementById('game-image');
    }
    
    bindEvents() {
        this.easyBtn.addEventListener('click', () => this.selectDifficulty('easy'));
        this.mediumBtn.addEventListener('click', () => this.selectDifficulty('medium'));
        this.hardBtn.addEventListener('click', () => this.selectDifficulty('hard'));
        this.startBtn.addEventListener('click', () => this.startGame());
        this.backToStartBtn.addEventListener('click', () => this.backToStart());
    }
    
    selectDifficulty(difficulty) {
        this.currentDifficulty = difficulty;
        
        // ボタンのアクティブ状態を更新
        this.easyBtn.classList.remove('active');
        this.mediumBtn.classList.remove('active');
        this.hardBtn.classList.remove('active');
        
        if (difficulty === 'easy') {
            this.easyBtn.classList.add('active');
        } else if (difficulty === 'medium') {
            this.mediumBtn.classList.add('active');
        } else {
            this.hardBtn.classList.add('active');
        }
    }
    
    generateGameImages() {
        // メロンとレモンの画像をランダムに10問分生成
        this.gameImages = [];
        const allImages = [...this.melonImages, ...this.lemonImages];
        
        for (let i = 0; i < this.totalQuestions; i++) {
            const randomIndex = Math.floor(Math.random() * allImages.length);
            this.gameImages.push(allImages[randomIndex]);
        }
    }
    
    startGame() {
        this.generateGameImages(); // 新しいゲーム用の画像を生成
        this.currentQuestion = 0;
        this.showCountdown();
    }
    
    showCountdown() {
        this.startScreen.classList.add('hidden');
        this.countdownScreen.classList.remove('hidden');
        
        let count = 5;
        this.countdownNumber.textContent = count;
        
        const countdownInterval = setInterval(() => {
            count--;
            if (count > 0) {
                this.countdownNumber.textContent = count;
            } else {
                clearInterval(countdownInterval);
                this.startGameLoop();
            }
        }, 1000);
    }
    
    startGameLoop() {
        this.countdownScreen.classList.add('hidden');
        this.gameScreen.classList.remove('hidden');
        
        this.showNextImage();
    }
    
    showNextImage() {
        if (this.currentQuestion >= this.totalQuestions) {
            this.endGame();
            return;
        }
        
        // 問題カウンターを更新
        this.questionCounter.textContent = `問題 ${this.currentQuestion + 1} / ${this.totalQuestions}`;
        
        // 画像を表示
        const currentImage = this.gameImages[this.currentQuestion];
        this.gameImage.src = currentImage;
        this.gameImage.style.display = 'block';
        
        // 画像表示時間を設定
        let displayTime;
        if (this.currentDifficulty === 'easy') {
            displayTime = 1000; // 1秒
        } else if (this.currentDifficulty === 'medium') {
            displayTime = 500; // 0.5秒
        } else {
            displayTime = 200; // 0.2秒
        }
        
        setTimeout(() => {
            // 画像を非表示にしてブランク時間
            this.gameImage.style.display = 'none';
            
            setTimeout(() => {
                this.currentQuestion++;
                this.showNextImage();
            }, 500); // 0.5秒ブランク
            
        }, displayTime);
    }
    
    endGame() {
        this.gameScreen.classList.add('hidden');
        this.endScreen.classList.remove('hidden');
    }
    
    backToStart() {
        this.endScreen.classList.add('hidden');
        this.startScreen.classList.remove('hidden');
        
        // ゲーム状態をリセット
        this.currentQuestion = 0;
        this.gameImage.style.display = 'block';
    }
}

// ゲーム開始
document.addEventListener('DOMContentLoaded', () => {
    new MelonLemonGame();
});