'use strict';

const projectData = JSON.parse(document.getElementById('project-data').textContent);
const dialog = document.getElementById('project-modal');
let previouslyFocused;

document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projectData[Number(button.dataset.project)];
    previouslyFocused = button;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-description').textContent = project.desc;
    const image = document.getElementById('modal-image');
    image.src = project.img;
    image.alt = project.title;
    const link = document.getElementById('modal-link');
    link.href = project.link;
    document.getElementById('modal-link-label').textContent = project.link.endsWith('/HasinduBimsara') ? 'Visit GitHub profile' : 'View source code';
    document.getElementById('modal-tech').replaceChildren(...project.tech.split(', ').map(tech => {
      const tag = document.createElement('span');
      tag.textContent = tech;
      return tag;
    }));
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  });
});
document.querySelector('.modal-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  document.body.style.overflow = '';
  previouslyFocused?.focus();
});

const filters = document.querySelectorAll('.filter');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  let count = 0;
  document.querySelectorAll('.project-row').forEach(project => {
    project.hidden = button.dataset.filter !== 'all' && !project.dataset.category.split(' ').includes(button.dataset.filter);
    if (!project.hidden) count++;
  });
  document.getElementById('project-count').textContent = String(count).padStart(2, '0') + ' PROJECTS';
}));

const navigation = [...document.querySelectorAll('.nav-dock a')];
if ('IntersectionObserver' in window) {
  const sections = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const active = navigation.find(link => link.hash === '#' + entry.target.id);
      if (!active) return;
      navigation.forEach(link => link.removeAttribute('aria-current'));
      active.setAttribute('aria-current', 'location');
    });
  }, {rootMargin: '-12% 0px -55% 0px', threshold: 0});
  navigation.forEach(link => {
    const section = document.querySelector(link.hash);
    if (section) sections.observe(section);
  });
}

const email = 'bimsarapremarathna123@gmail.com';
let toastTimer;
function notify(message) {
  clearTimeout(toastTimer);
  document.getElementById('toast').textContent = message;
  toastTimer = setTimeout(() => { document.getElementById('toast').textContent = ''; }, 5000);
}
document.getElementById('copy-email').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(email);
    notify('Email address copied. Let’s talk!');
  } catch {
    notify('Email me at ' + email);
  }
});
document.getElementById('contact-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const submitButton = form.querySelector('.send-button');
  const originalButtonHTML = submitButton.innerHTML;

  // Disable button while sending
  submitButton.disabled = true;
  submitButton.innerHTML = 'Sending...';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: {
        Accept: 'application/json'
      }
    });

    if (response.ok) {
      notify('Message sent! I will get back to you soon.');
      form.reset();
    } else {
      throw new Error('Failed to send');
    }
  } catch (error) {
    // Fallback to mailto if Formspree fails
    const destination = 'mailto:' + email + '?subject=' + encodeURIComponent(String(data.get('subject')).trim()) + '&body=' + encodeURIComponent('Hi Hasindu,\n\n' + String(data.get('message')).trim() + '\n\nFrom: ' + String(data.get('name')).trim() + '\nEmail: ' + String(data.get('email')).trim());
    window.location.href = destination;
    notify('Opening your email app to send the message...');
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonHTML;
  }
});

// ───── Creative Background: Reactive Glass Bubbles + Stardust + Parallax ─────
(function () {
  const bubbleContainer = document.getElementById('glass-bubbles');
  const stardustContainer = document.createElement('div');
  stardustContainer.className = 'stardust';
  document.querySelector('.bg-motion').appendChild(stardustContainer);

  if (bubbleContainer) {
    const bubbles = [
      { size: 140, x: 8, y: 15, delay: 0, duration: 20 },
      { size: 90, x: 88, y: 22, delay: -4, duration: 16 },
      { size: 70, x: 25, y: 72, delay: -8, duration: 18 },
      { size: 110, x: 72, y: 62, delay: -12, duration: 22 },
      { size: 55, x: 48, y: 36, delay: -14, duration: 14 },
      { size: 100, x: 18, y: 82, delay: -16, duration: 17 },
      { size: 80, x: 92, y: 78, delay: -20, duration: 19 },
      { size: 45, x: 58, y: 12, delay: -24, duration: 15 },
    ];

    bubbles.forEach(b => {
      const el = document.createElement('div');
      el.className = 'glass-bubble reactive';
      el.style.width = b.size + 'px';
      el.style.height = b.size + 'px';
      el.style.left = b.x + '%';
      el.style.top = b.y + '%';
      el.style.animationDelay = b.delay + 's';
      el.style.animationDuration = b.duration + 's';
      el.dataset.baseX = b.x;
      el.dataset.baseY = b.y;
      bubbleContainer.appendChild(el);
    });
  }

  // Stardust particles
  const particleCount = 45;
  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'stardust-particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.width = (Math.random() * 3 + 1) + 'px';
    p.style.height = p.style.width;
    p.style.animationDelay = Math.random() * 10 + 's';
    p.style.animationDuration = (Math.random() * 6 + 4) + 's';
    p.style.opacity = Math.random() * 0.6 + 0.1;
    const hue = Math.random() > 0.5 ? 30 : 120; // orange or lime
    p.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px rgba(${
      hue === 30 ? '250, 105, 59' : '212, 239, 120'
    }, ${Math.random() * 0.8 + 0.2})`;
    stardustContainer.appendChild(p);
  }

  // Mouse-reactive parallax for bubbles
  let mouseX = 0, mouseY = 0;
  const bubblesEl = document.querySelectorAll('.glass-bubble.reactive');
  const bubbleData = Array.from(bubblesEl).map(el => ({
    el,
    baseX: parseFloat(el.dataset.baseX),
    baseY: parseFloat(el.dataset.baseY),
    currentX: parseFloat(el.dataset.baseX),
    currentY: parseFloat(el.dataset.baseY),
    strength: 0.03 + Math.random() * 0.05,
  }));

  function updateReactiveBubbles() {
    bubbleData.forEach(b => {
      const dx = (mouseX - b.baseX / 100 * window.innerWidth) * b.strength;
      const dy = (mouseY - b.baseY / 100 * window.innerHeight) * b.strength;
      b.currentX += dx * 0.08;
      b.currentY += dy * 0.08;
      b.el.style.transform = `translate(${b.currentX}px, ${b.currentY}px)`;
    });
    requestAnimationFrame(updateReactiveBubbles);
  }

  if ('onmousemove' in window) {
    window.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    updateReactiveBubbles();
  }

  // ───── Christmas Snowfall Generator ─────
  const snowContainer = document.getElementById('snow-container');
  if (snowContainer) {
    const snowCount = 60;
    for (let i = 0; i < snowCount; i++) {
      const flake = document.createElement('div');
      flake.className = 'snowflake';
      const size = Math.random() * 5 + 2; // 2px to 7px
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.left = Math.random() * 100 + '%';
      flake.style.setProperty('--resting-top', Math.random() * 100 + 'vh');
      flake.style.opacity = Math.random() * 0.7 + 0.3;
      flake.style.animationDuration = (Math.random() * 8 + 5) + 's'; // 5s to 13s fall speed
      flake.style.animationDelay = -(Math.random() * 13) + 's';
      snowContainer.appendChild(flake);
    }
  }
  // ───── Christmas Decorations Generator ─────
  const baublesContainer = document.getElementById('christmas-baubles');
  const starsContainer = document.getElementById('christmas-stars');
  const sparklesContainer = document.getElementById('christmas-sparkles');

  if (baublesContainer) {
    const baubleTypes = ['bauble-red', 'bauble-green', 'bauble-gold', 'bauble-silver'];
    for (let i = 0; i < 8; i++) {
      const bauble = document.createElement('div');
      bauble.className = `bauble ${baubleTypes[Math.floor(Math.random() * baubleTypes.length)]}`;
      const size = Math.random() * 30 + 20;
      bauble.style.width = size + 'px';
      bauble.style.height = size + 'px';
      bauble.style.left = Math.random() * 80 + 10 + '%';
      bauble.style.top = Math.random() * 80 + 10 + '%';
      bauble.style.animationDelay = Math.random() * 5 + 's';
      baublesContainer.appendChild(bauble);
    }
  }

  if (starsContainer) {
    const starTypes = ['star-red', 'star-green', 'star-gold'];
    for (let i = 0; i < 15; i++) {
      const star = document.createElement('div');
      star.className = `star ${starTypes[Math.floor(Math.random() * starTypes.length)]}`;
      const size = Math.random() * 10 + 5;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.animationDelay = Math.random() * 4 + 's';
      starsContainer.appendChild(star);
    }
  }

  if (sparklesContainer) {
    for (let i = 0; i < 20; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      sparkle.style.left = Math.random() * 100 + '%';
      sparkle.style.top = Math.random() * 100 + '%';
      sparkle.style.animationDelay = Math.random() * 5 + 's';
      sparklesContainer.appendChild(sparkle);
    }
  }
})();
