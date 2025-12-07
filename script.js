// =================================================================
// AREA UNTUK MENAMBAH TULISAN (PORTFOLIO)
// =================================================================
const portfolioData = [
    {
        title: "Menatap Langit Senja",
        preview: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut maximus purus ipsum, sed rutrum mi venenatis a. Nulla condimentum ut nulla a laoreet.",
        content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut maximus purus ipsum, sed rutrum mi venenatis a. Nulla condimentum ut nulla a laoreet. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
        
        Etiam euismod diam ut dui tempus dignissim. Integer placerat turpis a mollis hendrerit. Aliquam ullamcorper consequat metus eu porta. Morbi faucibus tempus aliquam.
        
        Phasellus nec aliquet nisi. Phasellus congue, dolor a porta tincidunt, augue nulla volutpat erat, a sollicitudin mauris elit vel leo. Etiam dignissim euismod odio.`
    },
    {
        title: "Filosofi Secangkir Kopi",
        preview: "Kopi bukan sekadar minuman hitam pekat, melainkan teman dalam mencari inspirasi di tengah hiruk pikuk dunia yang tak pernah berhenti berputar.",
        content: `Kopi bukan sekadar minuman hitam pekat, melainkan teman dalam mencari inspirasi di tengah hiruk pikuk dunia yang tak pernah berhenti berputar.
        
        Setiap tegukan mengandung cerita, dari petani yang menanam biji hingga barista yang menyeduhnya dengan penuh cinta. Rasa pahit yang berpadu dengan sedikit asam mengajarkan kita bahwa hidup tidak selamanya manis.
        
        Kadang kita butuh kepahitan untuk sadar, untuk bangun, dan untuk kembali melangkah dengan mata yang lebih terbuka.`
    },
    {
        title: "Jejak Langkah Digital",
        preview: "Di era modern ini, jejak kita bukan lagi di tanah basah, melainkan di server-server raksasa yang merekam setiap klik dan ketikan.",
        content: `Di era modern ini, jejak kita bukan lagi di tanah basah, melainkan di server-server raksasa yang merekam setiap klik dan ketikan. Kita hidup dalam dua dunia: dunia nyata yang fana dan dunia maya yang tampaknya abadi.
        
        Pertanyaannya adalah, warisan apa yang ingin kita tinggalkan di dunia digital ini? Apakah hanya sekadar komentar pedas, atau karya yang menginspirasi?
        
        Mari bijak dalam berselancar, karena internet tidak pernah benar lupa.`
    },
    {
        title: "Keheningan Malam",
        preview: "Malam adalah waktu terbaik untuk berdialog dengan diri sendiri, jauh dari kebisingan ekspektasi orang lain.",
        content: `Malam adalah waktu terbaik untuk berdialog dengan diri sendiri, jauh dari kebisingan ekspektasi orang lain. Saat lampu-lampu kota mulai padam, pikiran kita justru menyala terang.
        
        Di keheningan itulah ide-ide liar sering muncul, solusi dari masalah pelik tiba-tiba hadir, dan rasa syukur kembali tumbuh. Jangan takut pada gelap, karena di sanalah bintang terlihat paling terang.`
    }
];

// =================================================================
// LOGIKA PROGRAM
// =================================================================

let currentIndex = 0;
const cardContainer = document.getElementById('cardContainer');
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Fungsi render kartu preview
function renderCards() {
    cardContainer.innerHTML = '';
    portfolioData.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card-preview';
        card.onclick = () => openCard(index);
        
        // Memastikan konten aman dari XSS sederhana
        const titleSafe = document.createTextNode(item.title);
        const previewSafe = document.createTextNode(item.preview);
        
        const h2 = document.createElement('h2');
        h2.appendChild(titleSafe);
        
        const p = document.createElement('p');
        p.appendChild(previewSafe);

        card.appendChild(h2);
        card.appendChild(p);
        
        cardContainer.appendChild(card);
    });
}

function openCard(index) {
    currentIndex = index;
    updateModalContent();
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; 
}

function closeCard() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto'; 
}

function updateModalContent() {
    const data = portfolioData[currentIndex];
    modalTitle.textContent = data.title;
    modalBody.textContent = data.content;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === portfolioData.length - 1;
}

function nextCard() {
    if (currentIndex < portfolioData.length - 1) {
        currentIndex++;
        updateModalContent();
        document.querySelector('.full-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        updateModalContent();
        document.querySelector('.full-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderCards();
});

modalOverlay.addEventListener('click', (e) => {
    // Menutup jika area di luar kartu diklik (termasuk wrapper)
    if (e.target === modalOverlay || e.target.classList.contains('modal-content-wrapper') || e.target.classList.contains('modal-header')) {
        closeCard();
    }
});

// Menambahkan support tombol Keyboard (Escape, Kanan, Kiri)
document.addEventListener('keydown', (e) => {
    if (!modalOverlay.classList.contains('active')) return;

    if (e.key === 'Escape') closeCard();
    if (e.key === 'ArrowRight') nextCard();
    if (e.key === 'ArrowLeft') prevCard();
});