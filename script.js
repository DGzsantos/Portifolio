// ── Particles ───────────────────────────────────────────────
const ParticlesApp = (() => {
    let canvas, ctx, particles = [];
    const COUNT = 120;

    class Particle {
        constructor() { this.reset(); }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.3;
            this.vx = (Math.random() - 0.5) * 0.35;
            this.vy = (Math.random() - 0.5) * 0.35;
            this.opacity = Math.random() * 0.45 + 0.1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(79, 142, 247, ${this.opacity})`;
            ctx.shadowBlur = this.size * 3;
            ctx.shadowColor = '#4f8ef7';
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    const drawConnections = () => {
        const maxDist = 120;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < maxDist) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(79, 142, 247, ${0.08 * (1 - dist / maxDist)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    };

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawConnections();
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    };

    const init = () => {
        canvas = document.getElementById('particle-canvas');
        ctx = canvas.getContext('2d');
        resize();
        window.addEventListener('resize', resize);
        for (let i = 0; i < COUNT; i++) particles.push(new Particle());
        animate();
    };

    return { init };
})();


// ── Data ─────────────────────────────────────────────────────
const skills = [
    { name: 'HTML5',      icon: 'fa-brands fa-html5' },
    { name: 'CSS3',       icon: 'fa-brands fa-css3-alt' },
    { name: 'JavaScript', icon: 'fa-brands fa-js' },
    { name: 'Node.js',    icon: 'fa-brands fa-node-js' },
    { name: 'Python',     icon: 'fa-brands fa-python' },
    { name: 'Git',        icon: 'fa-brands fa-git-alt' },
    { name: 'GitHub',     icon: 'fa-brands fa-github' },
    { name: 'Docker',     icon: 'fa-brands fa-docker' },
    { name: 'MySQL',      icon: 'fa-solid fa-database' },
];

const projects = [
    {
        title: 'Projeto Alpha',
        desc: 'Aplicação web fullstack com autenticação JWT, REST API e dashboard em tempo real.',
        tags: ['Node.js', 'React', 'MySQL'],
        icon: 'fa-solid fa-bolt',
        github: '#',
        live: '#',
    },
    {
        title: 'CLI Toolkit',
        desc: 'Ferramenta de linha de comando para automação de tarefas de deploy e versionamento.',
        tags: ['Python', 'Docker', 'Bash'],
        icon: 'fa-solid fa-terminal',
        github: '#',
        live: null,
    },
    {
        title: 'API Gateway',
        desc: 'Microserviço de gateway com rate-limiting, cache e documentação Swagger automática.',
        tags: ['Node.js', 'Docker', 'MySQL'],
        icon: 'fa-solid fa-network-wired',
        github: '#',
        live: '#',
    },
];


// ── Render ────────────────────────────────────────────────────
const renderSkills = () => {
    const el = document.getElementById('skills-container');
    if (!el) return;
    el.innerHTML = skills.map(s => `
        <div class="tech-card">
            <i class="${s.icon}"></i>
            <span>${s.name}</span>
        </div>
    `).join('');
};

const renderProjects = () => {
    const el = document.getElementById('projects-container');
    if (!el) return;
    el.innerHTML = projects.map(p => `
        <div class="project-card">
            <div class="project-header">
                <div class="project-icon"><i class="${p.icon}"></i></div>
                <div class="project-links">
                    ${p.github ? `<a href="${p.github}" title="GitHub"><i class="fab fa-github"></i></a>` : ''}
                    ${p.live   ? `<a href="${p.live}"   title="Ver projeto" target="_blank"><i class="fas fa-external-link-alt"></i></a>` : ''}
                </div>
            </div>
            <div class="project-title">${p.title}</div>
            <div class="project-desc">${p.desc}</div>
            <div class="project-tags">
                ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
            </div>
        </div>
    `).join('');
};

// ── Scroll reveal ─────────────────────────────────────────────
const revealOnScroll = () => {
    const targets = document.querySelectorAll('.tech-card, .project-card, .section-title, .section-label');
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.style.animation = 'fadeUp 0.6s ease both';
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });
    targets.forEach(t => io.observe(t));
};

// ── Init ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    ParticlesApp.init();
    renderSkills();
    renderProjects();
    revealOnScroll();
});
