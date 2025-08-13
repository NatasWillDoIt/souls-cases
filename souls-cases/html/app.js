
let possibleRewards = [];

window.onload = function() {
    const crateUI = document.getElementById('crate-ui');
    crateUI.classList.add('hidden');
    crateUI.style.display = 'none'; 
    crateUI.style.background = 'transparent'; 
    crateUI.style.pointerEvents = 'none';
    document.body.style.background = 'transparent';
    document.body.style.backgroundColor = 'transparent';
    console.log('[CyberCrate] UI hidden (window.onload)');
    if (typeof GetParentResourceName === 'function') {
        fetch('https://' + GetParentResourceName() + '/close', { method: 'POST' })
            .catch(e => console.log('[CyberCrate] NUI fetch failed (window.onload)', e));
    }
};

window.addEventListener('message', (event) => {
    console.log('[CyberCrate] NUI message received:', event.data);
    const crateUI = document.getElementById('crate-ui');
    if (!crateUI) {
        console.error('[CyberCrate] ERROR: #crate-ui element not found!');
        return;
    }
    if (event.data.action === 'open') {
        possibleRewards = event.data.items || [];
        crateUI.classList.remove('hidden');
        crateUI.style.display = 'flex';
        crateUI.style.pointerEvents = 'auto';
        crateUI.style.background = 'rgba(10, 10, 30, 0.95)';
        document.body.style.background = '';
        document.body.style.backgroundColor = '';
        console.log('[CyberCrate] UI shown (action=open), crateUI classes:', crateUI.className, 'style.display:', crateUI.style.display);
        document.getElementById('reward').classList.add('hidden');
        document.getElementById('close-btn').classList.add('hidden');
        document.getElementById('open-btn').classList.remove('hidden');
        const rewardStrip = document.getElementById('reward-strip');
        rewardStrip.innerHTML = '';
        let pool = [];
        for (let i = 0; i < 8; i++) { // reduce pool size for faster animation
            for (const r of possibleRewards) {
                pool.push(r);
            }
        }
 
        pool = pool.sort(() => Math.random() - 0.5);
        for (let i = 0; i < pool.length; i++) {
            const item = pool[i];
            const div = document.createElement('div');
            div.className = 'reward-item';
            div.innerHTML = `<img src="nui://qb-inventory/html/images/${item.image}" alt="${item.label}" style="max-width:64px;max-height:64px;"><div style="font-size:0.8em;color:#fff;">${item.label}</div>`;
            rewardStrip.appendChild(div);
        }
        rewardStrip.style.transform = 'translateX(0px)';
    }
    if (event.data.action === 'showReward') {
        crateUI.classList.remove('hidden');
        document.getElementById('open-btn').classList.add('hidden');
        const rewardStrip = document.getElementById('reward-strip');
        const pool = event.data.pool || [];
        const winnerIdx = event.data.winnerIdx || 0;
        console.log('[CyberCrate][CLIENT] Pool size:', pool.length, 'WinnerIdx:', winnerIdx, 'WinnerName:', pool[winnerIdx]);
        rewardStrip.innerHTML = '';
        const itemWidth = 96 + 16; 
        const container = document.getElementById('reward-strip-container');
        const containerWidth = container ? container.offsetWidth : 520;
        for (let i = 0; i < pool.length; i++) {
            const item = pool[i];
            const div = document.createElement('div');
            let classes = 'reward-item';
            const lowerName = item.name ? item.name.toLowerCase() : '';
            if (lowerName.includes('mk2') || lowerName.includes('mk ii')) {
                classes += ' ultrarare';
            } else if (lowerName.startsWith('weapontint_') || lowerName.includes('tint')) {
                classes += ' superrare';
            } else if (lowerName.startsWith('weapon_')) {
                classes += ' rare';
            }
            div.className = classes;
            div.innerHTML = item.name ? `<img src="nui://qb-inventory/html/images/${item.image}" alt="${item.label}" style="max-width:64px;max-height:64px;"><div style="font-size:0.8em;color:#fff;">${item.label}</div>` : '';
            rewardStrip.appendChild(div);
        }
            const legend = document.getElementById('legend');
            legend.innerHTML = '';
            const seen = new Set();
            for (const item of pool) {
                if (item.name && !seen.has(item.name)) {
                    seen.add(item.name);
                    const div = document.createElement('div');
                    let classes = 'legend-item';
                    const lowerName = item.name ? item.name.toLowerCase() : '';
                    if (lowerName.includes('mk2') || lowerName.includes('mk ii')) {
                        classes += ' ultrarare';
                    } else if (lowerName.startsWith('weapontint_') || lowerName.includes('tint')) {
                        classes += ' superrare';
                    } else if (lowerName.startsWith('weapon_')) {
                        classes += ' rare';
                    }
                    div.className = classes;
                    div.innerHTML = `<img src="nui://qb-inventory/html/images/${item.image}" alt="${item.label}"><div>${item.label}</div>`;
                    legend.appendChild(div);
                }
            }
            legend.style.display = 'flex';
        const offset = (containerWidth / 2) - (itemWidth / 2) - (winnerIdx * itemWidth);
        let start = null;
        const duration = 1100; // ms
        const startX = 0;
        const endX = offset;
        const items = rewardStrip.getElementsByClassName('reward-item');
        function animateScroll(ts) {
            if (!start) start = ts;
            const elapsed = ts - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            const currentX = startX + (endX - startX) * ease;
            rewardStrip.style.transform = `translateX(${currentX}px)`;
            if (progress < 1) {
                requestAnimationFrame(animateScroll);
            } else {
                for (let i = 0; i < items.length; i++) {
                    items[i].classList.remove('winner');
                }
                if (items[winnerIdx]) items[winnerIdx].classList.add('winner');
                const item = pool[winnerIdx] || { label: '', image: 'default.png' };
                const imgDiv = document.getElementById('reward-img');
                imgDiv.innerHTML = `<img src="nui://qb-inventory/html/images/${item.image}" alt="${item.label}" style="max-width:128px;max-height:128px;">`;
                const labelDiv = document.getElementById('reward-label');
                labelDiv.textContent = `You won: ${item.label || ''}!`;
                document.getElementById('reward').classList.remove('hidden');
                document.getElementById('close-btn').classList.remove('hidden');
                confettiBurst();
            }
        }
        setTimeout(() => {
            rewardStrip.style.transition = '';
            requestAnimationFrame(animateScroll);
        }, 100);
    }

function confettiBurst() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let confetti = [];
    for (let i = 0; i < 120; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: -20,
            r: Math.random() * 6 + 4,
            d: Math.random() * 80 + 40,
            color: `hsl(${Math.random()*360},100%,60%)`,
            tilt: Math.random() * 20 - 10,
            tiltAngle: 0,
            tiltAngleIncremental: (Math.random() * 0.07) + 0.05
        });
    }
    let angle = 0;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < confetti.length; i++) {
            let c = confetti[i];
            ctx.beginPath();
            ctx.lineWidth = c.r;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x + c.tilt + c.r/3, c.y);
            ctx.lineTo(c.x + c.tilt, c.y + c.d/3);
            ctx.stroke();
        }
        update();
    }
    function update() {
        angle += 0.01;
        for (let i = 0; i < confetti.length; i++) {
            let c = confetti[i];
            c.y += (Math.cos(angle + c.d) + 3 + c.r/2) / 2;
            c.x += Math.sin(angle);
            c.tiltAngle += c.tiltAngleIncremental;
            c.tilt = Math.sin(c.tiltAngle) * 15;
            if (c.y > canvas.height) {
                c.x = Math.random() * canvas.width;
                c.y = -20;
            }
        }
    }
    let frame = 0;
    function loop() {
        draw();
        frame++;
        if (frame < 80) {
            requestAnimationFrame(loop);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    loop();
}
});

    document.getElementById('open-btn').onclick = function() {
        this.classList.add('hidden');
        setTimeout(() => {
            fetch('https://' + (typeof GetParentResourceName === 'function' ? GetParentResourceName() : 'cybercrate') + '/crateReward', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });
        }, 900);
    };

document.getElementById('close-btn').onclick = function() {
    const crateUI = document.getElementById('crate-ui');
    crateUI.classList.add('hidden');
    crateUI.style.display = 'none';
    crateUI.style.background = 'transparent';
    crateUI.style.pointerEvents = 'none';
    document.body.style.background = 'transparent';
    document.body.style.backgroundColor = 'transparent';
    console.log('[CyberCrate] UI hidden (close button)');
    if (typeof GetParentResourceName === 'function') {
        fetch('https://' + GetParentResourceName() + '/close', { method: 'POST' })
            .catch(e => {});
    }
};

