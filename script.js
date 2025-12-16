// Smooth scroll for navigation links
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

// GIF Data - Your actual GIF paths
const gifData = [
    { url: 'gifs/toddler_interpretability_gif.gif', label: 'Interpretability' },
    { url: 'gifs/toddler_controlability_sketch_gif_1.gif', label: 'Sketch Control' },
    { url: 'gifs/toddler_controlability_sketch_gif_2.gif', label: 'Sketch Editing' },
    { url: 'gifs/toddler_controlability_palette_gif_1.gif', label: 'Palette Control' },
    { url: 'gifs/toddler_controlability_palette_gif_2.gif', label: 'Color Editing' }
];

// Load GIFs into cards
const gifCards = document.querySelectorAll('.gif-card');

gifCards.forEach((card, index) => {
    if (gifData[index]) {
        loadGif(card, gifData[index].url, gifData[index].label);
    }
});

// Enhanced hover effect for GIF cards - just handle opacity
gifCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Dim other cards slightly
        gifCards.forEach(otherCard => {
            if (otherCard !== this) {
                otherCard.style.opacity = '0.6';
            }
        });
    });
    
    card.addEventListener('mouseleave', function() {
        // Restore all cards
        gifCards.forEach(otherCard => {
            otherCard.style.opacity = '1';
        });
    });
});

// Add parallax effect to hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation (will be used for future sections)
document.querySelectorAll('.gif-card, .highlight-item').forEach(el => {
    observer.observe(el);
});

// Capability cards hover effect (same as GIF cards)
const capabilityCards = document.querySelectorAll('.capability-card');

capabilityCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Dim other cards
        capabilityCards.forEach(otherCard => {
            if (otherCard !== this) {
                otherCard.style.opacity = '0.3';
            }
        });
    });
    
    card.addEventListener('mouseleave', function() {
        // Restore all cards
        capabilityCards.forEach(otherCard => {
            otherCard.style.opacity = '1';
        });
    });
});

// Add loading state handler for when GIFs are added
function loadGif(cardElement, gifUrl, label) {
    const placeholder = cardElement.querySelector('.gif-placeholder');
    
    const img = document.createElement('img');
    img.src = gifUrl;
    img.alt = label;
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.5s ease';
    
    img.onload = () => {
        placeholder.innerHTML = '';
        placeholder.appendChild(img);
        setTimeout(() => {
            img.style.opacity = '1';
        }, 50);
        
        // Re-add label
        const labelElement = document.createElement('span');
        labelElement.className = 'gif-label';
        labelElement.textContent = label;
        cardElement.appendChild(labelElement);
    };
    
    img.onerror = () => {
        placeholder.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <p>Failed to load</p>
            <span style="font-size: 12px; opacity: 0.7;">${label}</span>
        `;
    };
}

// Copy BibTeX to clipboard
function copyBibTeX() {
    const bibtexText = document.querySelector('.bibtex-code code').textContent;
    navigator.clipboard.writeText(bibtexText).then(() => {
        const button = document.querySelector('.copy-button');
        const originalHTML = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i> Copied!';
        button.style.background = '#48bb78';
        
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.style.background = '#667eea';
        }, 2000);
    });
}

console.log('ToddlerDiffusion website loaded successfully! 🎨');
