const messages = [
    "Sure kana ba?",
    "Sure ka??",
    "Talaga ba🙄?",
    "Baka naman oh☹️...",
    "Isipin mong mabuti!😝",
    "Kapag sinabi mong No edi wag☹️...",
    "Malungkot na oh🥲...",
    "Lah🥹...",
    "Ok fine, wag nalang😟...",
    "Wala No choice kana😢..."
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');

    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    // Grow the Yes button smoothly
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.4}px`;
    yesButton.style.padding = `${12 + messageIndex * 3}px ${28 + messageIndex * 6}px`;

    // Wiggle the Yes button to draw attention
    yesButton.style.animation = 'none';
    void yesButton.offsetWidth;
    yesButton.style.animation = 'wiggle 0.5s ease';

    // Shrink the No button slightly
    const noSize = parseFloat(window.getComputedStyle(noButton).fontSize);
    if (noSize > 10) {
        noButton.style.fontSize = `${noSize * 0.9}px`;
    }
}

// Buttons dodge the cursor (Yes stops after 3 attempts)
const dodgeCounts = { yes: 0, no: 0 };
const isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

function dodgeButton(btn) {
    const isYes = btn.classList.contains('yes-button');
    const key = isYes ? 'yes' : 'no';
    dodgeCounts[key]++;

    // After 3 dodges, the Yes button stays put
    if (isYes && dodgeCounts.yes > 3) return;

    const padding = 20;
    const maxX = window.innerWidth - btn.offsetWidth - padding;
    const maxY = window.innerHeight - btn.offsetHeight - padding;
    const newX = Math.max(padding, Math.random() * maxX);
    const newY = Math.max(padding, Math.random() * maxY);
    btn.style.position = 'fixed';
    btn.style.left = newX + 'px';
    btn.style.top = newY + 'px';
    btn.style.zIndex = '100';

    // Burst of tiny sparkles where it was (desktop only)
    if (!isMobile) {
        for (let i = 0; i < 5; i++) {
            createSparkle(
                btn.getBoundingClientRect().left + btn.offsetWidth / 2,
                btn.getBoundingClientRect().top + btn.offsetHeight / 2
            );
        }
    }
}

// On mobile, dodge on touchstart instead of mouseover
if (isMobile) {
    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('.yes-button, .no-button').forEach(btn => {
            btn.addEventListener('touchstart', (e) => {
                const isYes = btn.classList.contains('yes-button');
                if (isYes && dodgeCounts.yes > 3) return;
                e.preventDefault();
                dodgeButton(btn);
            }, { passive: false });
        });
    });
}

function handleYesClick() {
    // Mini confetti burst before redirect
    for (let i = 0; i < 40; i++) {
        createConfetti();
    }
    const container = document.querySelector('.container');
    container.style.transition = 'all 0.6s ease';
    container.style.transform = 'scale(1.2)';
    container.style.opacity = '0';
    setTimeout(() => {
        window.location.href = "yes_page.html";
    }, 600);
}

// ===== TWINKLING STARS =====
const canvas = document.getElementById('starsCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = [];
    for (let i = 0; i < 150; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 0.5,
            alpha: Math.random(),
            speed: Math.random() * 0.02 + 0.005,
            direction: Math.random() > 0.5 ? 1 : -1
        });
    }

    function animateStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stars.forEach(star => {
            star.alpha += star.speed * star.direction;
            if (star.alpha >= 1) star.direction = -1;
            if (star.alpha <= 0.1) star.direction = 1;

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
            ctx.fill();

            // Soft glow
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius * 3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 200, 230, ${star.alpha * 0.15})`;
            ctx.fill();
        });
        requestAnimationFrame(animateStars);
    }
    animateStars();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ===== SPARKLE CURSOR TRAIL =====
const sparkleSymbols = ['✦', '✧', '⋆', '˚', '✩', '꙳'];
const sparkleContainer = document.getElementById('sparkles');

function createSparkle(x, y) {
    const sparkle = document.createElement('span');
    sparkle.classList.add('sparkle');
    sparkle.textContent = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
    sparkle.style.left = (x + (Math.random() - 0.5) * 20) + 'px';
    sparkle.style.top = (y + (Math.random() - 0.5) * 20) + 'px';
    sparkle.style.color = `hsl(${330 + Math.random() * 60}, 100%, ${70 + Math.random() * 20}%)`;
    sparkleContainer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
}

// Magic cursor (desktop only)
if (!isMobile) {
    const magicCursor = document.createElement('div');
    magicCursor.classList.add('magic-cursor');
    document.body.appendChild(magicCursor);

    let sparkleThrottle = 0;
    document.addEventListener('mousemove', (e) => {
        magicCursor.style.left = e.clientX + 'px';
        magicCursor.style.top = e.clientY + 'px';

        sparkleThrottle++;
        if (sparkleThrottle % 3 === 0) {
            createSparkle(e.clientX, e.clientY);
        }
    });
}

// ===== MINI CONFETTI ON YES =====
function createConfetti() {
    const confetti = document.createElement('div');
    const colors = ['#ff6b9d', '#c44569', '#ff9dbd', '#ffd93d', '#6c5ce7', '#a29bfe', '#55efc4', '#fd79a8'];
    confetti.style.cssText = `
        position: fixed;
        width: ${Math.random() * 10 + 5}px;
        height: ${Math.random() * 10 + 5}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        left: 50%;
        top: 50%;
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        pointer-events: none;
        z-index: 10000;
        animation: confettiBurst 0.8s ease-out forwards;
        --tx: ${(Math.random() - 0.5) * 400}px;
        --ty: ${(Math.random() - 0.5) * 400}px;
        --rot: ${Math.random() * 720}deg;
    `;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 800);
}

// Inject keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes wiggle {
        0%, 100% { transform: rotate(0deg) scale(1.08); }
        25% { transform: rotate(-5deg) scale(1.08); }
        75% { transform: rotate(5deg) scale(1.08); }
    }
    @keyframes confettiBurst {
        0% {
            transform: translate(0, 0) rotate(0deg) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);