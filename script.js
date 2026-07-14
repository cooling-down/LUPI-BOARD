// ==========================================
// 1. DATABASE KARTU LUPI
// ==========================================
let masterTumpukanKartu = {
    penghargaan: [
        { teks: "Kamu memahami bahwa pajak digunakan untuk membangun Indonesia. Tahukah Kamu? Pajak membantu membiayai pembangunan jalan, jembatan, sekolah, rumah sakit, dan fasilitas umum lainnya.", efek: 2 },
        { teks: "Kamu mengikuti kegiatan edukasi tentang pajak. Tahukah Kamu? Belajar tentang pajak membantu kita memahami peran sebagai warga negara yang baik.", efek: 2 },
        { teks: "Kamu membagikan informasi tentang pentingnya pajak kepada orang lain. Tahukah Kamu? Semakin banyak orang memahami pajak, semakin besar manfaatnya bagi pembangunan.", efek: 2 },
        { teks: "Kamu mengetahui manfaat pajak dalam kehidupan sehari-hari. Tahukah Kamu? Pajak digunakan untuk membiayai pelayanan publik yang dinikmati masyarakat.", efek: 2 },
        { teks: "Kamu berhasil menjawab pertanyaan tentang pajak dengan benar. Tahukah Kamu? Memahami pajak sejak dini membantu membangun budaya sadar pajak.", efek: 2 },
        { teks: "Kamu menjaga fasilitas umum yang dibangun dari pajak. Tahukah Kamu? Menjaga fasilitas umum berarti ikut menghargai hasil pembangunan.", efek: 2 },
        { teks: "Kamu memahami bahwa pajak merupakan bentuk gotong royong. Tahukah Kamu? Pajak digunakan untuk kepentingan seluruh masyarakat.", efek: 2 },
        { teks: "Kamu aktif mengikuti permainan edukasi pajak. Tahukah Kamu? Belajar sambil bermain membuat materi lebih mudah dipahami.", efek: 2 },
        { teks: "Kamu memahami bahwa pajak membantu meningkatkan kesejahteraan masyarakat. Tahukah Kamu? Dana pajak digunakan untuk berbagai program pelayanan masyarakat.", efek: 2 },
        { teks: "Kamu berhasil menjadi Generasi Sadar Pajak! Tahukah Kamu? Kesadaran pajak dimulai dari memahami manfaat pajak dalam kehidupan sehari-hari.", efek: 2 }
    ],
    tantangan: [
        { teks: "Kamu belum mengetahui manfaat pajak bagi pembangunan negara. Yuk Belajar! Pajak digunakan untuk membangun jalan, sekolah, rumah sakit, dan fasilitas umum lainnya.", efek: -2 },
        { teks: "Kamu melewatkan kesempatan mengikuti edukasi perpajakan. Yuk Belajar! Semakin sering belajar tentang pajak, semakin mudah memahami manfaatnya.", efek: -2 },
        { teks: "Jawabanmu kurang tepat. Coba pelajari lagi, ya! Yuk Belajar! Tidak apa-apa salah. Belajar adalah langkah pertama untuk menjadi Generasi Sadar Pajak.", efek: -2 },
        { teks: "Kamu belum memahami fungsi pajak dalam kehidupan sehari-hari. Yuk Belajar! Pajak membantu pemerintah menyediakan pelayanan untuk masyarakat.", efek: -2 },
        { teks: "Kamu lupa bahwa pajak digunakan untuk kepentingan bersama. Yuk Belajar! Pajak merupakan bentuk gotong royong seluruh masyarakat untuk membangun Indonesia.", efek: -2 },
        { teks: "Kamu belum memahami tujuan Inklusi Kesadaran Pajak. Yuk Belajar! Inklusi Kesadaran Pajak bertujuan mengenalkan pentingnya pajak melalui proses edukasi.", efek: -2 },
        { teks: "Kamu belum berani menjawab pertanyaan pajak. Yuk Belajar! Jangan takut mencoba. Setiap jawaban akan menambah pengetahuanmu.", efek: -2 },
        { teks: "Kamu masih perlu belajar tentang jenis-jenis pajak. Yuk Belajar! Ada berbagai jenis pajak yang digunakan untuk mendukung pembangunan negara.", efek: -2 },
        { teks: "Kamu kurang aktif mengikuti permainan edukasi pajak. Yuk Belajar! Belajar akan lebih menyenangkan jika dilakukan bersama.", efek: -2 },
        { teks: "Masih banyak hal tentang pajak yang perlu kamu pelajari. Yuk Belajar! Ayo lanjutkan permainan dan jadilah Generasi Sadar Pajak!", efek: -2 }
    ],
    fakta: [
        { teks: "Fakta Pajak: Pajak merupakan sumber utama penerimaan negara yang digunakan untuk membiayai pembangunan dan pelayanan kepada masyarakat.", efek: 0 },
        { teks: "Fakta Pajak: Jalan raya, jembatan, sekolah, rumah sakit, dan taman kota merupakan contoh fasilitas yang dibangun dari penerimaan pajak.", efek: 0 },
        { teks: "Fakta Pajak: Membayar pajak merupakan salah satu bentuk gotong royong untuk mendukung pembangunan Indonesia.", efek: 0 },
        { teks: "Fakta Pajak: Pajak digunakan untuk membiayai pendidikan agar masyarakat memperoleh layanan belajar yang lebih baik.", efek: 0 },
        { teks: "Fakta Pajak: Dana pajak juga digunakan untuk meningkatkan pelayanan kesehatan masyarakat.", efek: 0 }
    ],
    kuis: [
        { pertanyaan: "Apa manfaat pajak bagi negara?", opsi: ["Untuk membangun fasilitas umum", "Untuk membeli barang pribadi", "Untuk kepentingan perusahaan"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Siapa yang menikmati manfaat pembangunan dari pajak?", opsi: ["Pemerintah saja", "Seluruh masyarakat", "Pegawai pajak saja"], jawabanBenar: 1, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Contoh fasilitas yang dibangun dari pajak adalah?", opsi: ["Jalan raya", "Rumah pribadi", "Toko"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Mengapa kita perlu memahami pentingnya pajak?", opsi: ["Agar lebih peduli terhadap pembangunan", "Agar mendapat hadiah", "Agar tidak belajar"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Pajak digunakan untuk?", opsi: ["Kepentingan bersama", "Kepentingan pribadi", "Kepentingan satu kelompok"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Siapa yang memperoleh manfaat dari pajak?", opsi: ["Masyarakat", "Pedagang saja", "Wisatawan saja"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Program yang bertujuan mengenalkan pentingnya pajak melalui pendidikan disebut?", opsi: ["Pajak Bertutur", "Indonesia Pintar", "Merdeka Belajar"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Belajar tentang pajak sebaiknya dilakukan?", opsi: ["Saat sudah bekerja saja", "Sejak dini dan secara berkelanjutan", "Tidak perlu belajar"], jawabanBenar: 1, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Pajak merupakan bentuk?", opsi: ["Gotong royong", "Persaingan", "Hukuman"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Kesadaran pajak berarti?", opsi: ["Memahami pentingnya pajak bagi negara", "Menghindari pajak", "Tidak peduli terhadap pajak"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Salah satu manfaat pajak adalah?", opsi: ["Membiayai pendidikan", "Membeli kendaraan pribadi", "Membangun rumah pribadi"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Belajar pajak melalui permainan membuat belajar menjadi?", opsi: ["Menyenangkan", "Membosankan", "Sulit dipahami"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Siapa yang bertanggung jawab menjaga fasilitas umum?", opsi: ["Semua masyarakat", "Pemerintah saja", "Petugas kebersihan saja"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Apa tujuan Inklusi Kesadaran Pajak?", opsi: ["Meningkatkan pemahaman dan kesadaran pajak melalui edukasi", "Menambah jumlah pegawai pajak", "Mengurangi pembangunan"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 },
        { pertanyaan: "Media edukasi membantu seseorang?", opsi: ["Lebih mudah memahami materi", "Menjadi cepat bosan", "Tidak perlu belajar"], jawabanBenar: 0, efekBenar: 1, efekSalah: -1 }
    ]
};

let tumpukanKartuAktif = {
    penghargaan: [],
    tantangan: [],
    fakta: [],
    kuis: []
};

function drawCard(cardType) {
    if (!tumpukanKartuAktif[cardType] || tumpukanKartuAktif[cardType].length === 0) {
        tumpukanKartuAktif[cardType] = JSON.parse(JSON.stringify(masterTumpukanKartu[cardType]));
    }
    const randomIndex = Math.floor(Math.random() * tumpukanKartuAktif[cardType].length);
    return tumpukanKartuAktif[cardType].splice(randomIndex, 1)[0];
}

// ==========================================
// 1b. TIMEOUT & INTERVAL TRACKER (PENCEGAH GHOST MOVES & BOT STUCK)
// ==========================================
let activeTimeouts = [];
let activeIntervals = [];
let pendingBotTimeoutId = null;
let isModalOpen = false;
let isProcessingTurn = false; // Mengunci semua input selama turn sedang diproses
let winners = [];             // Mencatat urutan finish pemain secara presisi
let currentModalId = 0;       // Token unik per modal – mencegah double-processing human+bot

function setGameTimeout(fn, delay) {
    const id = setTimeout(() => {
        activeTimeouts = activeTimeouts.filter(t => t !== id);
        fn();
    }, delay);
    activeTimeouts.push(id);
    return id;
}

function clearAllGameTimeouts() {
    activeTimeouts.forEach(id => clearTimeout(id));
    activeTimeouts = [];
}

function setGameInterval(fn, delay) {
    const id = setInterval(fn, delay);
    activeIntervals.push(id);
    return id;
}

function clearAllGameIntervals() {
    activeIntervals.forEach(id => clearInterval(id));
    activeIntervals = [];
}

// ==========================================
// 2. STATE PERMAINAN & DATA PEMAIN
// ==========================================
let activePlayers = [];
let currentPlayerIndex = 0;
let totalPlayersCount = 4;
let playerProgress = {}; // Stores arrays of 4 elements: [0, 0, 0, 0] representing piece step indices
let isRolling = false;
let currentRollResult = 0;
let hasRolled = false;

const masterPlayersData = [
    { id: 1, name: "Player 1 (Ungu)", color: "#705a70", piece: "beruang.png" },
    { id: 2, name: "Player 2 (Merah)", color: "#c0392b", piece: "kumbang.png" },
    { id: 3, name: "Player 3 (Hijau)", color: "#27ae60", piece: "dinosaurus.png" },
    { id: 4, name: "Player 4 (Biru)", color: "#2980b9", piece: "paus.png" }
];

// ==========================================
// 2b. SISTEM AUDIO (SFX)
// ==========================================
const ludoSFX = {
    kocok: new Audio('assets/sounds/kocok-dadu.mp3'),
    jalan: new Audio('assets/sounds/pion-berjalan.mp3'),
    makan: new Audio('assets/sounds/pion-makan-lawan.mp3'),
    kandang: new Audio('assets/sounds/pion-masuk-kandang.mp3'),
    finish: new Audio('assets/sounds/pion-finish.mp3'),
    kartu: new Audio('assets/sounds/buka-kartu.mp3'),
    benar: new Audio('assets/sounds/jawaban-benar.mp3'),
    salah: new Audio('assets/sounds/jawaban-salah.mp3')
};

/**
 * Memutar efek suara dengan aman.
 * Menyetel currentTime = 0 agar suara bisa di-replay dengan cepat (spam-safe).
 * Menangani error autoplay policy browser secara diam-diam.
 * @param {string} soundName - Key dari objek ludoSFX
 */
function playSFX(soundName) {
    const originalAudio = ludoSFX[soundName];
    if (!originalAudio) return;

    if (soundName === 'jalan') {
        // Teknik Audio Cloning (Polifoni):
        // Setiap langkah membutuhkan instance audio mandiri agar tidak saling
        // memotong. cloneNode(true) membuat salinan ringan yang diputar sekali
        // lalu di-garbage-collect otomatis oleh browser.
        const clonedAudio = originalAudio.cloneNode(true);
        clonedAudio.play().catch(err =>
            console.warn(`[LUPI SFX] Tidak dapat memutar clone 'jalan':`, err.message)
        );
    } else {
        // Untuk SFX lain: reset ke detik 0 lalu putar (mode standar)
        originalAudio.currentTime = 0;
        originalAudio.play().catch(error =>
            console.warn(`[LUPI SFX] Tidak dapat memutar '${soundName}':`, error.message)
        );
    }
}

/**
 * Menghentikan efek suara secara paksa dan seketika.
 * Berguna untuk suara yang durasinya lebih panjang dari aksi visual (mis. kocok dadu).
 * @param {string} soundName - Key dari objek ludoSFX
 */
function stopSFX(soundName) {
    const audio = ludoSFX[soundName];
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
}

// Circular path of 36 cells around the board
const circularPath = [
    { r: 4, c: 0 }, { r: 4, c: 1 }, { r: 4, c: 2 }, { r: 4, c: 3 },
    { r: 3, c: 4 }, { r: 2, c: 4 }, { r: 1, c: 4 }, { r: 0, c: 4 },
    { r: 0, c: 5 },
    { r: 0, c: 6 }, { r: 1, c: 6 }, { r: 2, c: 6 }, { r: 3, c: 6 },
    { r: 4, c: 7 }, { r: 4, c: 8 }, { r: 4, c: 9 }, { r: 4, c: 10 },
    { r: 5, c: 10 },
    { r: 6, c: 10 }, { r: 6, c: 9 }, { r: 6, c: 8 }, { r: 6, c: 7 },
    { r: 7, c: 6 }, { r: 8, c: 6 }, { r: 9, c: 6 }, { r: 10, c: 6 },
    { r: 10, c: 5 },
    { r: 10, c: 4 }, { r: 9, c: 4 }, { r: 8, c: 4 }, { r: 7, c: 4 },
    { r: 6, c: 3 }, { r: 6, c: 2 }, { r: 6, c: 1 }, { r: 6, c: 0 },
    { r: 5, c: 0 }
];
const pathIconCells = [
    // Tantangan (warning sign)
    { r: 4, c: 0, icon: "tanda_bahaya.png", type: "tantangan" },
    { r: 0, c: 6, icon: "tanda_bahaya.png", type: "tantangan" },
    { r: 6, c: 10, icon: "tanda_bahaya.png", type: "tantangan" },
    { r: 10, c: 4, icon: "tanda_bahaya.png", type: "tantangan" },

    // Kuis (star)
    { r: 0, c: 4, icon: "bintang.png", type: "kuis" },
    { r: 4, c: 10, icon: "bintang.png", type: "kuis" },
    { r: 9, c: 6, icon: "bintang.png", type: "kuis" },
    { r: 6, c: 0, icon: "bintang.png", type: "kuis" },

    // Penghargaan (tree)
    { r: 2, c: 4, icon: "pohon.png", type: "penghargaan" },
    { r: 4, c: 8, icon: "pohon.png", type: "penghargaan" },
    { r: 7, c: 6, icon: "pohon.png", type: "penghargaan" },
    { r: 6, c: 2, icon: "pohon.png", type: "penghargaan" },

    // Fakta (building)
    { r: 4, c: 3, icon: "gedung.png", type: "fakta" },
    { r: 3, c: 6, icon: "gedung.png", type: "fakta" },
    { r: 6, c: 7, icon: "gedung.png", type: "fakta" },
    { r: 7, c: 4, icon: "gedung.png", type: "fakta" }
];

function setupNavigation() {
    document.getElementById('btn-to-rules').addEventListener('click', () => {
        document.getElementById('screen-cover').classList.add('hidden');
        document.getElementById('screen-rules').classList.remove('hidden');
    });

    document.getElementById('btn-to-setup').addEventListener('click', () => {
        document.getElementById('screen-rules').classList.add('hidden');
        document.getElementById('screen-setup').classList.remove('hidden');
        resetPlayerSelection();
    });

    setupPlayerSelection();

    document.getElementById('btn-start-game').addEventListener('click', () => {
        document.getElementById('screen-setup').classList.add('hidden');
        document.getElementById('screen-game').classList.remove('hidden');

        // Setup pemain saat game dimulai dari input form
        activePlayers = [];
        for (let i = 1; i <= totalPlayersCount; i++) {
            const nameEl = document.getElementById(`player-name-${i}`);
            const typeEl = document.getElementById(`player-type-${i}`);
            const name = nameEl.value.trim() || `Player ${i}`;
            const isBot = typeEl.value === 'bot';

            const baseData = masterPlayersData.find(p => p.id === i);
            activePlayers.push({
                id: i,
                name: name,
                color: baseData.color,
                piece: baseData.piece,
                isBot: isBot
            });
        }

        currentPlayerIndex = 0;
        playerProgress = {};
        masterPlayersData.forEach(player => {
            playerProgress[player.id] = [0, 0, 0, 0];
        });

        initBoard();
        updateTurnDisplay();
        updateDiceVisibility();
        document.getElementById('game-status').innerText = `Game dimulai! Giliran ${activePlayers[0].name}.`;

        // Trigger check bot turn if player 1 is bot
        checkAndTriggerBotTurn();
    });

    // Reset button on victory screen
    document.getElementById('btn-restart').addEventListener('click', () => {
        restartGame();
    });

    // Restart button in-game
    document.getElementById('btn-restart-game').addEventListener('click', () => {
        if (confirm("Apakah Anda yakin ingin mengulang permainan?")) {
            restartGame();
        }
    });
}

function restartGame() {
    // 1. Hentikan semua timer dan animasi
    clearAllGameTimeouts();
    clearAllGameIntervals();

    // Stop all SFX
    Object.keys(ludoSFX).forEach(key => stopSFX(key));

    // 2. Reset status variables
    isRolling = false;
    currentRollResult = 0;
    hasRolled = false;
    currentPlayerIndex = 0;
    isModalOpen = false;
    isProcessingTurn = false; // Reset flag processing turn
    winners = [];             // Reset array winners
    currentModalId = 0;       // Reset modal token

    // 3. Reset card deck
    tumpukanKartuAktif = {
        penghargaan: [],
        tantangan: [],
        fakta: [],
        kuis: []
    };

    // 4. Reset progress
    playerProgress = {};
    masterPlayersData.forEach(player => {
        playerProgress[player.id] = [0, 0, 0, 0];
    });

    // 5. Bersihkan visual papan dan hapus bidak
    document.querySelectorAll('.piece-img').forEach(el => el.remove());
    document.querySelectorAll('.cell').forEach(cell => cell.classList.remove('stacked'));

    // 6. Sembunyikan layar game, tampilkan setup
    document.getElementById('screen-game').classList.add('hidden');
    document.getElementById('screen-victory').classList.add('hidden');
    document.getElementById('screen-rules').classList.add('hidden');
    document.getElementById('screen-cover').classList.add('hidden');
    document.getElementById('screen-setup').classList.remove('hidden');

    resetPlayerSelection();
}

function resetPlayerSelection() {
    totalPlayersCount = 2;
    document.querySelectorAll('.btn-count-select').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.players, 10) === 2);
    });

    for (let i = 1; i <= 4; i++) {
        const row = document.getElementById(`setup-row-${i}`);
        const nameEl = document.getElementById(`player-name-${i}`);
        const typeEl = document.getElementById(`player-type-${i}`);

        if (i <= 2) {
            row.classList.remove('disabled');
            nameEl.disabled = false;
            nameEl.value = `Player ${i}`;
            typeEl.disabled = false;
            typeEl.value = 'human';
        } else {
            row.classList.add('disabled');
            nameEl.disabled = true;
            nameEl.value = '';
            typeEl.disabled = true;
            typeEl.value = 'human';
        }
    }
}

function setupPlayerSelection() {
    const buttons = document.querySelectorAll('.btn-count-select');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const count = parseInt(btn.dataset.players, 10);
            totalPlayersCount = count;

            buttons.forEach(b => b.classList.toggle('active', b === btn));

            for (let i = 1; i <= 4; i++) {
                const row = document.getElementById(`setup-row-${i}`);
                const nameEl = document.getElementById(`player-name-${i}`);
                const typeEl = document.getElementById(`player-type-${i}`);

                if (i <= count) {
                    row.classList.remove('disabled');
                    nameEl.disabled = false;
                    if (nameEl.value === '') nameEl.value = `Player ${i}`;
                    typeEl.disabled = false;
                } else {
                    row.classList.add('disabled');
                    nameEl.disabled = true;
                    nameEl.value = '';
                    typeEl.disabled = true;
                }
            }
        });
    });
}

// ==========================================
// 4. LOGIKA DADU & GILIRAN
// ==========================================
function setupDice() {
    const statusBox = document.getElementById('game-status');

    document.querySelectorAll('.dice-visual').forEach(diceVisual => {
        diceVisual.addEventListener('click', () => {
            const currentPlayer = activePlayers[currentPlayerIndex];
            const dicePlayerId = parseInt(diceVisual.dataset.playerId, 10);

            // FIX 1 & 2: Tambahkan guard isProcessingTurn dan isPlayerFinished
            if (isRolling || isModalOpen || isProcessingTurn || !currentPlayer || dicePlayerId !== currentPlayer.id || hasRolled || currentPlayer.isBot) return;
            if (isPlayerFinished(currentPlayer.id)) return;

            rollCurrentPlayerDice(currentPlayer, diceVisual, statusBox);
        });
    });
}

function rollCurrentPlayerDice(currentPlayer, diceVisual, statusBox) {
    isRolling = true;
    statusBox.innerText = "Mengocok dadu...";
    playSFX('kocok'); // ▶ SFX: kocok dadu dimulai bersamaan dengan animasi
    diceVisual.classList.add('rolling');

    const diceInterval = setGameInterval(() => {
        const randomFace = Math.floor(Math.random() * 6) + 1;
        diceVisual.src = `assets/images/dadu${randomFace}.jpeg`;
    }, 100);

    setGameTimeout(() => {
        stopSFX('kocok'); // ■ SFX: hentikan paksa suara kocok tepat saat animasi visual selesai
        clearInterval(diceInterval);
        activeIntervals = activeIntervals.filter(i => i !== diceInterval);
        diceVisual.classList.remove('rolling');

        const finalResult = Math.floor(Math.random() * 6) + 1;
        diceVisual.src = `assets/images/dadu${finalResult}.jpeg`;
        isRolling = false;

        prosesHasilDadu(finalResult, statusBox);
    }, 1000);
}

function prosesHasilDadu(angka, statusBox) {
    const currentPlayer = activePlayers[currentPlayerIndex];
    if (!currentPlayer) return;

    currentRollResult = angka;
    hasRolled = true;

    // Check if the player has any valid moves
    const valid = hasValidMoves(currentPlayer.id, angka);

    if (!valid) {
        if (angka === 6) {
            statusBox.innerText = `${currentPlayer.name} mendapat angka 6 tetapi tidak ada bidak yang bisa digerakkan! Dapat lempar lagi.`;
            hasRolled = false; // Reset so they can roll again

            // Bot rolls again!
            checkAndTriggerBotTurn();
        } else {
            statusBox.innerText = `${currentPlayer.name} mendapat angka ${angka}. Tidak ada bidak aktif di luar base! Giliran berganti.`;
            setGameTimeout(() => {
                hasRolled = false;
                nextTurn();
            }, 1500);
        }
    } else {
        if (angka === 6) {
            statusBox.innerText = `${currentPlayer.name} mendapat angka 6! Klik bidak di base untuk keluar, atau klik bidak aktif untuk melangkah.`;
        } else {
            statusBox.innerText = `${currentPlayer.name} mendapat angka ${angka}! Klik salah satu bidak aktif untuk melangkah.`;
        }

        // Highlight movable pieces
        highlightMovablePieces(currentPlayer.id, angka);

        // If it is Bot, automate the choice
        if (currentPlayer.isBot) {
            // Simpan snapshot index agar tidak salah pemain jika giliran berubah
            const botPlayerIndex = currentPlayerIndex;
            setGameTimeout(() => {
                // Batalkan jika giliran sudah berpindah ke pemain lain
                if (currentPlayerIndex !== botPlayerIndex) return;
                if (isProcessingTurn || isModalOpen) return;

                const progress = playerProgress[currentPlayer.id] || [0, 0, 0, 0];
                const validIndices = [];
                progress.forEach((step, index) => {
                    let canMove = false;
                    if (step === 0) {
                        if (angka === 6) canMove = true;
                    } else if (step > 0 && step < 39) {
                        if (step + angka <= 39) canMove = true;
                    }
                    if (canMove) validIndices.push(index);
                });

                if (validIndices.length > 0) {
                    // Try to get a piece out of base first if we rolled a 6
                    let chosenIndex = -1;
                    if (angka === 6) {
                        const baseIndex = validIndices.find(idx => progress[idx] === 0);
                        if (baseIndex !== undefined) {
                            chosenIndex = baseIndex;
                        }
                    }

                    if (chosenIndex === -1) {
                        chosenIndex = validIndices[Math.floor(Math.random() * validIndices.length)];
                    }

                    onPieceClick(currentPlayer.id, chosenIndex);
                }
            }, 1200);
        }
    }
}

function nextTurn() {
    if (pendingBotTimeoutId) {
        clearTimeout(pendingBotTimeoutId);
        pendingBotTimeoutId = null;
    }

    // FIX 2: Auto-skip pemain yang semua pionnya sudah finish
    let attempts = 0;
    do {
        currentPlayerIndex = (currentPlayerIndex + 1) % activePlayers.length;
        attempts++;
        if (attempts > activePlayers.length) break; // safety guard
    } while (isPlayerFinished(activePlayers[currentPlayerIndex].id));

    updateTurnDisplay();
    updateDiceVisibility();
    document.getElementById('game-status').innerText = `Sekarang giliran ${activePlayers[currentPlayerIndex].name}.`;

    // Check if next player is Bot
    checkAndTriggerBotTurn();
}

function checkAndTriggerBotTurn() {
    const currentPlayer = activePlayers[currentPlayerIndex];
    if (!currentPlayer || !currentPlayer.isBot) return;

    // Guard: jangan jalankan bot jika sudah finish
    if (isPlayerFinished(currentPlayer.id)) return;

    const diceVisual = document.getElementById(`dice-player-${currentPlayer.id}`);
    const statusBox = document.getElementById('game-status');
    if (!diceVisual || !statusBox) return;

    statusBox.innerText = `${currentPlayer.name} (Bot) sedang berpikir...`;

    const expectedPlayerIndex = currentPlayerIndex; // Simpan snapshot INDEX giliran
    const expectedPlayerId = currentPlayer.id;

    pendingBotTimeoutId = setGameTimeout(() => {
        pendingBotTimeoutId = null;

        // Cek snapshot: Batalkan jika giliran sudah berpindah
        const actualCurrentPlayer = activePlayers[currentPlayerIndex];
        if (isRolling || currentPlayerIndex !== expectedPlayerIndex ||
            !actualCurrentPlayer || actualCurrentPlayer.id !== expectedPlayerId) return;

        hasRolled = false;
        rollCurrentPlayerDice(actualCurrentPlayer, diceVisual, statusBox);
    }, 1500);
}

function updateTurnDisplay() {
    const displayEl = document.getElementById('current-player-display');
    if (!activePlayers[currentPlayerIndex]) return;

    displayEl.innerText = activePlayers[currentPlayerIndex].name;
    displayEl.style.color = activePlayers[currentPlayerIndex].color;
}

function updateDiceVisibility() {
    const currentPlayer = activePlayers[currentPlayerIndex];

    masterPlayersData.forEach(player => {
        const panel = document.getElementById(`dice-panel-player-${player.id}`);
        const diceVisual = document.getElementById(`dice-player-${player.id}`);
        if (!panel || !diceVisual) return;

        const activeObj = activePlayers.find(p => p.id === player.id);
        const isInGame = !!activeObj;
        const isActivePlayer = currentPlayer && currentPlayer.id === player.id;

        panel.classList.toggle('hidden', !isInGame);
        if (isInGame) {
            const nameDiv = panel.querySelector('.dice-player-name');
            if (nameDiv) {
                nameDiv.innerText = activeObj.name;
            }
            diceVisual.classList.toggle('hidden', !isActivePlayer);
        }
    });
}

// FIX 2: Helper – apakah semua pion pemain sudah finish?
function isPlayerFinished(playerId) {
    const progress = playerProgress[playerId];
    return progress && progress.every(step => step === 39); // Step 39 = finish
}

// FIX 3: Catat pemain ke array winners jika belum tercatat
function recordWinnerIfFinished(playerId) {
    if (isPlayerFinished(playerId) && !winners.includes(playerId)) {
        winners.push(playerId);
    }
}

function hasValidMoves(playerId, roll) {
    const progress = playerProgress[playerId] || [0, 0, 0, 0];

    // If roll is 6, we can move a piece out of the base (if there is any piece in the base)
    if (roll === 6) {
        if (progress.some(step => step === 0)) {
            return true;
        }
    }

    // Can we move any active piece?
    return progress.some(step => step > 0 && step < 39 && step + roll <= 39);
}

function highlightMovablePieces(playerId, roll) {
    // Remove highlight from all pieces first
    document.querySelectorAll('.piece-img').forEach(img => {
        img.classList.remove('movable-highlight');
    });

    const progress = playerProgress[playerId] || [0, 0, 0, 0];
    const playerImgElements = document.querySelectorAll(`.piece-img[data-player-id="${playerId}"]`);

    playerImgElements.forEach(img => {
        const index = parseInt(img.dataset.pieceIndex, 10);
        const step = progress[index];

        let canMove = false;
        if (step === 0) {
            if (roll === 6) canMove = true;
        } else if (step > 0 && step < 39) {
            if (step + roll <= 39) canMove = true;
        }

        if (canMove) {
            img.classList.add('movable-highlight');
        }
    });
}

async function movePieceStepByStep(playerId, pieceIndex, fromStep, toStep) {
    isRolling = true;
    const direction = toStep > fromStep ? 1 : -1;
    let current = fromStep;

    while (current !== toStep) {
        current += direction;
        playerProgress[playerId][pieceIndex] = current;
        updateBoardPieces();
        playSFX('jalan');  // ▶ SFX: clone polifonik — satu kotak = satu instance mandiri
        await new Promise(resolve => setGameTimeout(resolve, 250));
    }

    isRolling = false;
}

function checkGameOver() {
    // FIX 3 & 9: Game berakhir jika hanya 1 pemain atau kurang yang belum selesai
    const remaining = activePlayers.filter(player => !isPlayerFinished(player.id));

    if (remaining.length <= 1) {
        // Catat pemain terakhir yang belum finish (jika ada) ke winners juga
        if (remaining.length === 1) {
            recordWinnerIfFinished(remaining[0].id); // Ini tidak akan tercatat karena belum finish
            // Tambahkan pemain terakhir ke urutan winners (sebagai peringkat terakhir)
            if (!winners.includes(remaining[0].id)) {
                winners.push(remaining[0].id);
            }
        }
        showVictoryScreen();
    } else {
        handlePostMoveTurn(currentRollResult);
    }
}

function showVictoryScreen() {
    document.getElementById('screen-game').classList.add('hidden');
    const victoryScreen = document.getElementById('screen-victory');
    victoryScreen.classList.remove('hidden');

    // FIX 10: Gunakan array `winners` untuk urutan yang presisi berdasarkan waktu finish
    // Bangun urutan: pemain yang ada di `winners` (urut finish) + pemain lain (urut progress)
    const winnerPlayers = winners
        .map(id => activePlayers.find(p => p.id === id))
        .filter(Boolean);

    const nonWinners = [...activePlayers]
        .filter(p => !winners.includes(p.id))
        .sort((a, b) => {
            const sumA = playerProgress[a.id].reduce((sum, step) => sum + step, 0);
            const sumB = playerProgress[b.id].reduce((sum, step) => sum + step, 0);
            return sumB - sumA;
        });

    const sorted = [...winnerPlayers, ...nonWinners];

    for (let i = 1; i <= 4; i++) {
        const row = document.getElementById(`victory-juara-${i}`);
        if (i <= sorted.length) {
            const player = sorted[i - 1];
            row.style.display = 'flex';
            row.querySelector('.victory-piece-img').src = `assets/images/${player.piece}`;
            row.querySelector('.victory-name').innerText = player.name;
        } else {
            row.style.display = 'none';
        }
    }
}

function isSafeZone(coord) {
    if (!coord) return false;

    // 1. Check if it is a start cell
    const startCoords = [
        { r: 4, c: 1 }, // Purple
        { r: 1, c: 6 }, // Red
        { r: 9, c: 4 }, // Green
        { r: 6, c: 9 }  // Blue
    ];
    const isStart = startCoords.some(sc => sc.r === coord.r && sc.c === coord.c);
    if (isStart) return true;

    // 2. Check if it has a star or building icon
    const safeIconTypes = ['kuis', 'fakta'];
    return pathIconCells.some(pic => pic.r === coord.r && pic.c === coord.c && safeIconTypes.includes(pic.type));
}

function checkAndCaptureOpponents(playerId, pieceIndex) {
    const finalStep = playerProgress[playerId][pieceIndex];
    if (finalStep === 0 || finalStep > 35) return;

    const coord = getPlayerCoordinate(playerId, finalStep);
    if (coord && !isSafeZone(coord)) {
        let captured = false;
        activePlayers.forEach(opp => {
            if (opp.id !== playerId) {
                const oppProgress = playerProgress[opp.id];
                if (oppProgress) {
                    oppProgress.forEach((oppStep, oppIndex) => {
                        if (oppStep > 0 && oppStep <= 35) {
                            const oppCoord = getPlayerCoordinate(opp.id, oppStep);
                            if (oppCoord && oppCoord.r === coord.r && oppCoord.c === coord.c) {
                                playerProgress[opp.id][oppIndex] = 0; // Return to base
                                captured = true;
                                playSFX('makan');   // ▶ SFX: pion pemain aktif memakan lawan
                                playSFX('kandang'); // ▶ SFX: pion lawan kembali ke kandang
                                alert(`Bidak milik ${opp.name} dimakan dan kembali ke kandang!`);
                            }
                        }
                    });
                }
            }
        });
        if (captured) {
            updateBoardPieces();
        }
    }
}

async function evaluateKotakBidak(player, pieceIndex) {
    const step = playerProgress[player.id][pieceIndex];

    // Check finish
    if (step === 39) { // Step 39 = finish (sel ke-3 home run = ujung lintasan warna)
        playSFX('finish');
        recordWinnerIfFinished(player.id); // Catat pemain ke urutan winners
        updateBoardPieces(); // Render ulang agar pion tampil di finish-area
        // Reset sebelum checkGameOver agar bot berikutnya tidak terblok
        isProcessingTurn = false;
        checkGameOver();
        return false; // Tidak ada kartu baru
    }

    const coord = getPlayerCoordinate(player.id, step);
    if (coord) {
        const iconCell = pathIconCells.find(icon => icon.r === coord.r && icon.c === coord.c);
        if (iconCell) {
            playSFX('kartu'); // ▶ SFX: pion mendarat di sel kartu
            // isProcessingTurn tetap true sampai closeBtn modal diklik
            setGameTimeout(() => {
                triggerCard(player, pieceIndex, iconCell.type);
            }, 600);
            return true; // Kartu baru dijadwalkan
        }
    }

    // Tidak ada kartu — reset sebelum checkGameOver/handlePostMoveTurn
    isProcessingTurn = false;
    checkGameOver();
    return false; // Tidak ada kartu baru
}

async function onPieceClick(playerId, pieceIndex) {
    // Guard: tolak klik ganda / klik saat sedang diproses
    if (isProcessingTurn) return;

    const currentPlayer = activePlayers[currentPlayerIndex];
    // Guard: hanya menerima klik dari pemain yang gilirannya sekarang
    if (!currentPlayer || currentPlayer.id !== playerId) return;
    if (!hasRolled || isModalOpen) return;

    const progress = playerProgress[playerId] || [0, 0, 0, 0];
    const step = progress[pieceIndex];
    const roll = currentRollResult;

    let moved = false;
    let oldStep = step;
    let newStep = step;

    if (step === 0) {
        if (roll === 6) {
            newStep = 1;
            moved = true;
            document.getElementById('game-status').innerText = `${currentPlayer.name} mengeluarkan bidak ke titik start!`;
        }
    } else if (step > 0 && step < 39) {
        if (step + roll <= 39) {
            newStep = step + roll;
            moved = true;
            document.getElementById('game-status').innerText = `${currentPlayer.name} melangkahkan bidak...`;
        }
    }

    if (moved) {
        isProcessingTurn = true; // Kunci semua input selama animasi berjalan

        document.querySelectorAll('.piece-img').forEach(img => {
            img.classList.remove('movable-highlight');
        });

        await movePieceStepByStep(playerId, pieceIndex, oldStep, newStep);
        checkAndCaptureOpponents(playerId, pieceIndex);
        document.getElementById('game-status').innerText = `${currentPlayer.name} selesai melangkah.`;

        // KRITIS: Reset isProcessingTurn SEBELUM evaluasi/kartu/nextTurn
        // agar checkAndTriggerBotTurn yang dipanggil di dalamnya tidak terblok
        const hasNextCard = await evaluateKotakBidak(currentPlayer, pieceIndex);

        if (!hasNextCard && !isModalOpen) {
            isProcessingTurn = false;
        }
        // Jika hasNextCard=true, isProcessingTurn dibebaskan oleh closeBtn modal
    }
}

function handlePostMoveTurn(roll) {
    // KRITIS: Selalu reset isProcessingTurn di sini sebelum giliran berlanjut
    isProcessingTurn = false;
    hasRolled = false;

    if (roll === 6) {
        document.getElementById('game-status').innerText = `${activePlayers[currentPlayerIndex].name} dapat angka 6! Lempar dadu lagi.`;
        updateDiceVisibility();

        const currentPlayer = activePlayers[currentPlayerIndex];
        if (currentPlayer && currentPlayer.isBot) {
            // Gunakan delay agar state stabil sebelum bot dice roll berikutnya
            setGameTimeout(() => {
                checkAndTriggerBotTurn();
            }, 800);
        }
    } else {
        nextTurn();
    }
}

function triggerCard(player, pieceIndex, cardType) {
    isModalOpen = true;

    // TOKEN SISTEM: Setiap modal baru mendapat ID unik.
    // Semua handler (bot timer + human click) hanya valid jika ID cocok.
    // Begitu satu pihak mengambil alih, ID di-increment → pihak lain otomatis batal.
    currentModalId++;
    const thisModalId = currentModalId;

    // Helper: cek apakah modal ini masih valid (belum diambil alih)
    function isModalStillValid() {
        return currentModalId === thisModalId;
    }

    // Helper: invalidasi modal ini sehingga semua timer/handler lain yang tertunda batal
    function consumeModal() {
        currentModalId++; // Invalidate semua handler lain yang capture thisModalId
    }

    const modal = document.getElementById('card-modal');
    const badge = document.getElementById('card-type-badge');
    const title = document.getElementById('card-title');
    const text = document.getElementById('card-text');
    const optionsContainer = document.getElementById('quiz-options');
    const closeBtn = document.getElementById('close-modal-btn');
    const timerDisplay = document.getElementById('timer-display');

    optionsContainer.innerHTML = '';
    optionsContainer.classList.add('hidden');
    closeBtn.disabled = false; // Reset state tombol dari modal sebelumnya
    closeBtn.classList.add('hidden');
    timerDisplay.classList.add('hidden');

    badge.className = "badge " + cardType;

    if (cardType === 'kuis') {
        badge.innerText = "KUIS PAJAK";
        title.innerText = `${player.name}, Jawab Kuis Ini!`;

        const quiz = drawCard('kuis');
        text.innerText = quiz.pertanyaan;
        optionsContainer.classList.remove('hidden');

        quiz.opsi.forEach((option, index) => {
            const optionButton = document.createElement('button');
            optionButton.classList.add('quiz-btn');
            optionButton.innerText = option;
            optionButton.addEventListener('click', () => {
                // TOKEN CHECK: Tolak klik jika modal sudah diambil alih pihak lain
                if (!isModalStillValid()) return;
                // Langsung invalidasi supaya tidak ada jawaban kedua masuk
                consumeModal();

                // Kunci semua tombol jawaban seketika
                optionsContainer.querySelectorAll('.quiz-btn').forEach(b => b.disabled = true);

                const isCorrect = index === quiz.jawabanBenar;
                const effect = isCorrect ? quiz.efekBenar : quiz.efekSalah;

                if (isCorrect) {
                    playSFX('benar');
                } else {
                    playSFX('salah');
                }

                const currentStep = playerProgress[player.id][pieceIndex];
                let newStep = Math.max(1, currentStep + effect);
                if (newStep > 39) newStep = 39;

                badge.className = "badge " + (isCorrect ? "penghargaan" : "tantangan");
                badge.innerText = isCorrect ? "BENAR" : "SALAH";
                title.innerText = isCorrect ? "JAWABAN BENAR!" : "JAWABAN SALAH!";
                text.innerText = isCorrect ? `Kamu maju ${quiz.efekBenar} langkah!` : `Mundur ${Math.abs(quiz.efekSalah)} langkah!`;

                optionsContainer.classList.add('hidden');
                closeBtn.innerText = "OK";
                closeBtn.classList.remove('hidden');

                // Buat token baru untuk fase OK (terpisah dari fase jawaban)
                currentModalId++;
                const okModalId = currentModalId;

                // Handler OK — hanya bisa dieksekusi sekali
                closeBtn.onclick = async () => {
                    if (currentModalId !== okModalId) return;
                    consumeModal(); // Invalidasi segera
                    closeBtn.disabled = true;
                    isModalOpen = false;
                    modal.classList.add('hidden');

                    await movePieceStepByStep(player.id, pieceIndex, currentStep, newStep);
                    checkAndCaptureOpponents(player.id, pieceIndex);
                    await evaluateKotakBidak(player, pieceIndex);
                };

                // Bot: klik OK otomatis setelah jeda (hanya jika token OK masih valid)
                if (player.isBot) {
                    setGameTimeout(() => {
                        if (currentModalId !== okModalId) return;
                        closeBtn.click();
                    }, 1500);
                }
            });
            optionsContainer.appendChild(optionButton);
        });

        // Bot: pilih jawaban otomatis (hanya jika modal masih valid)
        if (player.isBot) {
            setGameTimeout(() => {
                if (!isModalStillValid()) return; // Modal sudah diambil alih human
                consumeModal(); // Tandai bot yang mengambil alih

                // Kunci semua tombol jawaban seketika
                const buttons = optionsContainer.querySelectorAll('.quiz-btn');
                buttons.forEach(b => b.disabled = true);

                const isCorrectChoice = Math.random() > 0.5;
                let targetIndex = quiz.jawabanBenar;
                if (!isCorrectChoice) {
                    const wrongIndices = [];
                    quiz.opsi.forEach((_, idx) => {
                        if (idx !== quiz.jawabanBenar) wrongIndices.push(idx);
                    });
                    targetIndex = wrongIndices[Math.floor(Math.random() * wrongIndices.length)];
                }

                // Simulasi klik jawaban secara programatik
                const targetBtn = buttons[targetIndex];
                if (targetBtn) {
                    // Karena consumeModal sudah dipanggil, kita tidak bisa pakai .click()
                    // (handler answer akan cek isModalStillValid dan langsung return).
                    // Kita eksekusi logika jawaban secara langsung:
                    targetBtn.disabled = true;

                    const isCorrect = targetIndex === quiz.jawabanBenar;
                    const effect = isCorrect ? quiz.efekBenar : quiz.efekSalah;

                    if (isCorrect) playSFX('benar'); else playSFX('salah');

                    const currentStep = playerProgress[player.id][pieceIndex];
                    let newStep = Math.max(1, currentStep + effect);
                    if (newStep > 39) newStep = 39;

                    badge.className = "badge " + (isCorrect ? "penghargaan" : "tantangan");
                    badge.innerText = isCorrect ? "BENAR" : "SALAH";
                    title.innerText = isCorrect ? "JAWABAN BENAR!" : "JAWABAN SALAH!";
                    text.innerText = isCorrect ? `Kamu maju ${quiz.efekBenar} langkah!` : `Mundur ${Math.abs(quiz.efekSalah)} langkah!`;

                    optionsContainer.classList.add('hidden');
                    closeBtn.innerText = "OK";
                    closeBtn.classList.remove('hidden');

                    // Token baru untuk fase OK bot
                    currentModalId++;
                    const okModalId = currentModalId;

                    closeBtn.onclick = async () => {
                        if (currentModalId !== okModalId) return;
                        consumeModal();
                        closeBtn.disabled = true;
                        isModalOpen = false;
                        modal.classList.add('hidden');

                        await movePieceStepByStep(player.id, pieceIndex, currentStep, newStep);
                        checkAndCaptureOpponents(player.id, pieceIndex);
                        await evaluateKotakBidak(player, pieceIndex);
                    };

                    // Bot klik OK otomatis
                    setGameTimeout(() => {
                        if (currentModalId !== okModalId) return;
                        closeBtn.click();
                    }, 1500);
                }
            }, 2000);
        }
    }
    else if (cardType === 'fakta') {
        badge.innerText = "FAKTA PAJAK";
        title.innerText = "Fakta Edukasi Pajak";

        const item = drawCard('fakta');
        text.innerText = item.teks;

        closeBtn.innerText = "OK";
        closeBtn.classList.remove('hidden');

        // Handler OK Fakta — token terikat thisModalId
        closeBtn.onclick = () => {
            if (!isModalStillValid()) return;
            consumeModal();
            closeBtn.disabled = true;
            isModalOpen = false;
            isProcessingTurn = false;
            modal.classList.add('hidden');
            checkGameOver();
        };

        if (player.isBot) {
            setGameTimeout(() => {
                if (!isModalStillValid()) return;
                closeBtn.click();
            }, 2000);
        }
    }
    else if (cardType === 'penghargaan') {
        badge.innerText = "PENGHARGAAN PAJAK";
        title.innerText = "Selamat! Kamu Dapat Penghargaan";

        const item = drawCard('penghargaan');
        text.innerText = `${item.teks}\n\nEfek: Maju ${item.efek} langkah!`;

        closeBtn.innerText = "OK";
        closeBtn.classList.remove('hidden');

        // Handler OK Penghargaan — token terikat thisModalId
        closeBtn.onclick = async () => {
            if (!isModalStillValid()) return;
            consumeModal();
            closeBtn.disabled = true;
            isModalOpen = false;
            modal.classList.add('hidden');

            const currentStep = playerProgress[player.id][pieceIndex];
            let newStep = currentStep + item.efek;
            if (newStep > 39) newStep = 39;

            await movePieceStepByStep(player.id, pieceIndex, currentStep, newStep);
            checkAndCaptureOpponents(player.id, pieceIndex);
            await evaluateKotakBidak(player, pieceIndex);
        };

        if (player.isBot) {
            setGameTimeout(() => {
                if (!isModalStillValid()) return;
                closeBtn.click();
            }, 2000);
        }
    }
    else if (cardType === 'tantangan') {
        badge.innerText = "TANTANGAN PAJAK";
        title.innerText = "Aduh! Ada Tantangan";

        const item = drawCard('tantangan');
        text.innerText = `${item.teks}\n\nEfek: Mundur ${Math.abs(item.efek)} langkah!`;

        closeBtn.innerText = "OK";
        closeBtn.classList.remove('hidden');

        // Handler OK Tantangan — token terikat thisModalId
        closeBtn.onclick = async () => {
            if (!isModalStillValid()) return;
            consumeModal();
            closeBtn.disabled = true;
            isModalOpen = false;
            modal.classList.add('hidden');

            const currentStep = playerProgress[player.id][pieceIndex];
            let newStep = Math.max(1, currentStep + item.efek);
            if (newStep > 39) newStep = 39;

            await movePieceStepByStep(player.id, pieceIndex, currentStep, newStep);
            checkAndCaptureOpponents(player.id, pieceIndex);
            await evaluateKotakBidak(player, pieceIndex);
        };

        if (player.isBot) {
            setGameTimeout(() => {
                if (!isModalStillValid()) return;
                closeBtn.click();
            }, 2000);
        }
    }

    modal.classList.remove('hidden');
}

// ==========================================
// 5. INISIALISASI PAPAN LUDO
// ==========================================
function getPlayerColorClass(playerId) {
    const mapping = {
        1: 'purple',
        2: 'red',
        3: 'green',
        4: 'blue'
    };
    return mapping[playerId];
}

function createBaseSlots(baseDiv, playerId) {
    baseDiv.innerHTML = '';
    for (let i = 0; i < 4; i++) {
        const slot = document.createElement('div');
        slot.classList.add('base-slot');
        slot.dataset.playerId = playerId;
        slot.dataset.slotIndex = i;
        baseDiv.appendChild(slot);
    }
}

function getPlayerCoordinate(playerId, step) {
    if (step === 0) return null;

    const startIndices = {
        1: 1,  // {r: 4, c: 1}
        2: 10, // {r: 1, c: 6}
        3: 28, // {r: 9, c: 4}
        4: 19  // {r: 6, c: 9}
    };

    const startIndex = startIndices[playerId];

    if (step <= 35) {
        const pathIndex = (startIndex + (step - 1)) % 36;
        return circularPath[pathIndex];
    }

    const homeRunIndex = step - 36;
    // Home run: 3 sel saja (sel ke-4 jatuh di dalam area center 3x3 yang tidak dirender)
    // Urutan: menjauhi start → menuju tengah
    const homeRuns = {
        1: [{ r: 5, c: 1 }, { r: 5, c: 2 }, { r: 5, c: 3 }], // Purple: step 36,37,38
        2: [{ r: 1, c: 5 }, { r: 2, c: 5 }, { r: 3, c: 5 }], // Red:    step 36,37,38
        3: [{ r: 9, c: 5 }, { r: 8, c: 5 }, { r: 7, c: 5 }], // Green:  step 36,37,38
        4: [{ r: 5, c: 9 }, { r: 5, c: 8 }, { r: 5, c: 7 }]  // Blue:   step 36,37,38
    };

    if (step <= 38) { // Steps 36,37,38 → home run cells yang terlihat
        return homeRuns[playerId][homeRunIndex];
    }

    // Step 39 = finish → dirender di finish-area, bukan board cell
    return null;
}

function createPieceImg(player, index, inBase) {
    const img = document.createElement('img');
    img.classList.add('piece-img');
    img.src = `assets/images/${player.piece}`;
    img.alt = `Bidak ${player.name}`;
    img.dataset.playerId = player.id;
    img.dataset.pieceIndex = index;
    img.dataset.inBase = inBase ? "true" : "false";

    img.addEventListener('click', () => {
        onPieceClick(player.id, index);
    });

    return img;
}

function updateBoardPieces() {
    document.querySelectorAll('.piece-img').forEach(el => el.remove());

    activePlayers.forEach(player => {
        const progress = playerProgress[player.id] || [0, 0, 0, 0];
        const colorClass = getPlayerColorClass(player.id);

        progress.forEach((step, index) => {
            if (step === 0) {
                const baseElement = document.querySelector(`.base-${colorClass}`);
                if (baseElement) {
                    const slots = baseElement.querySelectorAll('.base-slot');
                    if (slots[index]) {
                        const img = createPieceImg(player, index, true);
                        slots[index].appendChild(img);
                    }
                }
            } else if (step === 39) { // Step 39 = finish → render ke finish-area
                // FIX 4 & 12: Render pion finish ke finish-slot warna masing-masing
                const finishSlot = document.querySelector(`.finish-slot-${colorClass}`);
                if (finishSlot) {
                    const img = createPieceImg(player, index, false);
                    img.classList.add('piece-finished');
                    finishSlot.appendChild(img);
                }
            } else {
                const coord = getPlayerCoordinate(player.id, step);
                if (coord) {
                    const cell = document.querySelector(`.cell[data-row="${coord.r}"][data-col="${coord.c}"]`);
                    if (cell) {
                        const img = createPieceImg(player, index, false);
                        cell.appendChild(img);
                    }
                }
            }
        });
    });

    // Detect cell piece stacking
    document.querySelectorAll('.cell').forEach(cell => {
        const pieces = cell.querySelectorAll('.piece-img');
        if (pieces.length > 1) {
            cell.classList.add('stacked');
        } else {
            cell.classList.remove('stacked');
        }
    });
}

function initBoard() {
    const board = document.getElementById('ludo-board');
    board.innerHTML = '';

    for (let r = 0; r < 11; r++) {
        for (let c = 0; c < 11; c++) {
            if (r < 4 && c < 4) {
                if (r === 0 && c === 0) {
                    let cell = document.createElement('div');
                    cell.classList.add('base', 'base-purple');
                    cell.style.gridRow = "1 / span 4";
                    cell.style.gridColumn = "1 / span 4";
                    createBaseSlots(cell, 1);
                    board.appendChild(cell);
                }
                continue;
            }
            else if (r < 4 && c > 6) {
                if (r === 0 && c === 7) {
                    let cell = document.createElement('div');
                    cell.classList.add('base', 'base-red');
                    cell.style.gridRow = "1 / span 4";
                    cell.style.gridColumn = "8 / span 4";
                    createBaseSlots(cell, 2);
                    board.appendChild(cell);
                }
                continue;
            }
            else if (r > 6 && c < 4) {
                if (r === 7 && c === 0) {
                    let cell = document.createElement('div');
                    cell.classList.add('base', 'base-green');
                    cell.style.gridRow = "8 / span 4";
                    cell.style.gridColumn = "1 / span 4";
                    createBaseSlots(cell, 3);
                    board.appendChild(cell);
                }
                continue;
            }
            else if (r > 6 && c > 6) {
                if (r === 7 && c === 7) {
                    let cell = document.createElement('div');
                    cell.classList.add('base', 'base-blue');
                    cell.style.gridRow = "8 / span 4";
                    cell.style.gridColumn = "8 / span 4";
                    createBaseSlots(cell, 4);
                    board.appendChild(cell);
                }
                continue;
            }

            if (r >= 4 && r <= 6 && c >= 4 && c <= 6) {
                if (r === 4 && c === 4) {
                    let cell = document.createElement('div');
                    cell.classList.add('center-home', 'center-home-main');
                    cell.style.gridRow = `${r + 1} / span 3`;
                    cell.style.gridColumn = `${c + 1} / span 3`;

                    // FIX 4 & 11: Tambahkan area finish untuk menampilkan pion yang selesai
                    const finishArea = document.createElement('div');
                    finishArea.classList.add('finish-area');

                    const colorOrder = ['purple', 'red', 'green', 'blue'];
                    colorOrder.forEach(color => {
                        const slot = document.createElement('div');
                        slot.classList.add(`finish-slot-${color}`);
                        finishArea.appendChild(slot);
                    });

                    cell.appendChild(finishArea);
                    board.appendChild(cell);
                }
                continue;
            }

            let cell = document.createElement('div');
            cell.classList.add('cell', 'path');
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.style.gridRow = r + 1;
            cell.style.gridColumn = c + 1;

            if (r === 4 && c === 1) cell.classList.add('start-purple');
            if (r === 1 && c === 6) cell.classList.add('start-red');
            if (r === 9 && c === 4) cell.classList.add('start-green');
            if (r === 6 && c === 9) cell.classList.add('start-blue');

            if (r === 5 && c >= 1 && c <= 3) cell.classList.add('safe-purple');
            if (c === 5 && r >= 1 && r <= 3) cell.classList.add('safe-red');
            if (r === 5 && c >= 7 && c <= 9) cell.classList.add('safe-blue');
            if (c === 5 && r >= 7 && r <= 9) cell.classList.add('safe-green');

            addPathIcon(cell, r, c);
            board.appendChild(cell);
        }
    }

    updateBoardPieces();
}

function addPathIcon(cell, row, col) {
    const iconCell = pathIconCells.find(position => position.r === row && position.c === col);

    if (!iconCell) return;

    const iconImg = document.createElement('img');
    iconImg.classList.add('path-icon');
    iconImg.src = `assets/images/${iconCell.icon}`;
    iconImg.alt = `Ikon ${iconCell.type}`;
    iconImg.dataset.cardType = iconCell.type;
    cell.dataset.cardType = iconCell.type;
    cell.appendChild(iconImg);
}

// Jalankan saat seluruh dokumen siap
window.onload = () => {
    initBoard();
    setupNavigation();
    setupDice();
};
