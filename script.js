// --- Kinetic Facade ---
const facadeGrid = document.getElementById('facade-grid');
const sunSlider = document.getElementById('sun-slider');
const windSlider = document.getElementById('wind-slider');

function initFacade() {
    for (let i = 0; i < 100; i++) {
        const panel = document.createElement('div');
        panel.className = 'panel';
        facadeGrid.appendChild(panel);
    }
}

function updateFacade() {
    const sunVal = sunSlider.value;
    const windVal = windSlider.value;
    const panels = document.querySelectorAll('.panel');
    
    panels.forEach((p, i) => {
        const row = Math.floor(i / 10);
        const col = i % 10;
        const delay = (row + col) * 10;
        
        const rotation = (sunVal / 360) * 180;
        const scale = 1 - (windVal / 200);
        
        p.style.transform = `rotateY(${rotation}deg) scale(${scale})`;
    });
}

sunSlider.addEventListener('input', updateFacade);
windSlider.addEventListener('input', updateFacade);

// --- Vertical Forest ---
const seasonBtns = document.querySelectorAll('.season-btn');
const foliage = document.getElementById('foliage');
const rainBtn = document.getElementById('simulate-rain');

seasonBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        seasonBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const season = btn.dataset.season;
        
        if (season === 'autumn') {
            foliage.style.background = '#8B4513';
        } else if (season === 'winter') {
            foliage.style.background = '#ddd';
            foliage.style.height = '50%';
        } else if (season === 'spring') {
            foliage.style.background = '#FFB6C1';
            foliage.style.height = '100%';
        } else {
            foliage.style.background = '#228B22';
            foliage.style.height = '100%';
        }
    });
});

rainBtn.addEventListener('click', () => {
    foliage.style.boxShadow = '0 0 50px #87CEEB';
    setTimeout(() => foliage.style.boxShadow = 'none', 2000);
});

// --- Rotating Tower ---
const tower = document.getElementById('rotating-structure');
function initTower() {
    for (let i = 0; i < 12; i++) {
        const floor = document.createElement('div');
        floor.className = 'floor';
        tower.appendChild(floor);
    }
}

document.getElementById('view-mode').addEventListener('click', () => {
    const floors = document.querySelectorAll('.floor');
    floors.forEach((f, i) => f.style.transform = `rotateY(45deg)`);
});

document.getElementById('wind-mode').addEventListener('click', () => {
    const floors = document.querySelectorAll('.floor');
    floors.forEach((f, i) => f.style.transform = `rotateY(${i * 30}deg)`);
});

// --- Adaptive Apartment ---
const timeBtns = document.querySelectorAll('.time-btn');
const apartment = document.getElementById('apartment-3d');

timeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const time = btn.dataset.time;
        if (time === 'morning') {
            apartment.style.transform = 'rotateX(20deg) rotateY(-20deg)';
        } else if (time === 'noon') {
            apartment.style.transform = 'rotateX(90deg) rotateY(0deg)';
        } else if (time === 'evening') {
            apartment.style.transform = 'rotateX(0deg) rotateY(180deg)';
        }
    });
});

initFacade();
updateFacade();
initTower();


// --- Procedural Ambient Audio Engine ---
const AmbientAudio = (() => {
    let ctx = null;
    let initialized = false;

    const init = () => {
        if (initialized) return;
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create a deep drone
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(55, ctx.currentTime); // A1 note

        lfo.frequency.setValueAtTime(0.5, ctx.currentTime);
        lfoGain.gain.setValueAtTime(10, ctx.currentTime);
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        lfo.start();
        initialized = true;
    };

    return {
        start: () => {
            if (ctx && ctx.state === 'suspended') ctx.resume();
            init();
        }
    };
})();

// Trigger on first interaction
['click', 'scroll', 'keydown'].forEach(evt => {
    window.addEventListener(evt, () => AmbientAudio.start(), { once: true });
});
