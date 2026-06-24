// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up').forEach(element => {
    observer.observe(element);
});



// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Internationalization (i18n)
const translations = {
    en: {
        navFeatures: "Features",
        navVip: "VIP Access",
        navDownload: "Download",
        badge: "🚀 O.S.T Engine v1.0.0 is Live",
        heroTitle: "Ultimate Control Over Your Steam Library",
        heroDesc: "O.S.T Manager automates game unlocking, manifest injection, and cloud sync for AAA titles directly on your Steam client. No manual patching required.",
        btnDownload: "Download App",
        btnVip: "Get VIP Key",
        statGames: "Supported Games",
        statAuto: "Automated",
        statSafe: "Safe",
        featTitle: "Next-Gen Game Management",
        featDesc: "Everything you need to bypass limitations and enjoy top-tier games effortlessly.",
        feat1Title: "Automated Store",
        feat1Desc: "Browse a rich catalog of over 50 AAA titles. Click 'Install' and let O.S.T handle the Lua injection and manifest downloading automatically.",
        feat2Title: "CloudRedirect Sync",
        feat2Desc: "Bypass Steam Cloud limits. Automatically back up and sync your progress to Google Drive or OneDrive.",
        feat3Title: "Denuvo Ticket Extractor",
        feat3Desc: "Easily dump AppTickets and ETickets from your owned games with a single click to share with the community.",
        dlTitle: "Ready to elevate your gaming?",
        dlDesc: "Get O.S.T Manager today. Compatible with Windows 10 & 11.",
        dlVer: "Current Version: <strong>v1.0.0</strong> | Size: ~85MB",
        dlBtn: "Download for Windows",
        footerCopy: "&copy; 2026 O.S.T System by Aka-Roppyz. All rights reserved.",
        discordBtn: "Join our Discord Community"
    },
    vn: {
        navFeatures: "Tính Năng",
        navVip: "Gói VIP",
        navDownload: "Tải Xuống",
        badge: "🚀 O.S.T Engine v1.0.0 Đã Ra Mắt",
        heroTitle: "Làm Chủ Thư Viện Steam Của Bạn",
        heroDesc: "O.S.T Manager tự động hóa quá trình mở khóa game, chèn file manifest và đồng bộ đám mây cho các bom tấn AAA trực tiếp trên Steam. Không cần thao tác thủ công.",
        btnDownload: "Tải Ứng Dụng",
        btnVip: "Mua Key VIP",
        statGames: "Game Hỗ Trợ",
        statAuto: "Tự Động Hóa",
        statSafe: "An Toàn",
        featTitle: "Quản Lý Game Thế Hệ Mới",
        featDesc: "Mọi thứ bạn cần để vượt qua giới hạn và tận hưởng các siêu phẩm dễ dàng nhất.",
        feat1Title: "Cửa Hàng Tự Động",
        feat1Desc: "Duyệt danh mục hơn 50 game AAA. Chỉ cần bấm 'Cài Đặt', O.S.T sẽ tự động cấu hình Lua và tải Manifest cho bạn.",
        feat2Title: "Đồng Bộ CloudRedirect",
        feat2Desc: "Vượt qua giới hạn Steam Cloud. Tự động sao lưu và đồng bộ quá trình chơi game lên Google Drive hoặc OneDrive.",
        feat3Title: "Xuất Ticket Denuvo",
        feat3Desc: "Dễ dàng trích xuất AppTickets và ETickets từ các game bản quyền của bạn chỉ với 1 click để chia sẻ cho cộng đồng.",
        dlTitle: "Sẵn sàng nâng tầm trải nghiệm?",
        dlDesc: "Tải ngay O.S.T Manager hôm nay. Tương thích với Windows 10 & 11.",
        dlVer: "Phiên Bản Hiện Tại: <strong>v1.0.0</strong> | Dung lượng: ~85MB",
        dlBtn: "Tải Về Cho Windows",
        footerCopy: "&copy; 2026 O.S.T System bởi Aka-Roppyz. Đã đăng ký bản quyền.",
        discordBtn: "Tham Gia Cộng Đồng Discord"
    }
};

const langToggle = document.getElementById('langToggle');
const currentLangText = document.getElementById('currentLang');
let currentLang = localStorage.getItem('ost_landing_lang') || 'en';

function applyLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
            if (key === 'heroTitle') {
                el.setAttribute('data-text', el.innerText); // Update glitch attribute text
            }
        }
    });
    currentLangText.innerText = lang.toUpperCase();
}

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'vn' : 'en';
    localStorage.setItem('ost_landing_lang', currentLang);
    applyLanguage(currentLang);
});

// Apply on initial load
applyLanguage(currentLang);

// Tự động tải bản mới nhất từ Github
const GITHUB_REPO = 'Lax4game/OST-Manager'; // Repo Github của App
const dlBtn = document.getElementById('downloadLatestBtn');
const dlVerText = document.getElementById('dlVerText');

if (dlBtn && dlVerText) {
    fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`)
        .then(response => response.json())
        .then(data => {
            if (data && data.assets && data.assets.length > 0) {
                // Tìm file .exe
                const exeAsset = data.assets.find(asset => asset.name.endsWith('.exe') || asset.name.endsWith('.zip'));
                if (exeAsset) {
                    dlBtn.href = exeAsset.browser_download_url;
                    
                    const sizeMB = Math.round(exeAsset.size / 1024 / 1024);
                    
                    // Cập nhật vào hệ thống dịch đa ngôn ngữ để không bị đè mất
                    translations.en.dlVer = `Current Version: <strong>${data.tag_name}</strong> | Size: ~${sizeMB}MB`;
                    translations.vn.dlVer = `Phiên Bản Hiện Tại: <strong>${data.tag_name}</strong> | Dung lượng: ~${sizeMB}MB`;
                    
                    // Cập nhật lại giao diện
                    applyLanguage(currentLang);
                }
            }
        })
        .catch(err => console.error('Không tải được Release từ Github:', err));
}

