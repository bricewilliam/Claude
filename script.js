// Fish colors and configurations
const fishColors = [
    { body: '#FF6B6B', accent: '#EE5A5A' },  // Red
    { body: '#4ECDC4', accent: '#3DBDB5' },  // Teal
    { body: '#FFE66D', accent: '#FFD93D' },  // Yellow
    { body: '#FF8C42', accent: '#FF7B2D' },  // Orange
    { body: '#A8E6CF', accent: '#8FD9B8' },  // Mint
    { body: '#DDA0DD', accent: '#CC8FCC' },  // Plum
    { body: '#87CEEB', accent: '#6BB8D9' },  // Sky blue
    { body: '#F08080', accent: '#E06C6C' },  // Light coral
    { body: '#98D8C8', accent: '#7FCBB8' },  // Seafoam
    { body: '#FFB347', accent: '#FFA030' },  // Pastel orange
];

// Fish class
class Fish {
    constructor(container) {
        this.container = container;
        this.element = null;
        this.direction = Math.random() > 0.5 ? 'right' : 'left';
        this.speed = this.getRandomSpeed();
        this.size = this.getRandomSize();
        this.color = fishColors[Math.floor(Math.random() * fishColors.length)];
        this.yPosition = this.getRandomYPosition();

        this.createFish();
        this.startSwimming();
    }

    getRandomSpeed() {
        return 8 + Math.random() * 12; // 8-20 seconds to cross screen
    }

    getRandomSize() {
        return 0.5 + Math.random() * 1; // Scale 0.5 to 1.5
    }

    getRandomYPosition() {
        // Keep fish in the water area (not in sand or too close to surface)
        return 100 + Math.random() * (window.innerHeight - 250);
    }

    createFish() {
        // Create fish container
        this.element = document.createElement('div');
        this.element.className = `fish swimming-${this.direction}`;
        this.element.style.top = `${this.yPosition}px`;
        this.element.style.animationDuration = `${this.speed}s`;
        this.element.style.transform = `scale(${this.size})`;

        // Create fish body
        const body = document.createElement('div');
        body.className = 'fish-body';
        body.style.backgroundColor = this.color.body;

        // Create eye
        const eye = document.createElement('div');
        eye.className = 'fish-eye';
        body.appendChild(eye);

        // Create tail
        const tail = document.createElement('div');
        tail.className = 'fish-tail';
        tail.style.borderRightColor = this.color.accent;
        body.appendChild(tail);

        // Create top fin
        const finTop = document.createElement('div');
        finTop.className = 'fish-fin-top';
        finTop.style.borderBottomColor = this.color.accent;
        body.appendChild(finTop);

        // Create bottom fin
        const finBottom = document.createElement('div');
        finBottom.className = 'fish-fin-bottom';
        finBottom.style.borderTopColor = this.color.accent;
        body.appendChild(finBottom);

        this.element.appendChild(body);
        this.container.appendChild(this.element);
    }

    startSwimming() {
        // Randomly change vertical position during swim
        this.yMovementInterval = setInterval(() => {
            this.yPosition = this.getRandomYPosition();
            this.element.style.top = `${this.yPosition}px`;
        }, 3000 + Math.random() * 4000);

        // Remove fish and create new one when animation ends
        this.element.addEventListener('animationiteration', () => {
            this.resetFish();
        });
    }

    resetFish() {
        // Change direction randomly
        this.direction = Math.random() > 0.5 ? 'right' : 'left';
        this.element.className = `fish swimming-${this.direction}`;

        // Randomize properties
        this.speed = this.getRandomSpeed();
        this.size = this.getRandomSize();
        this.color = fishColors[Math.floor(Math.random() * fishColors.length)];

        this.element.style.animationDuration = `${this.speed}s`;
        this.element.style.transform = `scale(${this.size})`;

        // Update colors
        const body = this.element.querySelector('.fish-body');
        body.style.backgroundColor = this.color.body;

        const tail = this.element.querySelector('.fish-tail');
        tail.style.borderRightColor = this.color.accent;

        const finTop = this.element.querySelector('.fish-fin-top');
        finTop.style.borderBottomColor = this.color.accent;

        const finBottom = this.element.querySelector('.fish-fin-bottom');
        finBottom.style.borderTopColor = this.color.accent;
    }

    destroy() {
        clearInterval(this.yMovementInterval);
        this.element.remove();
    }
}

// School of fish manager
class FishSchool {
    constructor(numberOfFish = 8) {
        this.container = document.getElementById('fishContainer');
        this.fish = [];
        this.numberOfFish = numberOfFish;

        this.init();
    }

    init() {
        // Create fish with staggered timing
        for (let i = 0; i < this.numberOfFish; i++) {
            setTimeout(() => {
                this.fish.push(new Fish(this.container));
            }, i * 500);
        }
    }

    addFish() {
        this.fish.push(new Fish(this.container));
        this.numberOfFish++;
    }

    removeFish() {
        if (this.fish.length > 0) {
            const fish = this.fish.pop();
            fish.destroy();
            this.numberOfFish--;
        }
    }
}

// Initialize the fish school when page loads
document.addEventListener('DOMContentLoaded', () => {
    const school = new FishSchool(10);

    // Add click to add more fish
    document.querySelector('.ocean').addEventListener('click', (e) => {
        // Don't add fish if clicking on title
        if (!e.target.closest('.title-overlay')) {
            school.addFish();
        }
    });

    // Log instructions
    console.log('Click anywhere in the ocean to add more fish!');
});

// Handle window resize
window.addEventListener('resize', () => {
    // Fish will naturally adjust on their next position change
});
