// Lock Screen Logic
const lockScreen = document.getElementById('lockScreen');
const mainContainer = document.getElementById('mainContainer');
const pinDisplay = document.getElementById('pinDisplay');
const pinError = document.getElementById('pinError');
const pinBtns = document.querySelectorAll('.pin-btn');
const pinDots = document.querySelectorAll('.pin-dot');

const correctPin = '805951';
let enteredPin = '';

pinBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const num = btn.getAttribute('data-num');
        
        if (num === 'clear') {
            enteredPin = '';
            updatePinDisplay();
            pinError.textContent = '';
        } else if (num === 'enter') {
            checkPin();
        } else if (enteredPin.length < 6) {
            enteredPin += num;
            updatePinDisplay();
            pinError.textContent = '';
            
            // Auto-check when 6 digits are entered
            if (enteredPin.length === 6) {
                setTimeout(checkPin, 300);
            }
        }
    });
});

function updatePinDisplay() {
    pinDots.forEach((dot, index) => {
        if (index < enteredPin.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled');
        }
    });
}

function checkPin() {
    if (enteredPin === correctPin) {
        pinError.textContent = '✓ Unlocked! 💕';
        pinError.style.color = '#4caf50';
        
        setTimeout(() => {
            lockScreen.classList.add('unlocking');
            setTimeout(() => {
                lockScreen.style.display = 'none';
                mainContainer.style.display = 'flex';
                mainContainer.style.animation = 'fadeIn 0.8s ease-out';
            }, 800);
        }, 500);
    } else {
        pinError.textContent = '✗ di mo na ko love!';
        pinError.style.color = '#c62828';
        enteredPin = '';
        updatePinDisplay();
        
        // Shake animation
        pinDisplay.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            pinDisplay.style.animation = '';
        }, 500);
    }
}

// Get elements
const floatingHeartsContainer = document.getElementById('floatingHearts');
const questionScreen = document.getElementById('questionScreen');
const successScreen = document.getElementById('successScreen');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const attemptsText = document.getElementById('attemptsText');
const hintText = document.getElementById('hintText');

// Valentine's question logic
let attempts = 0;
let yesBtnScale = 1;
let noBtnSize = 1;

const noButtonTexts = [
    "No",
    "Are you sure? 🥺",
    "Think again! 💭",
    "Really? 🤔",
    "But... but... 🥹",
    "Please reconsider 💔",
    "You're breaking my heart 😢",
    "One more chance? 🙏",
    "I'll be sad 😭",
    "Pretty please? 🥺"
];

const funMessages = [
    "Oops! The button is shy! 😊",
    "It's playing hard to get! 💃",
    "Catch me if you can! 🏃‍♂️",
    "The 'Yes' button looks better! ✨",
    "Why not just say yes? 💕",
    "The universe wants you to click Yes! 🌟",
    "Even the button knows the right answer! 😉",
    "Your heart knows what to do! 💓",
    "Just click Yes! It's meant to be! 💖",
    "The 'No' button has given up! 😅"
];

// Make No button run away on hover and click
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Touch support for mobile
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Yes button click - celebration!
yesBtn.addEventListener('click', () => {
    if (hintText) hintText.style.display = 'none';
    
    // Animate out question screen
    questionScreen.style.animation = 'fadeOut 0.5s ease-out forwards';
    
    setTimeout(() => {
        questionScreen.style.display = 'none';
        successScreen.style.display = 'block';
        
        // Massive heart explosion!
        createMassiveHeartExplosion();
    }, 500);
});

function moveNoButton() {
    attempts++;
    
    // Make No button absolute positioned after first attempt
    if (attempts === 1) {
        noBtn.style.position = 'absolute';
        noBtn.style.right = 'auto';
    }
    
    // Hide hint after first attempt
    if (hintText) hintText.style.display = 'none';
    
    // Get viewport dimensions
    const container = document.querySelector('.button-container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const yesBtnRect = yesBtn.getBoundingClientRect();
    
    // Calculate safe random position that avoids Yes button area
    const padding = 40;
    const avoidRadius = 200; // Increased distance to keep away from Yes button
    let randomX, randomY;
    let isValidPosition = false;
    let attempts_pos = 0;
    
    // Define possible quadrants (prefer upper positions)
    const positions = [
        { x: -1, y: -1 }, // top-left (preferred)
        { x: 1, y: -1 },  // top-right (preferred)
        { x: 0, y: -1.5 }, // top-center
        { x: -1.5, y: -0.5 }, // left-upper
        { x: 1.5, y: -0.5 }   // right-upper
    ];
    
    // Shuffle positions for randomness
    const shuffled = positions.sort(() => Math.random() - 0.5);
    
    // Try each quadrant until we find a safe position
    for (let pos of shuffled) {
        const baseX = pos.x * (containerRect.width / 3.5);
        const baseY = pos.y * 70; // Negative values push upward
        
        randomX = baseX + (Math.random() - 0.5) * 50;
        randomY = baseY + (Math.random() - 0.5) * 30;
        
        // Calculate distance from Yes button center
        const yesBtnCenterX = 0; // Yes button stays centered
        const yesBtnCenterY = 0;
        
        const distance = Math.sqrt(
            Math.pow(randomX - yesBtnCenterX, 2) + 
            Math.pow(randomY - yesBtnCenterY, 2)
        );
        
        // Accept position if far enough from Yes button
        if (distance > avoidRadius) {
            isValidPosition = true;
            break;
        }
    }
    
    // Fallback: force it to upper area if no good position found
    if (!isValidPosition) {
        randomX = (Math.random() - 0.5) * (containerRect.width / 2);
        randomY = -80 - (Math.random() * 30); // Force upward
    }
    
    // Shrink No button progressively
    noBtnSize = Math.max(0.4, 1 - (attempts * 0.1));
    
    // Apply transformation with rotation for more dynamic movement
    const rotation = (Math.random() - 0.5) * 30;
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px) scale(${noBtnSize}) rotate(${rotation}deg)`;
    
    // Grow Yes button (with a reasonable limit)
    yesBtnScale += 0.08;
    const maxScale = 1.6; // Cap the maximum size
    yesBtnScale = Math.min(yesBtnScale, maxScale);
    yesBtn.style.transform = `scale(${yesBtnScale})`;
    
    // Change button text
    const textIndex = Math.min(attempts, noButtonTexts.length - 1);
    noBtn.querySelector('.btn-text').textContent = noButtonTexts[textIndex];
    
    // Update message
    const messageIndex = Math.min(attempts - 1, funMessages.length - 1);
    attemptsText.textContent = funMessages[messageIndex];
    
    // Add a puff of hearts
    createHeartPuff(noBtn);
    
    // Make No button nearly invisible after many attempts
    if (attempts > 8) {
        noBtn.style.opacity = Math.max(0.2, 1 - (attempts - 8) * 0.1);
    }
}

function createHeartPuff(element) {
    const rect = element.getBoundingClientRect();
    const containerRect = floatingHeartsContainer.getBoundingClientRect();
    
    for (let i = 0; i < 3; i++) {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.textContent = ['💕', '💖', '💗'][i];
        heart.style.left = (rect.left - containerRect.left + rect.width / 2) + 'px';
        heart.style.top = (rect.top - containerRect.top) + 'px';
        heart.style.fontSize = '1.5rem';
        
        floatingHeartsContainer.appendChild(heart);
        
        setTimeout(() => heart.remove(), 5000);
    }
}

function createMassiveHeartExplosion() {
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💞'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
            heart.style.animationDelay = (Math.random() * 0.5) + 's';
            
            floatingHeartsContainer.appendChild(heart);
            
            setTimeout(() => heart.remove(), 6000);
        }, i * 100);
    }
}


function createSingleHeart() {
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    
    floatingHeartsContainer.appendChild(heart);
    
    setTimeout(() => heart.remove(), 6000);
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.8); }
    }
`;
document.head.appendChild(style);

// Keep hearts floating periodically
setInterval(() => {
    if (successScreen.style.display === 'block') {
        createSingleHeart();
    }
}, 2000);

// Function to create floating hearts
function createFloatingHearts() {
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
            
            floatingHeartsContainer.appendChild(heart);
            
            // Remove heart after animation
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }, i * 200);
    }
}

// Create initial floating hearts on page load
window.addEventListener('load', () => {
    setTimeout(() => {
        createFloatingHearts();
    }, 500);
});

// Periodic floating hearts
setInterval(() => {
    if (!hiddenMessage.classList.contains('show')) {
        createSingleHeart();
    }
}, 2000);

function createSingleHeart() {
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    
    floatingHeartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 5000);
}
