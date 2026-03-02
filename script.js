// ═══════════════════════════════════════════════
//  DATA
// ═══════════════════════════════════════════════

const studentData = {
  name:       "Amira Bensalem",
  matricule:  "2212345678901",
  year:       "L2 Informatique",
  group:      "Groupe 3 – Section B",
  university: "Université d'Alger 1",

  semesters: {
    1: [
      { name: "Analyse Mathématique",  coef: 4, credits: 6, cc: 13.0, exam: 12.5 },
      { name: "Algèbre Linéaire",      coef: 4, credits: 6, cc: 11.5, exam: 10.0 },
      { name: "Algorithmique 1",       coef: 4, credits: 8, cc: 15.0, exam: 14.0 },
      { name: "Architecture des Ord.", coef: 3, credits: 6, cc: 10.0, exam:  9.5 },
      { name: "Logique Math.",         coef: 2, credits: 4, cc: 12.0, exam: 11.0 },
      { name: "Anglais Technique",     coef: 1, credits: 2, cc: 14.0, exam: 13.5 },
      { name: "Expression Écrite",     coef: 1, credits: 2, cc:  7.0, exam:  8.0 },
    ],
    2: [
      { name: "Analyse Numérique",       coef: 3, credits: 6, cc: 0,    exam: 0    },
      { name: "Algorithmique Avancée",   coef: 4, credits: 8, cc: 0,    exam: 0    },
      { name: "Systèmes d'exploitation", coef: 3, credits: 6, cc: 0,    exam: 0    },
      { name: "Probabilités & Stat.",    coef: 2, credits: 4, cc: 0,    exam: 0    },
      { name: "Réseaux Informatiques",   coef: 3, credits: 6, cc: 0,    exam: 0    },
      { name: "Génie Logiciel",          coef: 3, credits: 5, cc: null, exam: null },
      { name: "Droit & Éthique",         coef: 1, credits: 2, cc: 0,    exam: 0    },
    ]
  }
};

// Nav items split into two groups
const navPrincipal = [
  { icon: '🏠', label: 'Tableau de bord', page: 'dashboard' },
  { icon: '📊', label: 'Relevé de notes',  page: 'grades'    },
  { icon: '📅', label: 'Emploi du temps',  page: 'timetable' },
  { icon: '🗓', label: 'Calendrier académique', page: 'calendrier' },
  { icon: '👤', label: 'Profil',           page: 'profil'    },
];
const navPersonnel = [
  { icon: '📁', label: 'Mon dossier', page: 'dossier' },
];

// Dashboard stat cards
const statsData = [
  { icon: '📈', value: '12.85', color: 'var(--primary)', label: 'Moyenne Générale',  sub: '+0.4 vs semestre 1' },
  { icon: '✅', value: '7/9',   color: 'var(--success)', label: 'Modules validés',   sub: '77% de réussite'    },
  { icon: '🎯', value: '34',    color: 'var(--warning)', label: 'Crédits obtenus',   sub: 'sur 60 ce semestre' },
  { icon: '💰', value: 'Payée', color: 'var(--success)', label: 'Bourse étudiante',  sub: '4 500 DA / mois'    },
];

// Dashboard recent grades
const recentGrades = [
  { name: 'Analyse Numérique',       sub: 'Coef. 3 – 6 crédits', note: '13.20', cls: 'pass'    },
  { name: 'Algorithmique Avancée',   sub: 'Coef. 4 – 8 crédits', note: '14.80', cls: 'pass'    },
  { name: "Systèmes d'exploitation", sub: 'Coef. 3 – 6 crédits', note: '8.50',  cls: 'fail'    },
  { name: 'Probabilités & Stat.',    sub: 'Coef. 2 – 4 crédits', note: '11.40', cls: 'pass'    },
  { name: 'Génie Logiciel',          sub: 'Coef. 3 – 5 crédits', note: 'En attente', cls: 'pending' },
];

// Today's schedule
const todaySchedule = [
  { start: '08:00', end: '09:30', color: '#2563EB', name: 'Analyse Numérique',       room: 'Amphi A – Dr. Meziane',   type: 'cours', typeLabel: 'COURS' },
  { start: '10:00', end: '11:30', color: '#7C3AED', name: 'Algorithmique Avancée',   room: 'Salle 203 – Mme. Kaci',   type: 'td',    typeLabel: 'TD'    },
  { start: '13:30', end: '15:00', color: '#059669', name: "Systèmes d'exploitation", room: 'Labo Réseau – M. Boudiaf', type: 'tp',    typeLabel: 'TP'    },
];

// Timetable grid
// rows: time slots; cols: [dim, lun, mar, mer, jeu, sam]
const timetableRows = [
  {
    time: '08:00\n09:30',
    cells: [
      { type: 'cours', name: 'Analyse Numérique',      prof: 'Dr. Meziane', room: 'Amphi A'   },
      null,
      { type: 'cours', name: 'Algorithmique Avancée',  prof: 'Mme. Kaci',   room: 'Amphi B'   },
      null,
      { type: 'cours', name: 'Génie Logiciel',         prof: 'M. Belhadj',  room: 'Amphi A'   },
      null,
    ]
  },
  {
    time: '10:00\n11:30',
    cells: [
      { type: 'td', name: 'Algorithmique Avancée',  prof: 'Mme. Kaci',  room: 'Salle 203' },
      { type: 'cours', name: "Systèmes d'exploit.", prof: 'M. Boudiaf', room: 'Amphi C'   },
      null,
      { type: 'td', name: 'Analyse Numérique',      prof: 'Dr. Meziane',room: 'Salle 105' },
      null,
      { type: 'td', name: 'Probabilités & Stat.',   prof: 'Dr. Aïssa',  room: 'Salle 208' },
    ]
  },
  {
    time: '13:30\n15:00',
    cells: [
      { type: 'tp', name: "Systèmes d'exploit.",    prof: 'M. Boudiaf', room: 'Labo Réseau' },
      null,
      { type: 'tp', name: 'Algorithmique Avancée',  prof: 'Mme. Kaci',  room: 'Labo Info'   },
      { type: 'cours', name: 'Prob. & Statistiques',prof: 'Dr. Aïssa',  room: 'Amphi B'     },
      null,
      { type: 'tp', name: 'Génie Logiciel',         prof: 'M. Belhadj', room: 'Labo Dev'    },
    ]
  },
  {
    time: '15:30\n17:00',
    cells: [
      null,
      { type: 'td', name: 'Génie Logiciel',     prof: 'M. Belhadj',  room: 'Salle 301'  },
      null,
      null,
      { type: 'tp', name: 'Analyse Numérique',  prof: 'Dr. Meziane', room: 'Labo Maths' },
      null,
    ]
  },
];

const timetableDays   = ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Sam.'];
const timetableLegend = [
  { color: '#2563EB', label: 'Cours magistral'          },
  { color: '#7C3AED', label: 'Travaux Dirigés (TD)'     },
  { color: '#059669', label: 'Travaux Pratiques (TP)'   },
];

// Calendrier rows
const calendarData = [
  { label: 'Début Semestre 1',    value: '15 Septembre 2023'   },
  { label: 'Examens S1',          value: '15 – 30 Janvier 2024' },
  { label: 'Début Semestre 2',    value: '10 Février 2024'      },
  { label: 'Vacances Printemps',  value: '20 Avr. – 5 Mai 2024' },
  { label: 'Examens S2',          value: '10 – 30 Juin 2024'    },
];

// Profil rows
const profilData = [
  { label: "Année d'inscription",  value: 'L2 Informatique'          },
  { label: 'Année universitaire',  value: '2023 / 2024'              },
  { label: 'Groupe / Section',     value: 'Groupe 3 – Section B'     },
  { label: 'Établissement',        value: "Université d'Alger 1"     },
  { label: 'N° Matricule',         value: '2212345678901', mono: true },
];

// Bourse rows (value can be plain text or a status tag)
const bourseData = [
  { label: 'Statut Bourse',   tag: { cls: 'paid',    text: '✅ Payée'      } },
  { label: 'Montant mensuel', value: '4 500 DA'                              },
  { label: 'Transport',       tag: { cls: 'paid',    text: '✅ Payé'       } },
  { label: 'Hébergement',     tag: { cls: 'pending', text: '⏳ En attente' } },
  { label: 'Dettes',          value: '0 DA', color: 'var(--success)'        },
];

// ID card badges
const idBadges = ['🎓 L2 Informatique', '📅 2023/2024', '✅ Active'];

// Page titles
const pageTitles = {
  dashboard:  ['Tableau de bord',       'Bienvenue, Amira 👋'],
  grades:     ['Relevé de notes',       'Semestre 2 – 2023/2024'],
  timetable:  ['Emploi du temps',       'Semaine du 2 Mars 2026'],
  calendrier: ['Calendrier académique', 'Année universitaire 2023/2024'],
  profil:     ['Profil',                'Informations académiques'],
  dossier:    ['Mon dossier',           'Informations administratives'],
};

// ═══════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════

function calcMoy(cc, exam) {
  if (cc === null || exam === null) return null;
  return +(0.4 * cc + 0.6 * exam).toFixed(2);
}

// Build a list of .info-row elements from a data array
function buildInfoRows(data) {
  return data.map(row => {
    let valueHtml;
    if (row.tag) {
      valueHtml = `<span class="status-tag ${row.tag.cls}">${row.tag.text}</span>`;
    } else {
      const style  = row.color ? ` style="color:${row.color}"` : '';
      const mono   = row.mono  ? ` style="font-family:'JetBrains Mono',monospace;font-size:13px"` : '';
      valueHtml = `<span class="info-row-value"${style}${mono}>${row.value}</span>`;
    }
    return `<div class="info-row">
      <span class="info-row-label">${row.label}</span>
      ${valueHtml}
    </div>`;
  }).join('');
}

// ═══════════════════════════════════════════════
//  RENDER FUNCTIONS
// ═══════════════════════════════════════════════

function renderNav() {
  const renderGroup = (items, containerId) => {
    document.getElementById(containerId).innerHTML = items.map((item, i) => {
      const active = (containerId === 'nav-principal' && i === 0) ? ' active' : '';
      return `<div class="nav-item${active}" onclick="navigate('${item.page}', this)">
        <span class="nav-icon">${item.icon}</span> ${item.label}
      </div>`;
    }).join('');
  };
  renderGroup(navPrincipal, 'nav-principal');
  renderGroup(navPersonnel, 'nav-personnel');
}

function renderDashboard() {
  // Stat cards
  document.getElementById('stats-grid').innerHTML = statsData.map(s => `
    <div class="stat-card">
      <div class="stat-card-icon">${s.icon}</div>
      <div class="stat-card-value" style="color:${s.color}">${s.value}</div>
      <div class="stat-card-label">${s.label}</div>
      <div class="stat-card-sub">${s.sub}</div>
    </div>`).join('');

  // Recent grades
  document.getElementById('recent-grades').innerHTML = recentGrades.map(g => `
    <div class="grade-row">
      <div>
        <div class="grade-row-name">${g.name}</div>
        <div class="grade-row-sub">${g.sub}</div>
      </div>
      <span class="grade-pill ${g.cls}">${g.note}</span>
    </div>`).join('');

  // Today's schedule
  document.getElementById('today-schedule').innerHTML = todaySchedule.map(s => `
    <div class="schedule-item">
      <div class="schedule-time">${s.start}<br>${s.end}</div>
      <div class="schedule-dot" style="background:${s.color}"></div>
      <div class="schedule-info">
        <h4>${s.name}</h4>
        <p>${s.room}</p>
        <span class="type-badge ${s.type}">${s.typeLabel}</span>
      </div>
    </div>`).join('');
}

function renderGrades(sem) {
  const modules  = studentData.semesters[sem];
  const tbody    = document.getElementById('grades-tbody');
  const summaryEl= document.getElementById('grades-summary');
  tbody.innerHTML = '';

  let totalMoy = 0, totalCoef = 0, validated = 0, totalCred = 0, earnedCred = 0;

  modules.forEach(m => {
    const moy          = calcMoy(m.cc, m.exam);
    const isValidated  = moy !== null && moy >= 10;
    if (moy !== null) {
      totalMoy   += moy * m.coef;
      totalCoef  += m.coef;
      totalCred  += m.credits;
      if (isValidated) { validated++; earnedCred += m.credits; }
    }

    const fmt = n => n !== null ? n.toFixed(2) : '–';
    const statusHtml = moy === null
      ? `<span class="status-badge" style="background:#F1F5F9;color:var(--text-3)">⏳ En attente</span>`
      : isValidated
        ? `<span class="status-badge validated">✅ Validé</span>`
        : `<span class="status-badge failed">❌ Non validé</span>`;
    const moyColor = moy === null ? 'var(--text-3)' : moy >= 10 ? 'var(--success)' : 'var(--danger)';

    tbody.innerHTML += `
      <tr>
        <td><span class="module-name">${m.name}</span></td>
        <td class="mono">${m.coef}</td>
        <td class="mono">${m.credits}</td>
        <td class="mono">${fmt(m.cc)}</td>
        <td class="mono">${fmt(m.exam)}</td>
        <td class="mono" style="font-weight:700;color:${moyColor}">${fmt(moy)}</td>
        <td>${statusHtml}</td>
      </tr>`;
  });

  const genMoy   = totalCoef > 0 ? (totalMoy / totalCoef).toFixed(2) : '–';
  const counted  = modules.filter(m => calcMoy(m.cc, m.exam) !== null).length;

  summaryEl.innerHTML = [
    { val: genMoy,        color: 'var(--primary)', lbl: `Moyenne Générale (S${sem})` },
    { val: `${validated}/${counted}`, color: 'var(--success)', lbl: 'Modules Validés' },
    { val: earnedCred,    color: 'var(--warning)', lbl: 'Crédits Obtenus'            },
  ].map(c => `
    <div class="summary-card">
      <div class="val" style="color:${c.color}">${c.val}</div>
      <div class="lbl">${c.lbl}</div>
    </div>`).join('');
}

function renderTimetable() {
  // Header
  document.getElementById('week-header').innerHTML =
    `<div class="time-col">Heure</div>` +
    timetableDays.map(d => `<div>${d}</div>`).join('');

  // Rows
  document.getElementById('week-rows').innerHTML = timetableRows.map(row => {
    const cells = row.cells.map(cell => {
      if (!cell) return `<div class="week-cell"></div>`;
      return `<div class="week-cell">
        <div class="class-block ${cell.type}">
          <h5>${cell.name}</h5>
          <p>${cell.prof}</p>
          <div class="loc">📍 ${cell.room}</div>
        </div>
      </div>`;
    }).join('');
    return `<div class="week-row">
      <div class="week-cell time-label">${row.time.replace('\n', '<br>')}</div>
      ${cells}
    </div>`;
  }).join('');

  // Legend
  document.getElementById('timetable-legend').innerHTML = timetableLegend.map(l => `
    <div class="legend-item">
      <span class="legend-dot" style="background:${l.color}"></span>
      ${l.label}
    </div>`).join('');
}

function renderCalendar() {
  document.getElementById('calendar-rows').innerHTML = buildInfoRows(calendarData);
}

function renderProfil() {
  document.getElementById('profil-rows').innerHTML = buildInfoRows(profilData);
}

function renderDossier() {
  document.getElementById('bourse-rows').innerHTML = buildInfoRows(bourseData);
  document.getElementById('id-badges').innerHTML  = idBadges.map(b =>
    `<span class="id-badge">${b}</span>`).join('');
}

// ═══════════════════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════════════════

function navigate(page, navEl) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(`page-${page}`).classList.add('active');
  if (navEl) navEl.classList.add('active');

  const [title, sub] = pageTitles[page] || [page, ''];
  document.getElementById('page-title').textContent = title;
  document.getElementById('page-sub').textContent   = sub;

  if (page === 'grades') renderGrades(1);

  document.getElementById('sidebar').classList.remove('open');
}

function switchSem(n, btn) {
  document.querySelectorAll('.sem-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderGrades(n);
}

// ═══════════════════════════════════════════════
//  AUTH
// ═══════════════════════════════════════════════

function login() {
  const m = document.getElementById('matricule').value;
  const p = document.getElementById('password').value;
  if (!m || !p) { showToast('⚠️ Remplissez tous les champs'); return; }
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app').style.display = 'block';
}

function logout() {
  document.getElementById('app').style.display = 'none';
  document.getElementById('login-screen').style.display = 'flex';
  navigate('dashboard', null);
  // re-activate first nav item
  const first = document.querySelector('#nav-principal .nav-item');
  if (first) first.classList.add('active');
}

// ═══════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ═══════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderDashboard();
  renderTimetable();
  renderCalendar();
  renderProfil();
  renderDossier();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('login-screen').style.display !== 'none') login();
});