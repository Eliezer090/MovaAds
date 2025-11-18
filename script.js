// ===================================
// SMOOTH SCROLLING
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.padding = '10px 0';
        navbar.style.background = 'rgba(26, 26, 46, 0.98)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.background = 'rgba(26, 26, 46, 0.95)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// PORTFOLIO VIDEO & IMAGE INTERACTION
// ===================================
const videoContainers = document.querySelectorAll('.video-container');
const imageContainers = document.querySelectorAll('.image-container');
const modal = document.getElementById('mediaModal');
const modalVideo = document.getElementById('modalVideo');
const modalImage = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');

// VIDEO CONTAINERS
videoContainers.forEach(container => {
    const video = container.querySelector('video');
    const playButton = container.querySelector('.play-button');
    
    // Auto-play on hover (desktop) - MUTED
    if (window.innerWidth > 768) {
        container.addEventListener('mouseenter', () => {
            video.muted = true; // Garantir que está mudo
            video.play().catch(err => console.log('Autoplay prevented:', err));
            if (playButton) {
                playButton.style.opacity = '0';
            }
        });
        
        container.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
            if (playButton) {
                playButton.style.opacity = '1';
            }
        });
    }
    
    // Click to open modal with fullscreen video - MUTED
    container.addEventListener('click', () => {
        const videoSrc = video.getAttribute('src');
        
        // Esconder imagem e mostrar vídeo
        modalImage.style.display = 'none';
        modalVideo.style.display = 'block';
        
        modalVideo.setAttribute('src', videoSrc);
        modalVideo.muted = true; // SEM ÁUDIO
        modal.classList.add('active');
        modalVideo.play();
        document.body.style.overflow = 'hidden';
    });
});

// IMAGE CONTAINERS - Abrir imagem no modal
imageContainers.forEach(container => {
    container.addEventListener('click', () => {
        const img = container.querySelector('img');
        const imgSrc = img.getAttribute('src');
        
        // Esconder vídeo e mostrar imagem
        modalVideo.style.display = 'none';
        modalImage.style.display = 'block';
        
        modalImage.setAttribute('src', imgSrc);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // Adicionar cursor pointer
    container.style.cursor = 'pointer';
});

// Close modal
closeModal.addEventListener('click', closeMediaModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeMediaModal();
    }
});

function closeMediaModal() {
    modal.classList.remove('active');
    modalVideo.pause();
    modalVideo.currentTime = 0;
    modalVideo.style.display = 'block';
    modalImage.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeMediaModal();
    }
});

// ===================================
// SCROLL ANIMATIONS (AOS)
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('[data-aos]').forEach(element => {
    observer.observe(element);
});

// ===================================
// FORM HANDLING - WhatsApp
// ===================================
const contactForm = document.querySelector('.contact-form form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Pegar dados do formulário
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone').value;
        const mensagem = document.getElementById('mensagem').value;
        
        // Montar mensagem para WhatsApp (sem encodeURIComponent nos textos fixos)
        const textoWhatsApp = 
            `*Nova mensagem do site Mova Ads!*\n\n` +
            `*Nome:* ${nome}\n` +
            `*Email:* ${email}\n` +
            `*Telefone:* ${telefone}\n\n` +
            `*Mensagem:*\n${mensagem}`;
        
        // Número do WhatsApp (com código do país, sem + e sem espaços)
        const numeroWhatsApp = '5555996170964';
        
        // Codificar apenas a mensagem completa
        const textoEncoded = encodeURIComponent(textoWhatsApp);
        
        // Abrir WhatsApp - usando wa.me que funciona melhor em desktop e mobile
        const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${textoEncoded}`;
        window.open(urlWhatsApp, '_blank');
        
        // Limpar formulário
        contactForm.reset();
        
        // Mostrar mensagem de sucesso
        const statusDiv = document.getElementById('form-status');
        if (statusDiv) {
            statusDiv.style.color = '#4CAF50';
            statusDiv.textContent = '✓ Redirecionando para o WhatsApp...';
            setTimeout(() => {
                statusDiv.textContent = '';
            }, 3000);
        }
    });
}

// ===================================
// LAZY LOADING FOR VIDEOS
// ===================================
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const video = entry.target;
            const source = video.querySelector('source');
            
            if (source && source.dataset.src) {
                source.src = source.dataset.src;
                video.load();
            }
            
            videoObserver.unobserve(video);
        }
    });
}, { threshold: 0.25 });

document.querySelectorAll('video').forEach(video => {
    videoObserver.observe(video);
});

// ===================================
// PARALLAX EFFECT FOR HERO
// ===================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background img');
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===================================
// PERFORMANCE: Preload videos on hover
// ===================================
if (window.innerWidth > 768) {
    document.querySelectorAll('.portfolio-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            const video = this.querySelector('video');
            if (video && video.readyState < 3) {
                video.load();
            }
        }, { once: true });
    });
}

// ===================================
// MOBILE MENU TOGGLE (if needed)
// ===================================
const createMobileMenu = () => {
    if (window.innerWidth <= 768) {
        const navLinks = document.querySelector('.nav-links');
        const menuButton = document.createElement('button');
        menuButton.classList.add('mobile-menu-toggle');
        menuButton.innerHTML = '☰';
        menuButton.style.cssText = `
            display: block;
            background: none;
            border: none;
            color: white;
            font-size: 2rem;
            cursor: pointer;
        `;
        
        menuButton.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Only add if not exists
        if (!document.querySelector('.mobile-menu-toggle')) {
            document.querySelector('.navbar .container').insertBefore(
                menuButton, 
                navLinks
            );
        }
    }
};

// ===================================
// SCROLL PROGRESS INDICATOR
// ===================================
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        z-index: 9999;
        transition: width 0.2s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

createScrollProgress();

// ===================================
// INITIALIZE ON LOAD
// ===================================
window.addEventListener('load', () => {
    // Add loaded class to body for animations
    document.body.classList.add('loaded');
    
    // Hide scroll indicator after first scroll
    let hasScrolled = false;
    window.addEventListener('scroll', () => {
        if (!hasScrolled && window.pageYOffset > 100) {
            const scrollIndicator = document.querySelector('.scroll-indicator');
            if (scrollIndicator) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.transition = 'opacity 0.5s ease';
            }
            hasScrolled = true;
        }
    }, { once: false });
});

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c🎬 Mova Ads - Transformando Imagens em Resultados', 'color: #ff6b35; font-size: 20px; font-weight: bold;');
console.log('%cSite desenvolvido com ❤️', 'color: #667eea; font-size: 14px;');
