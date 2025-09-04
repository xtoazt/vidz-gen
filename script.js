const GEMINI_API_KEY = 'AIzaSyB-wBKdbcjiXW5ppgAUqVkX9jq9FDkc2BE';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target === 4.9 ? '4.9' : target.toLocaleString();
                clearInterval(timer);
            } else {
                counter.textContent = target === 4.9 ? current.toFixed(1) : Math.floor(current).toLocaleString();
            }
        }, 20);
    });
}

function showVideoResult() {
    const videoResult = document.getElementById('video-result');
    videoResult.style.display = 'block';
    videoResult.scrollIntoView({ behavior: 'smooth' });
}

function hideVideoResult() {
    const videoResult = document.getElementById('video-result');
    videoResult.style.display = 'none';
}

function showLoading() {
    const loadingSpinner = document.getElementById('loading-spinner');
    const videoContent = document.getElementById('video-content');
    loadingSpinner.style.display = 'flex';
    videoContent.style.display = 'none';
}

function hideLoading() {
    const loadingSpinner = document.getElementById('loading-spinner');
    const videoContent = document.getElementById('video-content');
    loadingSpinner.style.display = 'none';
    videoContent.style.display = 'block';
}

async function generateVideoScript(topic, style, duration) {
    const prompt = `Create a compelling video script for a ${duration}-second vertical video about "${topic}" in a ${style} style. The script should be engaging, suitable for TikTok/Instagram Reels/YouTube Shorts, and include:
    
    1. A hook in the first 3 seconds
    2. Main content that delivers value
    3. A strong call-to-action at the end
    4. Scene descriptions for visual elements
    
    Format the response as a structured script with timestamps and visual cues.`;

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        console.error('Error generating video script:', error);
        throw error;
    }
}

async function handleVideoGeneration() {
    const topic = document.getElementById('video-topic').value;
    const style = document.getElementById('video-style').value;
    const duration = document.getElementById('video-duration').value;

    if (!topic.trim()) {
        alert('Please enter a video topic');
        return;
    }

    showVideoResult();
    showLoading();

    try {
        const script = await generateVideoScript(topic, style, duration);
        
        setTimeout(() => {
            hideLoading();
            document.getElementById('generated-script').innerHTML = `<strong>Generated Script:</strong><br><br>${script.replace(/\n/g, '<br>')}`;
        }, 2000);
        
    } catch (error) {
        hideLoading();
        document.getElementById('generated-script').innerHTML = `<div style="color: #e74c3c;"><strong>Error:</strong> Failed to generate video script. Please try again.</div>`;
    }
}

function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

function addHoverEffects() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function initializeParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroVisual = document.querySelector('.hero-visual');
        
        if (heroVisual) {
            heroVisual.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    setTimeout(animateCounters, 500);
    
    const generateButtons = document.querySelectorAll('#generate-video-btn, #create-video-btn');
    generateButtons.forEach(button => {
        button.addEventListener('click', handleVideoGeneration);
    });
    
    const generateAnotherBtn = document.querySelector('.video-actions .btn-primary');
    if (generateAnotherBtn) {
        generateAnotherBtn.addEventListener('click', () => {
            hideVideoResult();
            document.getElementById('video-topic').value = '';
        });
    }
    
    addSmoothScrolling();
    addHoverEffects();
    initializeParallaxEffect();
    
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
});