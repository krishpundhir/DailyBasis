/* Script.js — Essay Website Interactions */

document.addEventListener('DOMContentLoaded', () => {

  /* ===== TAB SWITCHING ===== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels  = document.querySelectorAll('.essay-panel');

  function activateTab(id) {
    tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === id));

    panels.forEach(panel => {
      const isTarget = panel.id === id;
      panel.classList.remove('active', 'visible');
      if (isTarget) {
        panel.classList.add('active');
        // Small delay lets display:block render before opacity transition
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            panel.classList.add('visible');
            triggerReveal(panel);
          });
        });
        // Scroll back to tabs
        const tabsEl = document.querySelector('.tabs-wrapper');
        if (tabsEl) {
          tabsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });

    // Store last tab in sessionStorage
    sessionStorage.setItem('activeTab', id);
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  // Restore tab or default to first
  const savedTab = sessionStorage.getItem('activeTab');
  const firstTab = tabBtns[0]?.dataset.tab;
  activateTab(savedTab && document.getElementById(savedTab) ? savedTab : firstTab);


  /* ===== SCROLL REVEAL ===== */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  function triggerReveal(container) {
    container.querySelectorAll('.reveal').forEach((el, i) => {
      el.classList.remove('visible');
      el.style.transitionDelay = `${i * 0.06}s`;
      revealObserver.observe(el);
    });
  }


  /* ===== READING PROGRESS BAR ===== */
  const progressBar = document.getElementById('progressBar');

  function updateProgress() {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const pct          = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }


  /* ===== BACK-TO-TOP ===== */
  const backTop = document.getElementById('backTop');

  function handleScroll() {
    updateProgress();
    if (backTop) {
      backTop.classList.toggle('show', window.scrollY > 400);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* ===== FLOATING PARTICLES ===== */
  const particleContainer = document.querySelector('.particles');
  if (particleContainer) {
    const colors = [
      'rgba(212,137,10,0.5)',
      'rgba(10,124,124,0.45)',
      'rgba(212,137,10,0.3)',
      'rgba(245,241,235,0.2)',
      'rgba(10,124,124,0.3)',
    ];

    for (let i = 0; i < 18; i++) {
      const dot = document.createElement('div');
      dot.className = 'particle';
      const size    = Math.random() * 3 + 1.5;
      const left    = Math.random() * 100;
      const delay   = Math.random() * 8;
      const dur     = Math.random() * 10 + 8;
      dot.style.cssText = `
        width:${size}px; height:${size}px;
        left:${left}%;
        bottom: -10px;
        background:${colors[i % colors.length]};
        animation-duration:${dur}s;
        animation-delay:${delay}s;
        border-radius: 50%;
      `;
      particleContainer.appendChild(dot);
    }
  }


  /* ===== HIGHLIGHT TOOLTIP ===== */
  // Show a subtle floating label when hovering over highlights
  const tooltip = document.createElement('div');
  tooltip.id = 'hlTooltip';
  tooltip.style.cssText = `
    position: fixed;
    padding: 4px 10px;
    background: #1c1a17;
    color: #f5f1eb;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.68rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border-radius: 4px;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s;
    z-index: 999;
    white-space: nowrap;
  `;
  document.body.appendChild(tooltip);

  document.querySelectorAll('.hl-y').forEach(el => {
    el.addEventListener('mouseenter', (e) => showTooltip(e, '📌 Key Evidence'));
    el.addEventListener('mouseleave', hideTooltip);
    el.addEventListener('mousemove', moveTooltip);
  });

  document.querySelectorAll('.hl-c').forEach(el => {
    el.addEventListener('mouseenter', (e) => showTooltip(e, '💡 Core Argument'));
    el.addEventListener('mouseleave', hideTooltip);
    el.addEventListener('mousemove', moveTooltip);
  });

  function showTooltip(e, text) {
    tooltip.textContent = text;
    tooltip.style.opacity = '1';
    moveTooltip(e);
  }

  function hideTooltip() {
    tooltip.style.opacity = '0';
  }

  function moveTooltip(e) {
    tooltip.style.left = (e.clientX + 14) + 'px';
    tooltip.style.top  = (e.clientY - 28) + 'px';
  }

});
