const skills = document.querySelectorAll('.skill-card');
const bg = document.getElementById('bg-effect');

skills.forEach(skill => {
    skill.addEventListener('click', (e) => {

        // 🏆 Certificate FIRST
        if (skill.classList.contains('cert')) {
            const img = skill.getAttribute('data-img');
            openCert(img);
            return;
        }

        const type = skill.getAttribute('data-skill');

        // 🦈 Wireshark
        if (type === "wireshark") {
            createSharkEffect(e.clientX, e.clientY);
        }

        // 💥 Burp
        if (type === "burp") {
            createBlast(e.clientX, e.clientY);
        }

        // 🐍 Python
        if (type === "python") {
            for (let i = 0; i < 5; i++) {
                createDataFlow(e.clientX, e.clientY);
            }
        }

        // 🌊 Default ripple
        const effect = document.createElement('div');
        effect.classList.add('effect', type);

        effect.style.left = e.clientX + 'px';
        effect.style.top = e.clientY + 'px';
        effect.style.width = '120px';
        effect.style.height = '120px';

        bg.appendChild(effect);

        setTimeout(() => effect.remove(), 1000);

    });
});
// MATRIX EFFECT
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "01";
const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = Array.from({ length: columns }).fill(1);

function drawMatrix() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff99";
    ctx.font = fontSize + "px monospace";

    drops.forEach((y, i) => {
        const text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, i * fontSize, y * fontSize);

        if (y * fontSize > canvas.height && Math.random() > 0.95) {
            drops[i] = 0;
        }

        drops[i]++;
    });
}

setInterval(drawMatrix, 50);
// TERMINAL TYPING
const text = "Initializing system...\nLoading modules...\nAccess Granted.";
let i = 0;

function typeTerminal() {
    if (i < text.length) {
        document.getElementById("terminal-text").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeTerminal, 40);
    } else {
        setTimeout(() => {
            document.getElementById("terminal").style.display = "none";
        }, 1000);
    }
}

typeTerminal();

function createSharkEffect(x, y) {
    const bite = document.createElement("div");
    bite.classList.add("shark-bite");

    bite.style.left = x + "px";
    bite.style.top = y + "px";

    document.body.appendChild(bite);

    setTimeout(() => bite.remove(), 800);
}