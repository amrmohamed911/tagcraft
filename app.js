// ════════════════════════════════
//  State — localStorage helpers
// ════════════════════════════════

function getProgress() {
  const defaults = { done: [], unlockedLevels: [1], scores: [], user: null };
  try {
    const saved = JSON.parse(localStorage.getItem('tc_progress') || 'null');
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return { ...defaults };
    const lessonIds = new Set(LESSONS.map(lesson => lesson.id));
    const done = Array.isArray(saved.done) ? [...new Set(saved.done.filter(id => lessonIds.has(id)))] : [];
    const unlockedLevels = Array.isArray(saved.unlockedLevels)
      ? [...new Set(saved.unlockedLevels.filter(level => Number.isInteger(level) && level >= 1 && level <= 4))]
      : [1];
    if (!unlockedLevels.includes(1)) unlockedLevels.unshift(1);
    const scores = Array.isArray(saved.scores) ? saved.scores.filter(entry =>
      entry && Number.isInteger(entry.level) && entry.level >= 1 && entry.level <= 4 &&
      Number.isFinite(entry.score) && entry.score >= 0 && entry.score <= 100 && typeof entry.passed === 'boolean'
    ) : [];
    return { ...defaults, ...saved, done, unlockedLevels, scores };
  } catch {
    return { ...defaults };
  }
}

function saveProgress(data) {
  localStorage.setItem('tc_progress', JSON.stringify(data));
}

// ════════════════════════════════
//  Current logged-in user (tc_user key, set by login.html)
// ════════════════════════════════

function getCurrentUser() {
  return localStorage.getItem('tc_user') || null;
}

// ════════════════════════════════
//  Page Navigation
// ════════════════════════════════

function showPage(id) {
  if (id !== 'quiz') {
    stopQuizTimer();
    clearTimeout(quizAdvanceTimeout);
    if (quizQs.length) quizSubmitted = true;
  }
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  const page = document.getElementById('page-' + id);
  if (page) page.classList.add('active');

  document.getElementById('btn-progress').style.display = (id === 'home') ? 'none' : 'flex';

  updateNavUser();
  window.scrollTo(0, 0);
}

// ════════════════════════════════
//  Dark Mode
// ════════════════════════════════

function initDarkMode() {
  const isDark = localStorage.getItem('tc_dark') === '1';
  applyDarkMode(isDark);
}

function applyDarkMode(isDark) {
  document.documentElement.setAttribute('data-dark', isDark ? '1' : '0');
  document.getElementById('btn-dark').textContent = isDark ? '☀️' : '🌙';
}

document.getElementById('btn-dark').addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-dark') === '1';
  applyDarkMode(!isDark);
  localStorage.setItem('tc_dark', !isDark ? '1' : '0');
});

// ════════════════════════════════
//  Auth — redirect to login.html
// ════════════════════════════════

document.getElementById('btn-auth').addEventListener('click', () => {
  const user = getCurrentUser();
  if (user) {
    // Logged in → logout
    if (confirm('Log out of TagCraft?')) {
      localStorage.removeItem('tc_user');
      updateNavUser();
    }
  } else {
    // Not logged in → go to login page
    window.location.href = 'login.html';
  }
});

function updateNavUser() {
  const user    = getCurrentUser();
  const navUser = document.getElementById('nav-user');
  const authBtn = document.getElementById('btn-auth');

  if (user) {
    navUser.textContent = '👤 ' + user;
    navUser.style.display = 'flex';
    authBtn.textContent = 'Logout';
    authBtn.title = 'Click to log out';
  } else {
    navUser.style.display = 'none';
    authBtn.textContent = 'Login / Sign Up';
    authBtn.title = '';
  }
}

// ════════════════════════════════
//  Sidebar
// ════════════════════════════════

function buildSidebar() {
  const progress = getProgress();
  const done     = progress.done || [];
  const unlocked = progress.unlockedLevels || [1];

  const pct = Math.round(done.length / LESSONS.length * 100);
  document.getElementById('sb-prog-fill').style.width = pct + '%';
  document.getElementById('sb-prog-label').textContent = done.length + '/' + LESSONS.length + ' Lessons';

  const levels = [
    { n: 1, name: 'Level 1 — Foundations' },
    { n: 2, name: 'Level 2 — Links & Media' },
    { n: 3, name: 'Level 3 — Images & Tables' },
    { n: 4, name: 'Level 4 — Forms' }
  ];

  const container = document.getElementById('sidebar-levels');
  container.innerHTML = '';

  levels.forEach(lv => {
    const isLocked  = !unlocked.includes(lv.n);
    const lvLessons = LESSONS.filter(l => l.level === lv.n);
    const lvDone    = lvLessons.filter(l => done.includes(l.id)).length;
    const allDone   = lvDone === lvLessons.length;

    const group = document.createElement('div');
    group.className = 'level-group';

    let lessonsHTML = '';
    if (isLocked) {
      lessonsHTML = `<p class="locked-msg">Complete previous level quiz to unlock.</p>`;
    } else {
      lessonsHTML = lvLessons.map(l => `
        <div class="lesson-link" data-lesson="${l.id}" onclick="loadLesson(${l.id})">
          ${l.title}
          ${done.includes(l.id) ? '<span class="check">✓</span>' : ''}
        </div>
      `).join('');
      lessonsHTML += `
        <button class="quiz-btn" onclick="startQuiz(${lv.n})"
          ${!allDone ? 'disabled title="Complete all lessons first"' : ''}>
          📝 Level ${lv.n} Quiz
        </button>
      `;
    }

    group.innerHTML = `
      <div class="level-header open" data-lv="${lv.n}">
        <span>${lv.name}</span>
        <div class="level-header-right">
          <span class="lv-badge ${isLocked ? 'locked' : ''}">
            ${isLocked ? '🔒' : lvDone + '/' + lvLessons.length}
          </span>
          <span class="chevron">▾</span>
        </div>
      </div>
      <div class="level-lessons open">
        ${lessonsHTML}
      </div>
    `;

    const header = group.querySelector('.level-header');
    header.addEventListener('click', () => {
      if (isLocked) return;
      header.classList.toggle('open');
      group.querySelector('.level-lessons').classList.toggle('open');
    });

    container.appendChild(group);
  });
}

// ════════════════════════════════
//  Lesson Loader
// ════════════════════════════════

let currentLessonId = null;

function loadLesson(id) {
  const lesson = LESSONS.find(l => l.id === id);
  if (!lesson) return;

  const progress = getProgress();
  if (!progress.unlockedLevels.includes(lesson.level)) return;

  currentLessonId = id;

  if (!progress.done.includes(id)) {
    progress.done.push(id);
    saveProgress(progress);
  }

  document.getElementById('lesson-title').textContent = lesson.title;
  document.getElementById('lesson-level-badge').textContent = 'Level ' + lesson.level;
  document.getElementById('lesson-body').innerHTML =
    lesson.body +
    `<div class="code-block"><code>${escapeHTML(lesson.code)}</code></div>`;

  document.getElementById('playground-input').value = lesson.code;
  updatePreview();

  const index   = LESSONS.findIndex(l => l.id === id);
  const prevBtn = document.getElementById('btn-prev-lesson');
  const nextBtn = document.getElementById('btn-next-lesson');

  if (index > 0) {
    prevBtn.style.display = 'inline-flex';
    prevBtn.onclick = () => loadLesson(LESSONS[index - 1].id);
  } else {
    prevBtn.style.display = 'none';
  }

  const nextLesson = LESSONS[index + 1];
  if (nextLesson && nextLesson.level === lesson.level) {
    nextBtn.style.display = 'inline-flex';
    nextBtn.onclick = () => loadLesson(nextLesson.id);
  } else {
    nextBtn.style.display = 'none';
  }

  document.querySelectorAll('.lesson-link').forEach(link => {
    link.classList.toggle('active', parseInt(link.dataset.lesson) === id);
  });

  buildSidebar();
}

function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// ════════════════════════════════
//  Live Playground
// ════════════════════════════════

function updatePreview() {
  const code  = document.getElementById('playground-input').value;
  const frame = document.getElementById('playground-preview');
  try { frame.srcdoc = code; } catch (e) {}
}

document.getElementById('playground-input').addEventListener('input', updatePreview);

// ════════════════════════════════
//  Quiz Engine
// ════════════════════════════════

let quizLevel   = 0;
let quizQs      = [];
let quizIndex   = 0;
let quizAnswers = [];
let quizTimer   = null;
let quizSeconds = 420; // 7 minutes
let quizAdvanceTimeout = null;

function startQuiz(level) {
  const progress = getProgress();
  const levelLessons = LESSONS.filter(lesson => lesson.level === level);
  if (!Number.isInteger(level) || !QUIZ_DATA[level] || !levelLessons.length ||
      !progress.unlockedLevels.includes(level) ||
      !levelLessons.every(lesson => progress.done.includes(lesson.id))) return;

  quizSubmitted = false;
  quizLevel   = level;
  quizQs      = [...QUIZ_DATA[level]];
  quizIndex   = 0;
  quizAnswers = [];
  quizSeconds = 420;

  showPage('quiz');
  document.getElementById('quiz-level-title').textContent = 'Level ' + level + ' Quiz';

  renderQuestion();
  startTimer();
}

function renderQuestion() {
  const q = quizQs[quizIndex];

  document.getElementById('q-num').textContent =
    'Question ' + (quizIndex + 1) + ' of ' + quizQs.length;

  document.getElementById('qprog-fill').style.width =
    (quizIndex / quizQs.length * 100) + '%';

  document.getElementById('question-text').textContent = q.q;

  const fb = document.getElementById('feedback-msg');
  fb.textContent = '';
  fb.className = 'feedback-msg';

  const optionsEl = document.getElementById('options');
  optionsEl.innerHTML = '';

  q.o.forEach((option, i) => {
    const btn = document.createElement('button');
    btn.className   = 'option';
    btn.textContent = option;
    btn.addEventListener('click', () => answerQuestion(i, btn));
    optionsEl.appendChild(btn);
  });
}

function answerQuestion(chosen, btn) {
  if (quizSubmitted || !quizQs[quizIndex]) return;
  const q       = quizQs[quizIndex];
  const allBtns = document.querySelectorAll('.option');
  const fb      = document.getElementById('feedback-msg');

  allBtns.forEach(b => b.disabled = true);

  if (chosen === q.a) {
    btn.classList.add('correct');
    fb.textContent = '✅ Correct!';
    fb.className = 'feedback-msg show ok';
    quizAnswers.push(true);
  } else {
    btn.classList.add('wrong');
    allBtns[q.a].classList.add('correct');
    fb.textContent = '❌ Wrong — correct answer: ' + q.o[q.a];
    fb.className = 'feedback-msg show bad';
    quizAnswers.push(false);
  }

  quizAdvanceTimeout = setTimeout(() => {
    quizAdvanceTimeout = null;
    if (quizSubmitted) return;
    if (quizIndex < quizQs.length - 1) {
      quizIndex++;
      renderQuestion();
    } else {
      submitQuiz();
    }
  }, 1200);
}

// ── Timer ──

function startTimer() {
  stopQuizTimer();
  updateTimerDisplay();

  quizTimer = setInterval(() => {
    quizSeconds--;
    updateTimerDisplay();

    if (quizSeconds <= 0) {
      clearInterval(quizTimer);
      submitQuiz();
    }
  }, 1000);
}

function stopQuizTimer() {
  if (quizTimer !== null) {
    clearInterval(quizTimer);
    quizTimer = null;
  }
}

function updateTimerDisplay() {
  const minutes = Math.floor(quizSeconds / 60);
  const seconds = quizSeconds % 60;
  const el = document.getElementById('quiz-timer');

  el.textContent = minutes + ':' + (seconds < 10 ? '0' : '') + seconds;

  if (quizSeconds <= 60)       el.className = 'quiz-timer danger';
  else if (quizSeconds <= 210) el.className = 'quiz-timer warn';
  else                          el.className = 'quiz-timer';
}

// ── Submit & Score ──

let quizSubmitted = false;

function submitQuiz() {
  if (quizSubmitted || !quizQs.length) return;
  quizSubmitted = true;
  stopQuizTimer();

  const correct = quizAnswers.filter(Boolean).length;
  const total   = quizQs.length;
  const score   = Math.round(correct / total * 100);
  const passed  = score >= 80;

  const progress  = getProgress();
  progress.scores = progress.scores || [];
  progress.scores.push({
    level:  quizLevel,
    score,
    passed,
    date: new Date().toLocaleDateString()
  });

  if (passed && quizLevel < 4 && !progress.unlockedLevels.includes(quizLevel + 1)) {
    progress.unlockedLevels.push(quizLevel + 1);
  }

  saveProgress(progress);
  showResults(score, passed, correct, total);
}

// ════════════════════════════════
//  Results Page
// ════════════════════════════════

function showResults(score, passed, correct, total) {
  showPage('results');

  document.getElementById('score-val').textContent = score + '%';
  document.getElementById('score-circle').style.setProperty('--pct', score + '%');

  document.getElementById('results-title').textContent    = passed ? '🎉 You Passed!' : '😕 Not Quite';
  document.getElementById('results-score-text').textContent = correct + ' / ' + total + ' correct';
  document.getElementById('results-msg').textContent = passed
    ? (quizLevel < 4 ? 'Great job! Level ' + (quizLevel + 1) + ' is now unlocked. Keep going!' : 'Excellent work! You completed every level.')
    : 'You need 80% to pass. Review the lessons and try again!';

  const actions = document.getElementById('results-actions');
  actions.innerHTML = '';

  if (passed && quizLevel < 4) {
    const continueBtn = document.createElement('button');
    continueBtn.className   = 'btn-result btn-result-main';
    continueBtn.textContent = 'Continue →';
    continueBtn.onclick = () => {
      showPage('lessons');
      buildSidebar();
      const firstLesson = LESSONS.find(l => l.level === quizLevel + 1);
      if (firstLesson) loadLesson(firstLesson.id);
    };
    actions.appendChild(continueBtn);
  }

  const retryBtn = document.createElement('button');
  retryBtn.className   = 'btn-result ' + (passed ? 'btn-result-sec' : 'btn-result-main');
  retryBtn.textContent = 'Retry Quiz';
  retryBtn.onclick     = () => startQuiz(quizLevel);
  actions.appendChild(retryBtn);

  const homeBtn = document.createElement('button');
  homeBtn.className   = 'btn-result btn-result-sec';
  homeBtn.textContent = 'Go Home';
  homeBtn.onclick     = () => showPage('home');
  actions.appendChild(homeBtn);
}

// ════════════════════════════════
//  Progress Dashboard
// ════════════════════════════════

function showProgressPage() {
  const progress = getProgress();
  const done     = progress.done     || [];
  const unlocked = progress.unlockedLevels || [1];
  const scores   = progress.scores   || [];

  document.getElementById('stat-lessons').textContent = done.length;
  document.getElementById('stat-quizzes').textContent = scores.length;
  document.getElementById('stat-levels').textContent  = unlocked.length;

  const barsEl = document.getElementById('level-bars');
  barsEl.innerHTML = '';

  [1, 2, 3, 4].forEach(lv => {
    const lvLessons = LESSONS.filter(l => l.level === lv);
    const lvDone    = lvLessons.filter(l => done.includes(l.id)).length;
    const pct       = Math.round(lvDone / lvLessons.length * 100);
    const locked    = !unlocked.includes(lv);

    barsEl.innerHTML += `
      <div class="lbar-row">
        <span class="lbar-label">Level ${lv} ${locked ? '🔒' : ''}</span>
        <div class="lbar-track">
          <div class="lbar-fill" style="width:${locked ? 0 : pct}%"></div>
        </div>
        <span class="lbar-pct">${locked ? '—' : pct + '%'}</span>
      </div>
    `;
  });

  const historyEl = document.getElementById('quiz-history');
  const recent    = scores.slice(-8).reverse();

  if (!recent.length) {
    historyEl.innerHTML = '<tr><td colspan="4" class="empty-row">No quizzes taken yet.</td></tr>';
    return;
  }

  historyEl.innerHTML = recent.map(s => `
    <tr>
      <td>Level ${s.level}</td>
      <td><span class="score-pill ${s.passed ? 'score-pass' : 'score-fail'}">${s.score}%</span></td>
      <td>${s.passed ? '✅ Pass' : '❌ Fail'}</td>
      <td>${s.date}</td>
    </tr>
  `).join('');
}

// ════════════════════════════════
//  Nav Button Listeners
// ════════════════════════════════

document.getElementById('logo-btn').addEventListener('click', () => showPage('home'));

document.getElementById('btn-progress').addEventListener('click', () => {
  showProgressPage();
  showPage('progress');
});

document.getElementById('btn-start').addEventListener('click', () => showPage('intro'));

document.getElementById('btn-begin').addEventListener('click', () => {
  showPage('lessons');
  buildSidebar();
  loadLesson(1);
});

// ════════════════════════════════
//  Init
// ════════════════════════════════

initDarkMode();
updateNavUser();
showPage('home');
