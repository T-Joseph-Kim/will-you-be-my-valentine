const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// Create floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    
    document.querySelector('.hearts-background').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Create hearts periodically
setInterval(createHeart, 300);

// Create crying cat
function createCryingCat() {
    const cat = document.createElement('img');
    cat.classList.add('crying-cat');
    
    // Random selection from the three sad cat images
    const catImages = ['../images/sad_cat_1.png', '../images/sad_cat_2.gif', '../images/sad_cat_3.webp'];
    cat.src = catImages[Math.floor(Math.random() * catImages.length)];
    
    cat.style.left = Math.random() * 100 + '%';
    cat.style.animationDuration = (Math.random() * 2 + 3) + 's';
    
    document.querySelector('.hearts-background').appendChild(cat);
    
    setTimeout(() => {
        cat.remove();
    }, 5000);
}

// Array of texts for the No button
const noTexts = [
    'No',
    'Are you sure?',
    'Really sure?',
    'Think again',
    'Last chance!',
    'You will regret this',
    'Give it another thought!',
    'STOP IT',
    'Just press yes please :(',
    'Don\'t do this',
    'Please reconsider',
    'Please don\'t',
    'Nooooooooooooooo',
    'Please don\'t',
    'Why are you still clicking no'
];

let noClickCount = 0;
let yesSize = 1;

// When Yes button is clicked
yesBtn.addEventListener('click', () => {
    window.location.href = 'yes.html';
});

// When No button is clicked
noBtn.addEventListener('click', (e) => {
    noClickCount++;
    
    // Change the text
    if (noClickCount < noTexts.length) {
        noBtn.textContent = noTexts[noClickCount];
    }
    
    // Make Yes button bigger
    yesSize += 0.3;
    yesBtn.style.transform = `scale(${yesSize})`;
    
    // Make No button absolutely positioned after first click
    if (noClickCount === 1) {
        noBtn.style.position = 'absolute';
    }
    
    // Create crying cat
    createCryingCat();
    
    // Move No button to a random position
    moveNoButton();
});

function moveNoButton() {
    // Make sure button is positioned
    if (noBtn.style.position !== 'absolute') {
        noBtn.style.position = 'absolute';
    }
    
    const container = document.querySelector('.button-container');
    const containerRect = container.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();
    
    let newLeft, newTop;
    let attempts = 0;
    let overlapping = true;
    
    // Keep trying until we find a position that doesn't overlap with Yes button
    while (overlapping && attempts < 100) {
        // Generate random position - wider range to have more options
        const maxX = containerRect.width / 2 - 80;
        const maxY = containerRect.height / 2 - 80;
        
        newLeft = (Math.random() * 2 - 1) * maxX;
        newTop = (Math.random() * 2 - 1) * maxY;
        
        // Calculate the absolute position where No button would be
        const noBtnCenterX = containerRect.left + containerRect.width / 2;
        const noBtnCenterY = containerRect.top + containerRect.height / 2;
        const noBtnLeft = noBtnCenterX + newLeft;
        const noBtnTop = noBtnCenterY + newTop;
        const noBtnRight = noBtnLeft + noRect.width;
        const noBtnBottom = noBtnTop + noRect.height;
        
        // Add generous padding based on current Yes button scale to account for growth
        const scaleFactor = yesSize;
        const padding = 60 * scaleFactor;
        const yesLeft = yesRect.left - padding;
        const yesRight = yesRect.right + padding;
        const yesTop = yesRect.top - padding;
        const yesBottom = yesRect.bottom + padding;
        
        // Check if No button would overlap with Yes button
        overlapping = !(
            noBtnRight < yesLeft ||
            noBtnLeft > yesRight ||
            noBtnBottom < yesTop ||
            noBtnTop > yesBottom
        );
        
        attempts++;
    }
    
    noBtn.style.left = `${newLeft}px`;
    noBtn.style.top = `${newTop}px`;
}
