import { portfolioData } from '../data/portfolioData.js';
import ThreeEditorialUniverse from './threeScene.js';
import confetti from 'canvas-confetti';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Editorial Three.js Sculpture
  new ThreeEditorialUniverse('webgl-canvas');

  // 2. Render Components
  renderSelectedWorks();
  renderSkillsIndex();
  renderJournalEntries();
  initDossierModal();
  initResumeModal();
  initLinkedInKit();
  initContactForm();
});

/* ==========================================================================
   Selected Works Rendering
   ========================================================================== */
function renderSelectedWorks() {
  const container = document.getElementById('selectedWorksContainer');
  if (!container) return;

  container.innerHTML = portfolioData.projects.map((p, idx) => {
    const isReverse = idx % 2 !== 0;
    return `
      <div class="work-row ${isReverse ? 'reverse' : ''}" data-project-id="${p.id}">
        <div class="work-visual-column" data-open-dossier="${p.id}">
          <img src="${p.image}" alt="${p.title}" class="work-visual-image">
        </div>
        <div class="work-info-column">
          <div class="work-index-num">[ ${p.number} ]</div>
          <h3 class="work-title">${p.title}</h3>
          <div class="work-subtitle">${p.subtitle}</div>
          <p class="work-desc">${p.description}</p>
          <div class="work-tags">
            ${p.technologies.map(t => `<span class="work-tag">${t}</span>`).join('')}
          </div>
          <div class="work-actions">
            <button class="editorial-btn" data-open-dossier="${p.id}">
              <span>Open Dossier ↗</span>
            </button>
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="editorial-btn editorial-btn-outline">
              <span>View Code</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   Dossier Modal (Case Study & Interactive Telemetry)
   ========================================================================== */
function initDossierModal() {
  const backdrop = document.getElementById('dossierBackdrop');
  const closeBtn = document.getElementById('closeDossierBtn');
  const leftVisual = document.getElementById('dossierLeftVisual');
  const rightContent = document.getElementById('dossierRightContent');

  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-open-dossier]');
    if (target) {
      const projectId = target.getAttribute('data-open-dossier');
      const project = portfolioData.projects.find(p => p.id === projectId);
      if (project) {
        openDossier(project);
      }
    }
  });

  const closeDossier = () => {
    backdrop?.classList.remove('active');
  };

  closeBtn?.addEventListener('click', closeDossier);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeDossier();
  });

  function openDossier(project) {
    if (!backdrop || !leftVisual || !rightContent) return;

    leftVisual.innerHTML = `
      <button class="dossier-close-btn" id="modalInternalClose">✕ Close Dossier</button>
      <img src="${project.image}" alt="${project.title}" class="dossier-image">
    `;

    document.getElementById('modalInternalClose')?.addEventListener('click', closeDossier);

    let telemetryHtml = '';
    if (project.simulationType === 'osint') {
      telemetryHtml = `
        <div class="telemetry-box">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.5rem;">
            <span style="color:var(--color-terracotta);">OpenTrace Recon Engine v2.4</span>
            <button id="runOsintScanBtn" class="editorial-btn" style="padding: 0.3rem 0.8rem; font-size: 0.75rem;">▶ Run Scan</button>
          </div>
          <div class="telemetry-output" id="telemetryConsole">
            <div class="tel-line-info">[Ready] Enter target or click 'Run Scan' to initiate digital footprint reconnaissance.</div>
          </div>
        </div>
      `;
    } else if (project.simulationType === 'ev') {
      telemetryHtml = `
        <div class="telemetry-box">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.5rem;">
            <span style="color:var(--color-terracotta);">Spatial Distance Optimizer (100+ Stations)</span>
            <button id="runEvOptBtn" class="editorial-btn" style="padding: 0.3rem 0.8rem; font-size: 0.75rem;">▶ Calculate Proximity</button>
          </div>
          <div class="telemetry-output" id="evConsole">
            <div class="tel-line-info">[Ready] Click 'Calculate Proximity' to evaluate nearest charging stations.</div>
          </div>
        </div>
      `;
    }

    rightContent.innerHTML = `
      <div class="dossier-number">[ DOSSIER ${project.number} ]</div>
      <h2 class="dossier-title">${project.title}</h2>
      <p style="font-family: var(--font-serif); font-style: italic; color: var(--color-terracotta); margin-bottom: 1rem;">
        ${project.subtitle} • ${project.period}
      </p>
      <p class="dossier-desc">${project.description}</p>
      
      <h4 style="font-size: 0.95rem; font-family: var(--font-mono); text-transform: uppercase; color: var(--color-terracotta); margin-bottom: 0.8rem;">
        Technical Architecture & Highlights
      </h4>
      <ul class="dossier-highlights-list">
        ${project.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>

      <div class="work-tags" style="margin-bottom: 1.5rem;">
        ${project.technologies.map(t => `<span class="work-tag" style="background: rgba(255,255,255,0.08); color: var(--color-paper); border-color: rgba(255,255,255,0.15);">${t}</span>`).join('')}
      </div>

      ${telemetryHtml}

      <div style="margin-top: 2rem; display: flex; gap: 1rem;">
        <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="editorial-btn" style="width: 100%; justify-content: center;">
          Inspect Source on GitHub ↗
        </a>
      </div>
    `;

    document.getElementById('runOsintScanBtn')?.addEventListener('click', runOsintTelemetry);
    document.getElementById('runEvOptBtn')?.addEventListener('click', runEvTelemetry);

    backdrop.classList.add('active');
  }
}

function runOsintTelemetry() {
  const consoleEl = document.getElementById('telemetryConsole');
  if (!consoleEl) return;
  consoleEl.innerHTML = '';

  const logs = [
    { text: '[*] Querying public profile identifiers for target: Operator-del...', type: 'tel-line-info', delay: 200 },
    { text: '[+] GitHub node identified: github.com/Operator-del [200 OK]', type: 'tel-line-success', delay: 600 },
    { text: '[+] LinkedIn node verified: in/het-mehta-81b65a383 [MATCHED]', type: 'tel-line-success', delay: 1100 },
    { text: '[+] LeetCode record found: leetcode.com/u/HetMehtaYt [VERIFIED]', type: 'tel-line-success', delay: 1600 },
    { text: '[*] Groq LPU LLM executing ethical privacy risk matrix...', type: 'tel-line-warn', delay: 2200 },
    { text: '[✓] Footprint audit finalized: Exposure minimal, accounts hardened.', type: 'tel-line-success', delay: 2900 }
  ];

  logs.forEach(log => {
    setTimeout(() => {
      const line = document.createElement('div');
      line.className = log.type;
      line.textContent = log.text;
      consoleEl.appendChild(line);
      consoleEl.scrollTop = consoleEl.scrollHeight;
    }, log.delay);
  });
}

function runEvTelemetry() {
  const consoleEl = document.getElementById('evConsole');
  if (!consoleEl) return;
  consoleEl.innerHTML = '';

  const steps = [
    { text: '[*] Processing user coordinates: 22.3072° N, 73.1812° E (Vadodara)', type: 'tel-line-info', delay: 200 },
    { text: '[*] Applying geospatial distance heuristic across 100+ records...', type: 'tel-line-info', delay: 700 },
    { text: '[+] 1. Tata Power EZ Charge — 1.8 km | ETA: 4 mins | 60 kW Fast', type: 'tel-line-success', delay: 1200 },
    { text: '[+] 2. Jio-bp Pulse Station — 3.1 km | ETA: 7 mins | 120 kW Superfast', type: 'tel-line-success', delay: 1700 },
    { text: '[✓] Search completed in 14ms (40% search latency optimization).', type: 'tel-line-success', delay: 2300 }
  ];

  steps.forEach(step => {
    setTimeout(() => {
      const line = document.createElement('div');
      line.className = step.type;
      line.textContent = step.text;
      consoleEl.appendChild(line);
      consoleEl.scrollTop = consoleEl.scrollHeight;
    }, step.delay);
  });
}

/* ==========================================================================
   Skills Index ("The Dark Section")
   ========================================================================== */
function renderSkillsIndex() {
  const container = document.getElementById('skillsCardsContainer');
  if (!container) return;

  container.innerHTML = portfolioData.skillCategories.map(cat => `
    <div class="skill-dark-card">
      <div class="skill-card-top">
        <div class="skill-icon-box">${cat.icon}</div>
        <h3 class="skill-card-heading">${cat.category}</h3>
      </div>
      <div class="skill-pills-column">
        ${cat.skills.map(s => `
          <div class="skill-pill-row">
            <span style="color: rgba(244, 241, 234, 0.95); font-weight: 500;">${s.name}</span>
            <span class="skill-level-badge">${s.level}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   Journal Entries (Timeline & Accreditations)
   ========================================================================== */
function renderJournalEntries() {
  const container = document.getElementById('journalContainer');
  if (!container) return;

  container.innerHTML = portfolioData.journalEntries.map(entry => `
    <div class="journal-paper-card">
      <div class="journal-card-lines"></div>
      <div class="journal-tape"></div>
      <div class="journal-date">${entry.date}</div>
      <h3 class="journal-role">${entry.role}</h3>
      <div class="journal-company">${entry.company}</div>
      <ul class="journal-details">
        ${entry.details.map(d => `<li>${d}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

/* ==========================================================================
   Resume Modal
   ========================================================================== */
function initResumeModal() {
  const backdrop = document.getElementById('resumeModalBackdrop');
  const openBtns = document.querySelectorAll('[data-open-resume]');
  const closeBtn = document.getElementById('closeResumeModalBtn');

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      backdrop?.classList.add('active');
    });
  });

  const closeResume = () => {
    backdrop?.classList.remove('active');
  };

  closeBtn?.addEventListener('click', closeResume);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeResume();
  });
}

/* ==========================================================================
   LinkedIn Kit
   ========================================================================== */
function initLinkedInKit() {
  const postPre = document.getElementById('editorialPostText');
  const copyBtn = document.getElementById('copyEditorialPostBtn');
  const shareBtn = document.getElementById('shareEditorialLinkedInBtn');

  if (postPre) {
    postPre.textContent = portfolioData.linkedinShareKit.samplePost;
  }

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.linkedinShareKit.samplePost);
      showToast('LinkedIn announcement post copied to clipboard!');
      confetti({
        particleCount: 90,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#C86B5E', '#1A1A1A', '#8FBC8F', '#F4F1EA']
      });
    } catch (err) {
      showToast('Post copied to clipboard!');
    }
  });

  shareBtn?.addEventListener('click', () => {
    const url = window.location.href;
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    window.open(shareUrl, '_blank', 'width=600,height=600');
  });
}

/* ==========================================================================
   Contact Form
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('editorialContactForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName')?.value;
    const email = document.getElementById('contactEmail')?.value;
    const message = document.getElementById('contactMessage')?.value;

    showToast(`Transmission received from ${name}. Thank you!`);
    confetti({
      particleCount: 70,
      spread: 50,
      origin: { y: 0.6 },
      colors: ['#C86B5E', '#8FBC8F', '#FAF8F5']
    });

    form.reset();

    setTimeout(() => {
      const mailto = `mailto:hetmehta0907@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0AFrom:%20${encodeURIComponent(email)}`;
      const a = document.createElement('a');
      a.href = mailto;
      a.click();
    }, 1200);
  });
}

function showToast(msg) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const item = document.createElement('div');
  item.className = 'toast-item';
  item.textContent = msg;
  container.appendChild(item);

  setTimeout(() => {
    item.style.opacity = '0';
    item.style.transition = 'opacity 0.3s ease';
    setTimeout(() => item.remove(), 300);
  }, 3500);
}
