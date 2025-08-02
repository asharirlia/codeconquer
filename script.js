// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});

// Get Started button scroll
document.getElementById('getStarted').addEventListener('click', () => {
    document.getElementById('html').scrollIntoView({ behavior: 'smooth' });
});

// Color changing demo
const colors = ['#2563eb', '#dc2626', '#059669', '#7c3aed', '#ea580c'];
let colorIndex = 0;

document.getElementById('changeColor').addEventListener('click', () => {
    colorIndex = (colorIndex + 1) % colors.length;
    document.querySelector('.color-box').style.backgroundColor = colors[colorIndex];
});

// Alert demo
document.getElementById('showAlert').addEventListener('click', () => {
    alert('Hello! This is a JavaScript alert.');
});

// Counter demo
let count = 0;
const countDisplay = document.getElementById('count');
document.getElementById('increment').addEventListener('click', () => {
    count++;
    countDisplay.textContent = count;
});