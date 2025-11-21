// Bank Soal Total ~65 item, fokus pada Makanan, Minuman, dan Wisata Jawa Timur.
// Sandi Morse (morse) adalah kode untuk Jawaban yang Benar (answer).
// KATA DIPISAHKAN DENGAN " // " (spasi dua garis miring spasi)
const allQuestions = [
    // KULINER & MINUMAN
    { morse: ".-. / .- / .-- / --- / -.", answer: "RAWON", option1: "SOTO", option2: "GULAI", option3: "OPOR" },
    { morse: ".--. / . / -.-. / . / .-..", answer: "PECEL", option1: "LONTONG", option2: "GADO", option3: "NASI" },
    { morse: ".-. / ..- / .--- / .- / -.- // -.-. / .. / -. / --. / ..- / .-.", answer: "RUJAK CINGUR", option1: "RUJAK BUAH", option2: "GADO GADO", option3: "ASINAN" }, 
    { morse: "... / --- / - / --- // .-.. / .- / -- / --- / -. / --. / .- / -.", answer: "SOTO LAMONGAN", option1: "SOTO BANJAR", option2: "SOTO BET", option3: "SOTO JOGJA" }, 
    { morse: "-... / .- / -.- / ... / --- // -- / .- / .-.. / .- / -. / --.", answer: "BAKSO MALANG", option1: "BAKSO URAT", option2: "BAKSO TETEL", option3: "BAKSO TAHU" }, 
    { morse: "- / .- / .... / ..- // - / . / -.-", answer: "TAHU TEK", option1: "TAHU CAMPUR", option2: "TAHU BAKSO", option3: "TAHU ACAR" }, 
    { morse: ".-- / .. / -. / --. / -.- / --- // -... / .- / -... / .- / -", answer: "WINGKO BABAT", option1: "JENANG", option2: "DODOL", option3: "KLEPON" }, 
    { morse: ".- / -. / --. / ... / .-.. / .", answer: "ANGSLE", option1: "WEDANG RONDE", option2: "ES DAWET", option3: "ES CINCAU" },
    { morse: "- / .- / .--. / . // -... / --- / -. / -../ --- / .-- / --- / ... / ---", answer: "TAPE BONDOWOSO", option1: "DODOL", option2: "JENANG", option3: "WAJIK" }, 
    { morse: ".-.. / . / -../ .-. / . // -... / --- / .--- / --- / -. / . / --. / --- / .-. / ---", answer: "LEDRE BOJONEGORO", option1: "WAJIK", option2: "GETUK", option3: "KLEPON" }, 
    { morse: ".-.. / --- / -. / - / --- / -. / --. // -... / .- / .-.. / .- / .--.", answer: "LONTONG BALAP", option1: "NASI KUNING", option2: "NASI RAWON", option3: "NASI GORENG" }, 
    { morse: "--- / .-. / . / -- // --- / .-. / . / --", answer: "OREM OREM", option1: "GULE", option2: "SAYUR", option3: "KACANG" }, 
    { morse: "- / .- / .... / ..- // -.- / . / -../ .. / .-. / ..", answer: "TAHU KEDIRI", option1: "TEMPE", option2: "TAPE", option3: "DODOL" }, 
    { morse: "... / .- / - / . // -- / .- / -../ ..- / .-. / .-", answer: "SATE MADURA", option1: "SATE AYAM", option2: "SATE KAMBING", option3: "SATE BANDENG" }, 
    { morse: "-. / .- / ... / .. // -.- / .. / -.- / .. / .-..", answer: "NASI KIKIL", option1: "LONTONG", option2: "NASI RAWON", option3: "NASI GORENG" }, 
    { morse: "-.- / . / .-. / ..- / .--. / ..- / -.-", answer: "KERUPUK", option1: "ROTI", option2: "KUE", option3: "BISKUIT" }, 
    { morse: "-... / .-. / . / --", answer: "BREM", option1: "TAPE", option2: "DODOL", option3: "JENANG" },
    { morse: ".-.. / --- / -. / - / --- / -. / --. // -.- / .. / -.- / .. / .-..", answer: "LONTONG KIKIL", option1: "LONTONG BALAP", option2: "LONTONG SAYUR", option3: "LONTONG OPOR" }, 
    
    // KULINER BARU
    { morse: "-. / .- / ... / .. // -.- / .-. / .- / .-- / ..-", answer: "NASI KRAWU", option1: "NASI PECEL", option2: "NASI GULAI", option3: "NASI GANDUL" }, 
    { morse: "--- / -. / -../ . // --- / -. / -../ .", answer: "ONDE ONDE", option1: "KLEPON", option2: "GETUK", option3: "WAJIK" }, 
    { morse: ".--. / . / -.-. / . / .-.. // -- / .- / -../ .. / ..- / -.", answer: "PECEL MADIUN", option1: "PECEL LELE", option2: "SOTO MADIUN", option3: "PECEL AYAM" }, 
    { morse: ".--- / .- / -../ .- / ....", answer: "JADAH", option1: "GEMBLONG", option2: "CENIL", option3: "LUPIS" }, 
    { morse: "-... / .- / -. / -../ . / -. / --. // .--. / .-. / . / ... / - / ---", answer: "BANDENG PRESTO", option1: "BANDENG BAKAR", option2: "BANDENG GORENG", option3: "BANDENG SAYUR" }, 
    { morse: "-.- / .-. / . / - / . / -.-", answer: "KRETEK", option1: "CERUTU", option2: "ROKOK", option3: "SEGO" }, 
    { morse: "-.- / . / -../ .. / .-. / .. / .- / -.", answer: "KEDIRIAN", option1: "MADIUNAN", option2: "MALANGAN", option3: "SURABAYAN" }, 
    
    // WISATA & BUDAYA
    { morse: "-... / .-. / --- / -- / ---", answer: "BROMO", option1: "SEMERU", option2: "RINJANI", option3: "MERAPI" },
    { morse: "-.- / .- / .-- / .- / .... // .. / .--- / . / -. / --.", answer: "KAWAH IJEN", option1: "KAWAH DR", option2: "KAWAH LOR", option3: "KAWAH TENGAH" }, 
    { morse: ".--- / .- / - / .. / -- // .--. / .- / .-. / -.-", answer: "JATIM PARK", option1: "DUNIA FANTASI", option2: "TRANS STUDIO", option3: "DUFANT" }, 
    { morse: "-... / .- / - / ..-", answer: "BATU", option1: "MALANG", option2: "KEDIRI", option3: "PROBOLINGGO" },
    { morse: "-- / ..- / ... / . / ..- / -- // .- / -. / --. / -.- / .. / -.-", answer: "MUSEUM ANGKUT", option1: "MUSEUM KERETA", option2: "MUSEUM MOBIL", option3: "MUSEUM BUS" }, 
    { morse: ".-. / . / --- / --. // .--. / --- / -. / --- / .-. / --- / --. / ---", answer: "REOG PONOROGO", option1: "BARONG", option2: "KUDA", option3: "JATHIL" }, 
    { morse: "... / ..- / .-. / .- / -... / .- / -.-- / .-", answer: "SURABAYA", option1: "BANDUNG", option2: "SEMARANG", option3: "MEDAN" },
    { morse: "- / ..- / -- / .--. / .- / -.- // ... / . / .-- / ..-", answer: "TUMPAK SEWU", option1: "NIAGARA", option2: "MADAKARIPURA", option3: "COBANR" }, 
    { morse: "... / ..- / .-. / .- // -- / .- / -../ ..-", answer: "SURA MADU", option1: "JEMBATAN", option2: "PELABUHAN", option3: "BANDARA" }, 
    { morse: "- / . / .-.. / ..- / -.- // .... / .. / .--- / .- / ..-", answer: "TELUK HIJAU", option1: "PANTAI", option2: "DANAU", option3: "SUNGAI" }, 
    { morse: ".--. / ..- / .-.. / .- / ..- // -- / . / .-. / .- / ....", answer: "PULAU MERAH", option1: "PANTAI", option2: "BUKIT", option3: "SUNGAI" }, 
    { morse: "-.- / .- / .-- / .- / .... // .-.. / .- / .--. / .. / -. / -../ ---", answer: "KAWAH LAPINDO", option1: "LUMPUR", option2: "KAWAH", option3: "GUNUNG" }, 
    { morse: "-... / .- / -.-- / ..- / .-- / .- / -. / --. / ..", answer: "BANYUWANGI", option1: "JEMBER", option2: "LUMAJANG", option3: "SITUBONDO" },
    { morse: "- / .- / -- / .- / -. // ... / .- / ..-. / .- / .-. / .. // .--. / .-. / .. / --. / . / -.", answer: "TAMAN SAFARI PRIGEN", option1: "JATIM PARK", option2: "RAGUNAN", option3: "ZOO" }, 
    { morse: "-.- / . / .-. / .- / .--. / .- / -. // ... / .- / .--. / ..", answer: "KERAPAN SAPI", option1: "PACUAN KUDA", option2: "BALAP LIAR", option3: "BALAP MOTOR" }, 
    { morse: "... / ..- / -. / .- / -. // -... / --- / -. / .- / -. / --.", answer: "SUNAN BONANG", option1: "SUNAN GIRI", option2: "SUNAN AMPEL", option3: "SUNAN KALIJAGA" }, 
    { morse: ".--. / .- / -. / - / .- / .. // .--. / .- / .--. / ..- / -- / .-", answer: "PANTAI PAPUMA", option1: "PANTAI PARANGTRITIS", option2: "PANTAI SANUR", option3: "PANTAI KUTA" }, 
    
    // WISATA BARU
    { morse: "-.- / .- / .-. / .- / .--. / .- / -. // ... / .- / .--. / ..", answer: "KARAPAN SAPI", option1: "TARI REOG", option2: "TARI PENDET", option3: "TARI SAMAN" }, 
    { morse: "--. / ..- / -. / ..- / -. / --. // .. / .--- / . / -. / --.", answer: "GUNUNG IJEN", option1: "GUNUNG BROMO", option2: "GUNUNG SEMERU", option3: "GUNUNG ARJUNA" }, 
    { morse: ".-- / -... / .-..", answer: "WBL", option1: "JATIM PARK", option2: "ANCOL", option3: "DUFAN" },
    { morse: "-.-. / .- / -. -../ .. // .--. / . / -. / .- / - / .- / .-. / .- / -.", answer: "CANDI PENATARAN", option1: "CANDI BOROBUDUR", option2: "CANDI PRAMBANAN", option3: "CANDI SINGOSARI" }, 
    { morse: ".--- / .- / - / .. / -- // .--. / .- / .-. / -.- // -../ ..- / .-", answer: "JATIM PARK DUA", option1: "JATIM PARK SATU", option2: "JATIM PARK TIGA", option3: "MUSEUM SATWA" }, 
    { morse: ".--- / .- / - / .. / -- // .--. / .- / .-. / -.- // ... / .- / - / ..-", answer: "JATIM PARK SATU", option1: "JATIM PARK DUA", option2: "JATIM PARK TIGA", option3: "MUSEUM SATWA" }, 
    { morse: "- / .- / -- / .- / -. // -.- / .- / -.- / .. / -- / .- / -.", answer: "TAMAN KAKIMAN", option1: "TAMAN BUNGA", option2: "TAMAN HEWAN", option3: "TAMAN ALAM" }, 
    { morse: ".--. / .- / -. / - / .- / .. // -.- / . / -. .--- / . / .-. / .- / -.", answer: "PANTAI KENJERAN", option1: "PANTAI BALI", option2: "PANTAI LOMBOK", option3: "PANTAI SULAWESI" }, 
    { morse: "-... / .- / .-.. / .- / -.-", answer: "BALAK", option1: "BAMBU", option2: "KAYU", option3: "BATU" },
    { morse: ".--- / .- / .-- / .- // - / .. / -- / ..- / .-.", answer: "JAWA TIMUR", option1: "JAWA TENGAH", option2: "JAWA BARAT", option3: "SUMATERA" }, 
    { morse: ".--- / . / -- / -... / . / .-.", answer: "JEMBER", option1: "MALANG", option2: "KEDIRI", option3: "BATU" },
    { morse: "-.- / . / .-.. / ..- / -../", answer: "KELUD", option1: "BROMO", option2: "SEMERU", option3: "ARJUNA" },
    { morse: "- / ..- / -... / .- / -.", answer: "TUBAN", option1: "GRESIK", option2: "SIDOARJO", option3: "BOJONEGORO" },
];

const QUESTIONS_TO_SELECT = 30; // Jumlah soal yang akan dimainkan
const TIME_LIMIT = 45; // Waktu per soal
let timerId;

let selectedQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let userName = '';

// Mendapatkan elemen HTML
const startScreen = document.getElementById('start-screen');
const mainGame = document.getElementById('main-game');
const endScreen = document.getElementById('end-screen');
const finalScoreDisplay = document.getElementById('final-score');
const finalUserName = document.getElementById('final-user-name');

const nameInput = document.getElementById('name-input');
const startButton = document.getElementById('start-button');
const gameTitle = document.getElementById('game-title');
const timerDisplay = document.getElementById('timer-display');

const morseDisplay = document.getElementById('morse-code');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');

const feedbackMessage = document.getElementById('feedback-message');
const scoreDisplay = document.getElementById('score');
const questionNumberDisplay = document.getElementById('question-number-display');

// --- LOGIKA HELPER ---

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Fungsi untuk memilih N soal secara acak dari bank soal (~65 -> 30)
function selectRandomQuestions(allQs, count) {
    // Mengacak bank soal penuh
    shuffleArray(allQs); 
    // Mengambil hanya jumlah yang diminta (30 soal)
    return allQs.slice(0, count);
}

function stopTimer() {
    clearInterval(timerId);
}

function startTimer() {
    let timeLeft = TIME_LIMIT;
    timerDisplay.textContent = timeLeft;
    timerDisplay.classList.remove('text-red-700');

    stopTimer();

    timerId = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 10) {
            // Beri warna merah saat waktu hampir habis
            timerDisplay.classList.add('text-red-700'); 
        } else {
            timerDisplay.classList.remove('text-red-700');
        }

        if (timeLeft <= 0) {
            timerExpired();
        }
    }, 1000);
}

function timerExpired() {
    stopTimer();
    checkAnswer(''); // Jawaban kosong menandakan waktu habis
}

// --- LOGIKA GAME UTAMA ---

function initializeGame() {
    // Pilih 30 soal acak dari bank soal yang tersedia
    selectedQuestions = selectRandomQuestions(allQuestions.slice(), QUESTIONS_TO_SELECT);
    currentQuestionIndex = 0;
    loadNewQuestion();
}

window.resetGame = function() {
    // Fungsi ini dipanggil dari tombol 'Kembali ke Awal'
    stopTimer(); 
    
    endScreen.classList.add('hidden');
    mainGame.classList.add('hidden'); 
    startScreen.classList.remove('hidden');

    // Reset state
    score = 0;
    userName = '';
    nameInput.value = '';
    startButton.disabled = true;
    scoreDisplay.textContent = score; 
}

window.startGame = function() {
    // Fungsi ini dipanggil dari tombol 'Mulai Tantangan' dan 'Main Lagi'
    const name = nameInput.value.trim();
    if (name) {
        userName = name;
        
        gameTitle.innerHTML = `Tebak Sandi Morse, ${userName}!`;
        
        startScreen.classList.add('hidden');
        endScreen.classList.add('hidden'); // Sembunyikan end screen jika ada
        mainGame.classList.remove('hidden');

        score = 0;
        scoreDisplay.textContent = score; 
        initializeGame(); 
    }
}


window.loadNewQuestion = function() {
    // Cek akhir game (setelah 30 soal)
    if (currentQuestionIndex >= QUESTIONS_TO_SELECT) { 
        stopTimer();
        finalScoreDisplay.textContent = score;
        finalUserName.textContent = userName;
        mainGame.classList.add('hidden');
        endScreen.classList.remove('hidden');
        return;
    }
    
    startTimer();

    const currentQ = selectedQuestions[currentQuestionIndex];
    
    // Menampilkan Sandi Morse (Kode untuk Jawaban)
    morseDisplay.textContent = currentQ.morse;

    // Tampilkan nomor soal saat ini
    questionNumberDisplay.textContent = `${currentQuestionIndex + 1}/${QUESTIONS_TO_SELECT}`;

    // Kumpulkan semua opsi dan acak
    const allOptions = [
        currentQ.answer, 
        currentQ.option1, 
        currentQ.option2, 
        currentQ.option3
    ];
    shuffleArray(allOptions);

    // Hapus opsi sebelumnya dan buat tombol baru
    optionsContainer.innerHTML = '';
    allOptions.forEach(option => {
        const button = document.createElement('button');
        button.className = 'button-option shadow-md';
        button.textContent = option;
        button.onclick = () => checkAnswer(option); 
        optionsContainer.appendChild(button);
    });

    // Reset UI Next Button dan Feedback
    nextButton.classList.add('hidden'); 
    nextButton.classList.remove('next-correct', 'next-default');
    feedbackMessage.classList.add('hidden');
    feedbackMessage.classList.remove('correct-msg', 'incorrect-msg');
}

// Fungsi untuk mengecek jawaban (menerima jawaban yang dipilih)
window.checkAnswer = function(selectedAnswer) {
    stopTimer(); 

    const currentQ = selectedQuestions[currentQuestionIndex];
    // Normalisasi jawaban untuk perbandingan (menghilangkan spasi dan konversi ke huruf besar)
    const correctAnswer = currentQ.answer.toUpperCase().replace(/\s/g, ''); 
    const selectedNormalized = selectedAnswer.toUpperCase().replace(/\s/g, '');

    // Nonaktifkan semua tombol opsi dan tandai jawaban
    const optionButtons = optionsContainer.querySelectorAll('.button-option');
    optionButtons.forEach(btn => {
        btn.disabled = true;
        // Gunakan jawaban ASLI untuk menampilkan tombol
        if (btn.textContent.toUpperCase() === currentQ.answer.toUpperCase()) { 
            btn.classList.add('correct-btn');
        } else if (btn.textContent.toUpperCase() === selectedAnswer.toUpperCase()) {
            btn.classList.add('incorrect-btn');
        }
    });

    // Tampilkan pesan feedback
    feedbackMessage.classList.remove('hidden');

    // Cek kebenaran menggunakan nilai yang dinormalisasi (tanpa spasi)
    let isCorrect = (selectedNormalized === correctAnswer);

    // Atur skor dan feedback
    nextButton.classList.remove('next-correct', 'next-default');
    
    if (isCorrect) {
        score++;
        feedbackMessage.classList.remove('incorrect-msg');
        feedbackMessage.classList.add('correct-msg');
        feedbackMessage.textContent = `BENAR! Jawaban Anda tepat. Skor +1.`; 
        nextButton.classList.add('next-correct');
        nextButton.textContent = 'Lanjut ke Soal Berikutnya';
    } else {
        // PENGURANGAN SKOR DIHAPUS - Skor tidak berkurang jika salah.
        feedbackMessage.classList.remove('correct-msg');
        feedbackMessage.classList.add('incorrect-msg');
        
        if (selectedAnswer === '') {
            feedbackMessage.textContent = `WAKTU HABIS! Jawaban yang benar adalah: ${currentQ.answer}. Skor tetap.`;
        } else {
            feedbackMessage.textContent = `SALAH. Jawaban yang benar adalah: ${currentQ.answer}. Skor tetap.`;
        }
        nextButton.classList.add('next-default'); 
        nextButton.textContent = 'Soal Selanjutnya (Coba Lagi!)';
    }

    scoreDisplay.textContent = score;
    currentQuestionIndex++;
    
    nextButton.classList.remove('hidden'); 
}

// --- EVENT LISTENERS ---

// Listener untuk mengaktifkan tombol Start saat nama diisi
nameInput.addEventListener('input', () => {
    startButton.disabled = nameInput.value.trim() === '';
});

// Listener untuk memulai game dengan tombol Enter
nameInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter' && !startButton.disabled) {
        startGame();
    }
});