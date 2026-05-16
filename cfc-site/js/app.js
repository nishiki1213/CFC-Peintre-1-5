// ============================================
// Logique du site de révision CFC
// ============================================

// ===== NAVIGATION TABS =====
function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.tab-content');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('tab-' + target).classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

// ===== RENDER CLASSIFICATION =====
function renderClassification() {
  const c = DATA.classification;
  const container = document.getElementById('tab-classification');
  
  let html = `
    <h2 class="section-title">${c.title}</h2>
    <div class="section-intro">${c.intro}</div>
    <div class="category-grid">
  `;
  
  c.categories.forEach(cat => {
    html += `<div class="category-card">
      <div class="cat-title">${cat.type}</div>`;
    cat.subcategories.forEach(sub => {
      html += `<div class="sub-title">${sub.name}</div><ul>`;
      sub.items.forEach(item => { html += `<li>${item}</li>`; });
      html += `</ul>`;
    });
    html += `</div>`;
  });
  
  html += `</div>
    <div class="card" style="margin-top:1.5rem;">
      <h3>Points clés à retenir</h3>
      <ul>${c.keyPoints.map(p => `<li>${p}</li>`).join('')}</ul>
    </div>
    <div class="card">
      <h3>Apprêt pour support poreux</h3>
      <ul>${c.appret.poreux.map(p => `<li>${p}</li>`).join('')}</ul>
      <h3 style="margin-top:1rem;">Apprêt pour support non poreux</h3>
      <ul>${c.appret.nonPoreux.map(p => `<li>${p}</li>`).join('')}</ul>
    </div>
  `;
  
  container.innerHTML = html;
}

// ===== RENDER EXAMEN =====
function renderExamen() {
  const e = DATA.examen;
  const container = document.getElementById('tab-examen');
  
  let html = `
    <h2 class="section-title">${e.title}</h2>
    <div class="section-intro">${e.intro}</div>
    <div class="card">
      <h3>⚠️ Responsabilité du peintre</h3>
      <ul>${e.responsabilite.map(r => `<li>${r}</li>`).join('')}</ul>
    </div>
    <h3 style="color:var(--blue-dark); margin:1.5rem 0 1rem; font-size:1.2rem;">5 méthodes d'examen</h3>
  `;
  
  e.methodes.forEach((m, i) => {
    html += `<div class="card">
      <h3>${i+1}. ${m.nom}</h3>`;
    if (m.techniques) {
      html += `<h4>Techniques</h4><ul>${m.techniques.map(t => `<li>${t}</li>`).join('')}</ul>`;
    }
    html += `<h4>Défauts détectables</h4><ul>${m.defauts.map(d => `<li>${d}</li>`).join('')}</ul>`;
    html += `<h4>Conditions pour la pose</h4><ul>${m.conditions.map(c => `<li>${c}</li>`).join('')}</ul>`;
    html += `</div>`;
  });
  
  container.innerHTML = html;
}

// ===== RENDER DEFAUTS =====
let currentFilter = 'all';

function renderDefauts() {
  const container = document.getElementById('tab-defauts');
  
  const allDefauts = [
    ...DATA.defautsBois.items.map(d => ({...d, type: 'bois', typeLabel: 'Bois'})),
    ...DATA.defautsMetaux.items.map(d => ({...d, type: 'metal', typeLabel: 'Métaux'})),
    ...DATA.defautsMineraux.items.map(d => ({...d, type: 'mineral', typeLabel: 'Minéraux'})),
    ...DATA.defautsPeintures.items.map(d => ({...d, type: 'peinture', typeLabel: 'Peintures'}))
  ];
  
  const filtered = currentFilter === 'all' ? allDefauts : allDefauts.filter(d => d.type === currentFilter);
  
  let html = `
    <h2 class="section-title">Défauts → Solutions</h2>
    <div class="section-intro">Clique sur une carte pour voir la solution. Filtre par catégorie ci-dessous.</div>
    <div class="defauts-filter">
      <button class="filter-btn ${currentFilter==='all'?'active':''}" data-f="all">Tous (${allDefauts.length})</button>
      <button class="filter-btn ${currentFilter==='bois'?'active':''}" data-f="bois">Bois</button>
      <button class="filter-btn ${currentFilter==='metal'?'active':''}" data-f="metal">Métaux</button>
      <button class="filter-btn ${currentFilter==='mineral'?'active':''}" data-f="mineral">Minéraux</button>
      <button class="filter-btn ${currentFilter==='peinture'?'active':''}" data-f="peinture">Peintures</button>
    </div>
    <div class="defauts-grid">
  `;
  
  filtered.forEach(d => {
    const img = ILLUSTRATIONS[d.image] || `<svg viewBox="0 0 200 120"><rect width="200" height="120" fill="#E5E7EB"/></svg>`;
    html += `<div class="defaut-card" data-id="${d.id}">
      <div class="defaut-image">${img}</div>
      <div class="defaut-body">
        <span class="defaut-tag ${d.type}">${d.typeLabel}</span>
        <div class="defaut-cause">${d.cause}</div>
        <div class="defaut-solution">${d.solution}</div>
      </div>
    </div>`;
  });
  
  html += `</div>`;
  if (filtered.length === 0) {
    html += `<div class="no-defauts">Aucun défaut dans cette catégorie</div>`;
  }
  
  container.innerHTML = html;
  
  // Listeners
  container.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.f;
      renderDefauts();
    });
  });
  
  container.querySelectorAll('.defaut-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('expanded'));
  });
}

// ===== QCM =====
let qcmState = {
  questions: [],
  current: 0,
  score: 0,
  answered: false
};

function startQCM() {
  // Shuffle questions
  qcmState.questions = [...DATA.qcm].sort(() => Math.random() - 0.5);
  qcmState.current = 0;
  qcmState.score = 0;
  qcmState.answered = false;
  renderQCM();
}

function renderQCM() {
  const container = document.getElementById('tab-qcm');
  const q = qcmState.questions[qcmState.current];
  const total = qcmState.questions.length;
  
  if (qcmState.current >= total) {
    renderQCMResult();
    return;
  }
  
  const progress = (qcmState.current / total) * 100;
  
  let html = `
    <h2 class="section-title">Quiz QCM</h2>
    <div class="qcm-container">
      <div class="qcm-counter">Question ${qcmState.current + 1} / ${total} · Score : ${qcmState.score}</div>
      <div class="qcm-progress"><div class="qcm-progress-bar" style="width:${progress}%"></div></div>
      <div class="qcm-question">
        <h3>${q.q}</h3>
        <div class="qcm-options">
  `;
  
  q.options.forEach((opt, i) => {
    html += `<button class="qcm-option" data-i="${i}">${opt}</button>`;
  });
  
  html += `</div>
        <div class="qcm-actions" id="qcm-actions" style="display:none;">
          <button class="btn btn-primary" id="next-question">Question suivante →</button>
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  container.querySelectorAll('.qcm-option').forEach(btn => {
    btn.addEventListener('click', () => answerQuestion(parseInt(btn.dataset.i)));
  });
}

function answerQuestion(selected) {
  if (qcmState.answered) return;
  qcmState.answered = true;
  
  const q = qcmState.questions[qcmState.current];
  const options = document.querySelectorAll('.qcm-option');
  
  options.forEach((opt, i) => {
    opt.disabled = true;
    if (i === q.answer) opt.classList.add('correct');
    if (i === selected && i !== q.answer) opt.classList.add('wrong');
  });
  
  if (selected === q.answer) qcmState.score++;
  
  document.getElementById('qcm-actions').style.display = 'flex';
  document.getElementById('next-question').addEventListener('click', () => {
    qcmState.current++;
    qcmState.answered = false;
    renderQCM();
  });
}

function renderQCMResult() {
  const container = document.getElementById('tab-qcm');
  const total = qcmState.questions.length;
  const pct = Math.round((qcmState.score / total) * 100);
  
  let feedback, feedbackClass;
  if (pct >= 80) { feedback = "Excellent ! Tu es prêt pour l'examen 💪"; feedbackClass = 'good'; }
  else if (pct >= 60) { feedback = "Pas mal, mais quelques points à revoir."; feedbackClass = 'average'; }
  else { feedback = "Il faut encore réviser sérieusement. Refais le quiz !"; feedbackClass = 'poor'; }
  
  container.innerHTML = `
    <div class="qcm-container">
      <div class="qcm-question qcm-result">
        <h3>Quiz terminé !</h3>
        <div class="qcm-score">${qcmState.score} / ${total}</div>
        <div style="font-size:1.5rem; color:var(--blue-dark); font-weight:700;">${pct}%</div>
        <div class="qcm-feedback ${feedbackClass}">${feedback}</div>
        <div class="qcm-actions" style="justify-content:center;">
          <button class="btn btn-primary" id="restart-qcm">Recommencer</button>
          <button class="btn btn-secondary" id="back-defauts">Revoir les défauts</button>
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('restart-qcm').addEventListener('click', startQCM);
  document.getElementById('back-defauts').addEventListener('click', () => {
    document.querySelector('[data-tab="defauts"]').click();
  });
}

// ===== FLASHCARDS =====
let fcState = {
  cards: [],
  current: 0,
  flipped: false
};

function startFlashcards() {
  fcState.cards = [...DATA.flashcards].sort(() => Math.random() - 0.5);
  fcState.current = 0;
  fcState.flipped = false;
  renderFlashcard();
}

function renderFlashcard() {
  const container = document.getElementById('tab-flashcards');
  const card = fcState.cards[fcState.current];
  const total = fcState.cards.length;
  
  container.innerHTML = `
    <h2 class="section-title">Flashcards</h2>
    <div class="flashcard-container">
      <div class="flashcard-counter">Carte ${fcState.current + 1} / ${total}</div>
      <div class="flashcard ${fcState.flipped ? 'flipped' : ''}" id="flashcard">
        <span class="flashcard-label">${fcState.flipped ? 'Réponse' : 'Question'}</span>
        <div class="flashcard-content ${fcState.flipped ? 'verso' : ''}">
          ${fcState.flipped ? card.verso : card.recto}
        </div>
        <span class="flashcard-hint">Appuie pour retourner</span>
      </div>
      <div class="flashcard-controls">
        <button class="fc-btn" id="fc-prev" ${fcState.current === 0 ? 'disabled' : ''}>← Précédent</button>
        <button class="fc-btn" id="fc-shuffle">🔀 Mélanger</button>
        <button class="fc-btn" id="fc-next" ${fcState.current === total - 1 ? 'disabled' : ''}>Suivant →</button>
      </div>
    </div>
  `;
  
  document.getElementById('flashcard').addEventListener('click', () => {
    fcState.flipped = !fcState.flipped;
    renderFlashcard();
  });
  
  document.getElementById('fc-prev').addEventListener('click', () => {
    if (fcState.current > 0) { fcState.current--; fcState.flipped = false; renderFlashcard(); }
  });
  document.getElementById('fc-next').addEventListener('click', () => {
    if (fcState.current < fcState.cards.length - 1) { fcState.current++; fcState.flipped = false; renderFlashcard(); }
  });
  document.getElementById('fc-shuffle').addEventListener('click', startFlashcards);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  renderClassification();
  renderExamen();
  renderDefauts();
  startQCM();
  startFlashcards();
});
