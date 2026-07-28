// =============================================
// ===== CONFIGURATION =====
// =============================================
const CONFIG = {
    PASSWORD: '123456',
    SAKURA_COUNT: 20,
    SCROLL_THRESHOLD: 0.7,
};

// =============================================
// ===== PASSWORD SYSTEM =====
// =============================================
class PasswordSystem {
    constructor() {
        this.screen = document.getElementById('passwordScreen');
        this.input = document.getElementById('passwordInput');
        this.btn = document.getElementById('passwordBtn');
        this.error = document.getElementById('passwordError');
        this.isUnlocked = false;
        this.init();
    }

    init() {
        this.btn.addEventListener('click', () => this.check());
        this.input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.check();
        });
        setTimeout(() => this.input.focus(), 300);
    }

    check() {
        if (this.input.value === CONFIG.PASSWORD) {
            this.unlock();
            return true;
        } else {
            this.error.textContent = '❌ Kode salah, coba lagi';
            this.input.value = '';
            this.input.focus();
            this.input.style.borderColor = '#ff6b6b';
            setTimeout(() => {
                this.input.style.borderColor = '';
            }, 1000);
            return false;
        }
    }

    unlock() {
        this.isUnlocked = true;
        this.screen.classList.add('hidden');
        setTimeout(() => {
            this.screen.style.display = 'none';
        }, 600);
        if (window.musicSystem) {
            window.musicSystem.play();
        }
        setTimeout(() => {
            window.dispatchEvent(new Event('scroll'));
        }, 100);
    }
}

// =============================================
// ===== SAKURA BACKGROUND =====
// =============================================
class SakuraBackground {
    constructor() {
        this.container = document.getElementById('sakuraBg');
        this.count = CONFIG.SAKURA_COUNT;
        this.init();
    }

    init() {
        for (let i = 0; i < this.count; i++) {
            const sakura = document.createElement('div');
            sakura.className = 'sakura';
            
            const size = 25 + Math.random() * 40;
            
            sakura.textContent = '🌸';
            sakura.style.cssText = `
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                font-size: ${size}px;
                opacity: ${0.50 + Math.random() * 0.60};
                animation-delay: ${Math.random() * 20}s;
                animation-duration: ${18 + Math.random() * 25}s;
                transform: rotate(${Math.random() * 360}deg);
            `;
            
            this.container.appendChild(sakura);
        }
    }
}

// =============================================
// ===== SCROLL SYSTEM =====
// =============================================
class ScrollSystem {
    constructor() {
        this.progressBar = document.getElementById('progressBar');
        this.sections = document.querySelectorAll('.section');
        this.dots = document.querySelectorAll('.dot');
        this.currentIndex = 0;
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            this.updateProgress();
            this.updateSections();
            this.updateDots();
        });

        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.scrollToSection(index);
            });
        });

        setTimeout(() => this.updateSections(), 200);
    }

    updateProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        this.progressBar.style.width = Math.min(progress, 100) + '%';
    }

    updateSections() {
        this.sections.forEach((section) => {
            const rect = section.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight * CONFIG.SCROLL_THRESHOLD &&
                rect.bottom > 0;
            if (isVisible) {
                section.classList.add('visible');
                this.currentIndex = parseInt(section.dataset.index) || 0;
            }
        });
    }

    updateDots() {
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }

    scrollToSection(index) {
        const section = this.sections[index];
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

// =============================================
// ===== MUSIC SYSTEM =====
// =============================================
class MusicSystem {
    constructor() {
        this.audio = document.getElementById('bgMusic');
        this.toggle = document.getElementById('musicToggle');
        this.icon = document.getElementById('musicIcon');
        this.status = document.getElementById('musicStatus');
        this.dot = document.getElementById('statusDot');
        this.isPlaying = false;
        window.musicSystem = this;
        this.init();
    }

    init() {
        this.audio.play().then(() => {
            this.setPlaying(true);
        }).catch(() => {
            this.setPlaying(false);
            this.status.textContent = 'Tap to play';
        });

        this.toggle.addEventListener('click', () => {
            this.togglePlay();
        });

        this.audio.addEventListener('ended', () => {
            this.setPlaying(false);
        });
    }

    togglePlay() {
        if (this.isPlaying) {
            this.audio.pause();
            this.setPlaying(false);
        } else {
            this.audio.play().catch(() => {});
            this.setPlaying(true);
        }
    }

    play() {
        if (!this.isPlaying) {
            this.audio.play().catch(() => {});
            this.setPlaying(true);
        }
    }

    setPlaying(state) {
        this.isPlaying = state;
        this.dot.classList.toggle('playing', state);
        this.icon.style.color = state ? '#f8a0b8' : '#d0a0b0';
        this.status.textContent = state ? 'Playing...' : 'Tap to play';
    }
}

// =============================================
// ===== IMAGE LOADER =====
// =============================================
class ImageLoader {
    constructor() {
        this.images = {
            foto1: document.getElementById('foto1'),
            foto2: document.getElementById('foto2'),
            foto3: document.getElementById('foto3'),
            foto4: document.getElementById('foto4'),
        };
        
        Object.values(this.images).forEach(img => {
            if (img) {
                img.addEventListener('error', function() {
                    console.warn('Gagal load gambar:', this.src);
                });
            }
        });
    }
}

// =============================================
// ===== INITIALIZE =====
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌸 Website "Kau yang Mengubah Segalanya" loaded!');
    console.log('🔑 Password:', CONFIG.PASSWORD);
    
    const password = new PasswordSystem();
    const sakura = new SakuraBackground();
    const scroll = new ScrollSystem();
    const music = new MusicSystem();
    const images = new ImageLoader();

    document.addEventListener('visibilitychange', function() {
        if (document.hidden && music.isPlaying) {
            music.audio.pause();
            music.setPlaying(false);
        }
    });
    
    console.log('✅ Semua sistem berhasil dijalankan! 💕');
});