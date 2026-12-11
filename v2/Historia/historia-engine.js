/* ============================================================
   RakinMath — Historia engine
   Shared progress + Aprende / J1 / J2 / J3 / J4 / Logro
   ============================================================ */

(function () {
  'use strict';

  var DATA = window.HISTORIA;
  if (!DATA) return;

  var RULES = DATA.rules || { lives: 5, pointsPerHit: 10, perfectBonus: 20 };
  var QUESTIONS = DATA.questions || {};
  var PREFIX = 'rakin_historia_';
  var ACCENTS = {
    blue: '#1d4ed8', green: '#15803d', orange: '#c2410c', purple: '#7e22ce',
    teal: '#0f766e', yellow: '#ca8a04', red: '#b91c1c', indigo: '#4338ca', pink: '#be185d'
  };
  var ACTIVITY_DEFS = [
    { id: 'aprende', icon: '📖', label: 'Aprende', short: 'Fichas' },
    { id: 'j1', icon: '🧩', label: 'J1', short: 'J1' },
    { id: 'j2', icon: '🔢', label: 'J2', short: 'J2' },
    { id: 'j3', icon: '🗂️', label: 'J3', short: 'J3' },
    { id: 'j4', icon: '🧭', label: 'J4', short: 'J4' },
    { id: 'preguntas', icon: '❓', label: 'Preguntas', short: 'Preguntas' },
    { id: 'logro', icon: '🏆', label: 'Logro', short: 'Logro' }
  ];

  /* ---------------- utils ---------------- */

  function esc(s) {
    var d = document.createElement('div');
    d.appendChild(document.createTextNode(String(s == null ? '' : s)));
    return d.innerHTML;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

  function accent(theme) { return ACCENTS[theme.color] || '#b45309'; }

  function questionsFor(themeId) {
    var bank = QUESTIONS[themeId];
    return Array.isArray(bank) ? bank : [];
  }

  function session() {
    try {
      var raw = localStorage.getItem('rakin_session');
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function user() {
    var s = session();
    return (s && s.user) ? s.user : 'invitado';
  }

  function isDemo() {
    var s = session();
    return !(s && s.user);
  }

  function key() { return PREFIX + user(); }

  function loadProgress() {
    try {
      var raw = localStorage.getItem(key());
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) { return {}; }
  }

  function saveProgress(p) {
    try { localStorage.setItem(key(), JSON.stringify(p)); } catch (e) {}
  }

  function themeProgress(themeId, p) {
    p = p || loadProgress();
    if (!p[themeId] || typeof p[themeId] !== 'object') p[themeId] = {};
    return p[themeId];
  }

  function availableActivities(theme) {
    return ACTIVITY_DEFS.filter(function (a) {
      if (a.id === 'preguntas') return false;
      if (a.id === 'logro') return true;
      var obj = theme[a.id];
      return !(obj && obj.pending);
    });
  }

  function gameActivities(theme) {
    return ['j1', 'j2', 'j3', 'j4'].filter(function (id) {
      return !(theme[id] && theme[id].pending);
    });
  }

  function isDone(theme, p, act) {
    if (act === 'logro') return !!(p.logro && p.logro.done);
    if (act === 'aprende') return !!(p.aprende && p.aprende.done);
    return !!(p[act] && p[act].done);
  }

  function isThemeComplete(theme, p) {
    return availableActivities(theme).filter(function (a) {
      return a.id !== 'logro';
    }).every(function (a) { return isDone(theme, p, a.id); });
  }

  function themeStats(theme, p) {
    p = p || themeProgress(theme.id);
    var available = availableActivities(theme).filter(function (a) { return a.id !== 'logro'; });
    var done = available.filter(function (a) { return isDone(theme, p, a.id); }).length;
    var games = gameActivities(theme);
    var stars = games.reduce(function (n, id) {
      return n + ((p[id] && p[id].done && Number(p[id].stars)) || 0);
    }, 0);
    var maxStars = games.length * 3;
    var score = games.reduce(function (n, id) {
      return n + ((p[id] && Number(p[id].score)) || 0);
    }, 0);
    score += (p.preguntas && Number(p.preguntas.score)) || 0;
    return {
      done: done,
      total: available.length,
      pct: available.length ? Math.round((done / available.length) * 100) : 0,
      stars: stars,
      maxStars: maxStars,
      score: score,
      complete: done === available.length
    };
  }

  function starsHTML(n, max) {
    max = max || 3;
    var html = '';
    for (var i = 0; i < max; i++) {
      html += '<span class="' + (i < n ? '' : 'off') + '">⭐</span>';
    }
    return '<span class="hist-stars" aria-label="' + n + ' de ' + max + ' estrellas">' + html + '</span>';
  }

  function activityLabel(theme, id) {
    if (id === 'aprende') return 'Aprende';
    if (id === 'j1') {
      if (theme.j1 && theme.j1.kind === 'map') return 'J1 Mapa';
      if (theme.j1 && theme.j1.kind === 'perspectives') return 'J1 Miradas';
      return 'J1 Parejas';
    }
    if (id === 'j2') return 'J2 Ordena';
    if (id === 'j3') return 'J3 Clasifica';
    if (id === 'j4') return 'J4 Decide';
    if (id === 'preguntas') return 'Preguntas';
    return 'Logro';
  }

  function activityIcon(theme, id) {
    if (id === 'j1' && theme.j1 && theme.j1.kind === 'map') return '🗺️';
    if (id === 'j1' && theme.j1 && theme.j1.kind === 'perspectives') return '👀';
    if (id === 'j2') return '🔢';
    if (id === 'j3') return '🗂️';
    if (id === 'j4') return '🧭';
    if (id === 'preguntas') return '❓';
    if (id === 'logro') return '🏆';
    return '📖';
  }

  function nextActivity(theme, current) {
    if (current === 'preguntas') return 'logro';
    var order = ['aprende', 'j1', 'j2', 'j3', 'j4', 'logro'];
    var start = order.indexOf(current);
    for (var i = start + 1; i < order.length; i++) {
      var id = order[i];
      if (id === 'logro') return 'logro';
      if (!(theme[id] && theme[id].pending)) return id;
    }
    return 'logro';
  }

  function progressDots(theme, p) {
    var ids = ['aprende', 'j1', 'j2', 'j3', 'j4'];
    return '<div class="hist-card-progress" aria-hidden="true">' + ids.map(function (id) {
      var obj = theme[id];
      var done = isDone(theme, p, id);
      var pending = obj && obj.pending;
      var color = done ? accent(theme) : 'transparent';
      return '<span class="hist-dot"' + (pending ? ' style="border:1px dashed var(--hist-line-strong)"' : '') + '>' +
        '<span style="width:' + (done ? 100 : 0) + '%;background:' + color + '"></span></span>';
    }).join('') + '</div>';
  }

  function renderThemeCard(theme, p) {
    var st = themeStats(theme, p);
    var a = accent(theme);
    var grade = DATA.grades.filter(function (g) { return g.id === theme.grade; })[0] || {};
    return '<a class="hist-theme-card' + (st.complete ? ' done' : '') + '" href="tema.html?tema=' + encodeURIComponent(theme.id) + '" style="--card-accent:' + a + '">' +
      '<div class="hist-theme-top">' +
        '<div class="hist-theme-icon">' + esc(theme.icon) + '</div>' +
        '<div style="min-width:0">' +
          '<div class="hist-theme-title">' + esc(theme.title) + '</div>' +
          '<div class="hist-theme-meta">' +
            '<span class="hist-chip">' + esc(grade.short || '') + ' Básico</span>' +
            '<span class="hist-chip">' + esc(theme.oa) + '</span>' +
            (st.complete ? '<span class="hist-chip" style="color:var(--hist-green)">✓ Completado</span>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      progressDots(theme, p) +
      '<div class="hist-card-foot">' +
        '<div>' + starsHTML(st.stars, st.maxStars) + '<span class="hist-hint" style="margin-left:6px">' + st.stars + '/' + st.maxStars + '</span></div>' +
        '<span class="hist-go">' + (st.done ? 'Continuar' : 'Entrar') + ' →</span>' +
      '</div>' +
    '</a>';
  }

  /* ---------------- theme page engine ---------------- */

  function bootThemePage() {
    var app = document.getElementById('histApp');
    if (!app) return;

    var params = new URLSearchParams(window.location.search);
    var themeId = params.get('tema') || params.get('t') || '3-1';
    var theme = DATA.themes[themeId];

    if (!theme) {
      document.getElementById('themeHero').innerHTML =
        '<div class="hist-notice danger"><span class="hist-notice-icon">⚠️</span><div><strong>Tema no encontrado</strong>No existe el tema «' + esc(themeId) + '». <a href="index.html">Volver al inicio de Historia</a>.</div></div>';
      app.innerHTML = '';
      return;
    }

    document.title = theme.title + ' · Historia · RakinMath';

    var state = {
      activity: validActivity(params.get('j')),
      result: null,
      game: null,
      finalRound: null,
      startedAt: Date.now()
    };

    function validActivity(id) {
      if (!id) return 'aprende';
      if (id === 'logro') return 'logro';
      if (id === 'preguntas') return questionsFor(theme.id).length ? 'preguntas' : 'aprende';
      if (['aprende', 'j1', 'j2', 'j3', 'j4'].indexOf(id) === -1) return 'aprende';
      if (theme[id] && theme[id].pending) return id;
      return id;
    }

    function progress() { return themeProgress(themeId); }

    function persist() { saveProgress(loadProgress()); }

    function go(activity, silent) {
      state.activity = activity;
      state.result = null;
      state.finalRound = null;
      state.game = null;
      if (!silent) {
        try {
          var url = 'tema.html?tema=' + encodeURIComponent(theme.id) + '&j=' + encodeURIComponent(activity);
          window.history.replaceState(null, '', url);
        } catch (e) {}
      }
      renderChrome();
      renderActivity();
      var top = document.querySelector('.hist-activities');
      if (top && !silent) {
        var y = top.getBoundingClientRect().top + window.pageYOffset - 78;
        if (window.scrollY > y || window.scrollY > 260) window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }

    function renderChrome() {
      var p = progress();
      var st = themeStats(theme, p);
      var grade = DATA.grades.filter(function (g) { return g.id === theme.grade; })[0] || {};
      var head = document.getElementById('themeHero');
      head.innerHTML =
        '<div class="hist-breadcrumb"><a href="index.html?grado=' + encodeURIComponent(theme.grade) + '">Historia</a><span>/</span><strong>' + esc(grade.name || '') + '</strong><span>/</span><span>' + esc(theme.title) + '</span></div>' +
        '<div class="hist-theme-head">' +
          '<div class="hist-theme-head-icon">' + esc(theme.icon) + '</div>' +
          '<div class="hist-theme-head-copy">' +
            '<h1>' + esc(theme.title) + '</h1>' +
            '<p>Historia, Geografía y Ciencias Sociales · ' + esc(grade.name || '') + ' · Currículum MINEDUC</p>' +
            '<div class="hist-theme-tags">' +
              '<span class="hist-chip">' + esc(theme.oa) + '</span>' +
              '<span class="hist-chip">' + st.done + '/' + st.total + ' actividades</span>' +
              (st.complete ? '<span class="hist-chip" style="color:var(--hist-green)">✓ Tema completado</span>' : '') +
            '</div>' +
          '</div>' +
          '<div class="hist-theme-score">' +
            '<div class="hist-score-box"><b>' + st.stars + '/' + st.maxStars + '</b><small>estrellas</small></div>' +
            '<div class="hist-score-box"><b>' + st.score + '</b><small>puntos</small></div>' +
          '</div>' +
        '</div>' +
        (theme.teacherNotice ? '<div class="hist-notice danger" style="margin-top:18px"><span class="hist-notice-icon">🧑‍🏫</span><div><strong>Revisión docente requerida</strong>' + esc(theme.teacherNotice) + '</div></div>' : '') +
        (DATA.refsByTheme[theme.id] ? '<div class="hist-notice info" style="margin-top:12px"><span class="hist-notice-icon">📌</span><div><strong>Referencias externas pendientes</strong>' + DATA.refsByTheme[theme.id].map(function (r) { return r.act + ': ' + esc(r.ref); }).join(' · ') + '</div></div>' : '');

      var tabs = document.getElementById('histTabs');
      tabs.innerHTML = ACTIVITY_DEFS.filter(function (a) {
        return a.id !== 'preguntas' || questionsFor(theme.id).length > 0;
      }).map(function (a) {
        var isPending = a.id !== 'aprende' && a.id !== 'logro' && theme[a.id] && theme[a.id].pending;
        var done = a.id === 'logro' ? isDone(theme, p, 'logro') : isDone(theme, p, a.id);
        var cls = 'hist-act-tab' + (state.activity === a.id ? ' active' : '') + (isPending ? ' pending' : '');
        return '<button class="' + cls + '" data-act="go" data-target="' + a.id + '" type="button">' +
          '<span>' + activityIcon(theme, a.id) + '</span>' +
          '<span>' + esc(activityLabel(theme, a.id)) + '</span>' +
          '<span class="hist-act-state">' + (isPending ? '⏳' : done ? '✓' : '') + '</span>' +
        '</button>';
      }).join('');
    }

    /* ---------------- shared game helpers ---------------- */

    function heartsHTML(lives) {
      var hearts = '';
      for (var i = 0; i < RULES.lives; i++) {
        hearts += '<span class="' + (i < lives ? '' : 'lost') + '">' + (i < lives ? '❤️' : '♡') + '</span>';
      }
      return hearts;
    }

    function hud(g) {
      return '<div class="hist-hud">' +
        '<span class="hist-hud-pill">⭐ <b>' + g.score + '</b> pts</span>' +
        '<span class="hist-hud-pill">🎯 <b>' + g.done + '/' + g.total + '</b></span>' +
        '<span class="hist-hud-pill"><span class="hist-hearts">' + heartsHTML(g.lives) + '</span></span>' +
      '</div>';
    }

    function gamePanel(title, prompt, body, extraHead) {
      return '<div class="hist-panel">' +
        '<div class="hist-panel-head">' +
          '<div><h2>' + esc(title) + '</h2><p>' + prompt + '</p></div>' +
          (extraHead || '') +
        '</div>' +
        body +
      '</div>';
    }

    function toast(msg, kind) {
      var old = document.getElementById('histToast');
      if (old) old.remove();
      var t = document.createElement('div');
      t.id = 'histToast';
      t.className = 'hist-toast ' + (kind || '');
      t.textContent = msg;
      document.body.appendChild(t);
      requestAnimationFrame(function () { t.classList.add('show'); });
      setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 300); }, 2300);
    }

    function confetti() {
      var wrap = document.createElement('div');
      wrap.className = 'hist-confetti';
      var colors = ['#d97706', '#0f766e', '#1d4ed8', '#15803d', '#b91c1c', '#eab308'];
      for (var i = 0; i < 56; i++) {
        var piece = document.createElement('i');
        piece.style.left = (Math.random() * 100) + '%';
        piece.style.background = colors[i % colors.length];
        piece.style.animationDelay = (Math.random() * 0.55) + 's';
        piece.style.animationDuration = (2.1 + Math.random() * 1.4) + 's';
        piece.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
        wrap.appendChild(piece);
      }
      document.body.appendChild(wrap);
      setTimeout(function () { wrap.remove(); }, 4200);
    }

    function openReview(message) {
      var old = document.getElementById('histReview');
      if (old) old.remove();
      var overlay = document.createElement('div');
      overlay.id = 'histReview';
      overlay.className = 'hist-modal-overlay';
      overlay.innerHTML =
        '<div class="hist-modal" role="dialog" aria-modal="true" aria-label="Repaso de fichas">' +
          '<div class="hist-modal-head">' +
            '<div><h3>📖 Repasa las fichas</h3><p class="hist-hint" style="margin:4px 0 0">' + esc(message || 'Las fichas te ayudan a resolver el desafío.') + '</p></div>' +
            '<button class="hist-modal-close" data-act="close-review" aria-label="Cerrar">✕</button>' +
          '</div>' +
          '<div class="hist-learn-grid">' + theme.learn.map(function (c, i) {
            return '<div class="hist-learn-card"><span class="hist-learn-num">' + (i + 1) + '</span><h3>' + (c.icon || '📌') + ' Ficha ' + (i + 1) + '</h3><p>' + esc(c.text) + '</p></div>';
          }).join('') + '</div>' +
          '<div class="hist-actions"><button class="hist-btn primary" data-act="close-review" type="button">Entendido, seguir</button><button class="hist-btn" data-act="close-review" type="button">Volver a las fichas completas</button></div>' +
        '</div>';
      document.body.appendChild(overlay);
      requestAnimationFrame(function () { overlay.classList.add('open'); });
      document.body.style.overflow = 'hidden';
    }

    function closeReview() {
      var overlay = document.getElementById('histReview');
      if (!overlay) return;
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(function () { overlay.remove(); }, 220);
    }

    /* ---------------- question bank helpers ---------------- */

    function drawQuestionIndices(count) {
      var bank = questionsFor(theme.id);
      var total = bank.length;
      if (!total) return [];

      var all = loadProgress();
      var p = themeProgress(theme.id, all);
      var seen = Array.isArray(p.qSeen) ? p.qSeen.filter(function (n) {
        return typeof n === 'number' && n >= 0 && n < total;
      }) : [];
      var chosen = [];
      var limit = Math.min(count, total);

      while (chosen.length < limit) {
        var pool = [];
        for (var i = 0; i < total; i++) {
          if (seen.indexOf(i) === -1 && chosen.indexOf(i) === -1) pool.push(i);
        }
        if (!pool.length) {
          var fresh = [];
          for (var j = 0; j < total; j++) {
            if (chosen.indexOf(j) === -1) fresh.push(j);
          }
          if (!fresh.length) break;
          seen = [];
          pool = fresh;
        }
        var pick = pool[Math.floor(Math.random() * pool.length)];
        chosen.push(pick);
        seen.push(pick);
      }

      p.qSeen = seen;
      saveProgress(all);
      return chosen;
    }

    function buildQuestion(index) {
      var src = questionsFor(theme.id)[index];
      var options = shuffle([
        { text: src.correct, ok: true },
        { text: src.wrong[0], ok: false },
        { text: src.wrong[1], ok: false }
      ]);
      return {
        index: index, q: src.q, why: src.why, correct: src.correct,
        options: options, picked: null
      };
    }

    function buildQuestionSet(count) {
      return drawQuestionIndices(count).map(buildQuestion);
    }

    function questionFeedback(item, picked, ok) {
      var prefix = ok ? '¡Correcto!' : 'Respuesta correcta: ' + esc(item.correct) + '.';
      return '<div class="hist-porque hist-q-feedback ' + (ok ? 'ok' : 'bad') + '"><b>' + prefix + '</b> ' + esc(item.why) + '</div>';
    }

    function completeActivity(act, data, opts) {
      var all = loadProgress();
      var p = themeProgress(themeId, all);
      var prev = p[act] || {};
      p[act] = {
        done: true,
        completedAt: new Date().toISOString(),
        stars: Math.max(Number(prev.stars) || 0, Number(data.stars) || 0),
        score: Math.max(Number(prev.score) || 0, Number(data.score) || 0),
        errors: Math.min(prev.errors == null ? 999 : Number(prev.errors), Number(data.errors) || 0),
        attempts: (Number(prev.attempts) || 0) + (opts && opts.noAttempt ? 0 : 1)
      };
      if (data.indicators) p[act].indicators = data.indicators;
      saveProgress(all);
      renderChrome();
      if (isThemeComplete(theme, p)) {
        setTimeout(function () { toast('¡Tema completado! Revisa tu Logro 🏆', 'ok'); }, 500);
      }
    }

    function awardThemeIfNeeded() {
      var all = loadProgress();
      var p = themeProgress(themeId, all);
      var st = themeStats(theme, p);
      if (!st.complete) return st;
      if (p.logro && p.logro.done) return st;

      p.logro = {
        done: true,
        completedAt: new Date().toISOString(),
        stars: st.stars,
        score: st.score
      };
      saveProgress(all);

      try {
        if (window.RK && RK.Progress) {
          RK.Progress.markPageComplete('historia-' + theme.id, theme.grade, 'historia');
          if (!(window.RK.Progress.isGamePlayed && RK.Progress.isGamePlayed('historia-' + theme.id))) {
            RK.Progress.markGamePlayed('historia-' + theme.id);
          }
        }
      } catch (e) {}

      try {
        if (window.RK && RK.Stats && RK.Stats.saveGameResult) {
          var games = gameActivities(theme);
          var errors = games.reduce(function (n, id) {
            return n + (Number(p[id] && p[id].errors) || 0);
          }, 0);
          var rounds = games.length;
          RK.Stats.saveGameResult('historia-' + theme.id, {
            score: st.score,
            rounds: rounds,
            totalTime: Math.max(1, Math.round((Date.now() - state.startedAt) / 1000)),
            correct: Math.max(0, rounds - Math.min(rounds, errors)),
            wrong: Math.min(rounds, errors),
            errors: []
          });
          if (RK.Stats.updateDailyStreak) RK.Stats.updateDailyStreak();
        }
      } catch (e) {}

      confetti();
      return st;
    }

    /* ---------------- result views ---------------- */

    function resultPanel(opts) {
      var success = opts.success;
      var st = themeStats(theme);
      var next = nextActivity(theme, opts.activity);
      var nextLabel = next === 'logro' ? 'Ver Logro' : activityLabel(theme, next);
      var emoji = success ? (opts.stars === 3 ? '🏆' : opts.stars === 2 ? '🌟' : '✅') : '💔';
      var title = success
        ? (opts.stars === 3 ? '¡Perfecto!' : opts.stars === 2 ? '¡Muy bien!' : '¡Desafío logrado!')
        : 'Sin vidas';
      var subtitle = success
        ? (opts.stars === 3 ? 'Resolviste todo sin errores. ¡Excelente trabajo!' : 'Completaste el desafío. Puedes repetirlo para ganar más estrellas.')
        : 'Repasa las fichas y vuelve a intentarlo. Equivocarse es parte del aprendizaje.';

      var extra = '';
      if (opts.indicators) {
        extra = '<div class="hist-indicators" style="margin-top:18px">' + opts.indicators.map(function (v, i) {
          return '<div class="hist-indicator"><div class="hist-ind-label"><span>' + esc(theme.j4.indicators[i]) + '</span><b>' + v + '</b></div><div class="hist-ind-bar"><div class="hist-ind-fill ' + bandClass(v) + '" style="width:' + v + '%"></div></div></div>';
        }).join('') + '</div>';
      }

      return '<div class="hist-panel"><div class="hist-result">' +
        '<div class="hist-result-emoji">' + emoji + '</div>' +
        '<h2>' + title + '</h2>' +
        '<p>' + subtitle + '</p>' +
        (success ? '<div class="hist-result-stars">' + starsHTML(opts.stars, 3) + '</div>' : '') +
        '<div class="hist-result-stats">' +
          '<span class="hist-stat-pill">⭐ <strong>' + (opts.score || 0) + '</strong> puntos</span>' +
          '<span class="hist-stat-pill">🎯 <strong>' + (opts.errors || 0) + '</strong> errores</span>' +
          (opts.activity === 'preguntas'
            ? '<span class="hist-stat-pill">❓ <strong>' + (opts.questionsTotal || 10) + '</strong> preguntas</span>'
            : '<span class="hist-stat-pill">📚 <strong>' + st.done + '/' + st.total + '</strong> actividades</span>') +
        '</div>' +
        (opts.finalRound ? '<div class="hist-notice success" style="text-align:left;margin-top:12px"><span class="hist-notice-icon">❓</span><div><strong>Ronda final: ' + opts.finalRound.correct + '/' + opts.finalRound.total + ' correctas</strong>Sumaste ' + opts.finalRound.score + ' puntos extra con las preguntas del tema.</div></div>' : '') +
        extra +
        (opts.closing ? '<div class="hist-porque" style="text-align:left"><b>Cierre:</b> ' + esc(opts.closing) + '</div>' : '') +
        (opts.note ? '<div class="hist-notice info" style="text-align:left;margin-top:14px"><span class="hist-notice-icon">🧠</span><div>' + esc(opts.note) + '</div></div>' : '') +
        '<div class="hist-actions" style="justify-content:center">' +
          '<button class="hist-btn" data-act="retry" data-target="' + opts.activity + '" type="button">↻ Repetir</button>' +
          '<button class="hist-btn" data-act="review" type="button">📖 Repasar fichas</button>' +
          (success
            ? '<button class="hist-btn primary" data-act="go" data-target="' + next + '" type="button">' + esc(nextLabel) + ' →</button>'
            : '') +
          (st.complete && success ? '<button class="hist-btn dark" data-act="go" data-target="logro" type="button">🏆 Ver Logro</button>' : '') +
        '</div>' +
      '</div></div>';
    }

    function bandClass(v) {
      if (v >= 66) return 'high';
      if (v >= 48) return 'mid';
      return 'low';
    }

    /* ---------------- Aprende ---------------- */

    function renderLearn() {
      var p = progress();
      var done = p.aprende && p.aprende.done;
      app.innerHTML = '<div class="hist-panel">' +
        '<div class="hist-panel-head">' +
          '<div><h2>📖 Aprende: fichas del tema</h2><p>Lee las ideas clave. Si cometes un error en un juego, estas fichas aparecerán para repasar.</p></div>' +
          (done ? '<span class="hist-hud-pill">✓ Leídas</span>' : '') +
        '</div>' +
        '<div class="hist-learn-grid">' + theme.learn.map(function (c, i) {
          return '<div class="hist-learn-card"><span class="hist-learn-num">' + (i + 1) + '</span>' +
            '<h3><span class="hist-learn-emoji">' + esc(c.icon || '📌') + '</span>Ficha ' + (i + 1) + '</h3>' +
            '<p>' + esc(c.text) + '</p></div>';
        }).join('') + '</div>' +
        (theme.j4 && theme.j4.comprehensionNote && theme.id === '6-5' ? '<div class="hist-notice" style="margin-top:16px"><span class="hist-notice-icon">🧑‍🏫</span><div><strong>Enfoque de comprensión</strong>' + esc(theme.j4.comprehensionNote) + '</div></div>' : '') +
        '<div class="hist-actions">' +
          '<button class="hist-btn primary" data-act="mark-learn" type="button">' + (done ? 'Repasar y volver a J1 →' : 'Marcar como leído y comenzar J1 →') + '</button>' +
          '<button class="hist-btn ghost" data-act="review" type="button">Ver fichas en grande</button>' +
        '</div>' +
      '</div>';
    }

    /* ---------------- J1 ---------------- */

    function renderJ1() {
      if (theme.j1 && theme.j1.pending) return renderPending('j1', theme.j1.pending);
      if (!state.game) state.game = initJ1();

      var g = state.game;
      if (!g) return;

      if (theme.j1.kind === 'map') return renderMap(g);
      if (theme.j1.kind === 'perspectives') return renderPerspectives(g);
      return renderPairs(g);
    }

    function initJ1() {
      var j1 = theme.j1;
      if (j1.kind === 'pairs') {
        return {
          type: 'pairs', items: j1.items,
          leftOrder: shuffle(j1.items.map(function (_, i) { return i; })),
          rightOrder: shuffle(j1.items.map(function (_, i) { return i; })),
          selected: null, matched: {}, usedDefs: {},
          score: 0, done: 0, total: j1.items.length,
          lives: RULES.lives, errors: 0, flash: null
        };
      }
      if (j1.kind === 'map') {
        return {
          type: 'map', items: j1.items,
          order: shuffle(j1.items.map(function (_, i) { return i; })),
          selected: null, placed: {},
          score: 0, done: 0, total: j1.items.length,
          lives: RULES.lives, errors: 0, flash: null
        };
      }
      if (j1.kind === 'perspectives') {
        var cards = [];
        j1.groups.forEach(function (grp, gi) {
          grp.cards.forEach(function (text) { cards.push({ text: text, group: gi }); });
        });
        return {
          type: 'perspectives', groups: j1.groups,
          cardOrder: shuffle(cards.map(function (_, i) { return i; })),
          cards: cards, selected: null, placed: {}, score: 0, done: 0, total: cards.length,
          lives: RULES.lives, errors: 0, flash: null
        };
      }
      return null;
    }

    function renderPairs(g) {
      var j1 = theme.j1;
      var left = g.leftOrder.map(function (idx) {
        var item = j1.items[idx];
        var done = !!g.matched[idx];
        var sel = g.selected === idx;
        var wrong = g.flash && g.flash.term === idx;
        return '<button class="hist-pair-item' + (done ? ' done' : '') + (sel ? ' selected' : '') + (wrong ? ' wrong' : '') + '" data-act="pair-term" data-i="' + idx + '" type="button" ' + (done ? 'disabled' : '') + '>' + esc(item.term) + '</button>';
      }).join('');
      var right = g.rightOrder.map(function (idx) {
        var item = j1.items[idx];
        var used = !!g.usedDefs[idx];
        var wrong = g.flash && g.flash.def === idx;
        return '<button class="hist-pair-item' + (used ? ' done' : '') + (wrong ? ' wrong' : '') + '" data-act="pair-def" data-i="' + idx + '" type="button" ' + (used ? 'disabled' : '') + '>' + esc(item.def) + '</button>';
      }).join('');

      app.innerHTML = gamePanel(
        '🧩 ' + (j1.title || 'Parejas'),
        esc(j1.prompt || 'Une cada elemento con su definición.'),
        (j1.adaptedFrom ? '<div class="hist-notice info" style="margin-bottom:14px"><span class="hist-notice-icon">🧩</span><div><strong>Actividad adaptada</strong>' + esc(j1.adaptedFrom) + '</div></div>' : '') +
        '<div class="hist-pairs">' +
          '<div class="hist-pairs-col"><div class="hist-pairs-col-title">Concepto</div>' + left + '</div>' +
          '<div class="hist-pairs-col"><div class="hist-pairs-col-title">Definición / destino</div>' + right + '</div>' +
        '</div>',
        hud(g)
      );
    }

    function renderMap(g) {
      var j1 = theme.j1;
      var chips = g.order.map(function (idx) {
        var done = !!g.placed[idx];
        return '<button class="hist-map-chip' + (done ? ' done' : '') + (g.selected === idx ? ' selected' : '') + '" data-act="map-item" data-i="' + idx + '" type="button" ' + (done ? 'disabled' : '') + '>' + esc(j1.items[idx].term) + '</button>';
      }).join('');

      var pins = j1.items.map(function (item, idx) {
        var done = !!g.placed[idx];
        var active = g.selected != null && !done;
        var wrong = g.flash === idx;
        var pos = 'left:' + item.x + '%;top:' + item.y + '%';
        if (done) {
          var label = item.target === item.term ? '<b>' + esc(item.term) + '</b>' : '<b>' + esc(item.target) + '</b><br>' + esc(item.term);
          return '<button class="hist-map-pin filled" style="' + pos + '" data-act="map-pin" data-i="' + idx + '" type="button" disabled><span>' + label + '</span></button>';
        }
        return '<button class="hist-map-pin' + (active ? ' active' : '') + (wrong ? ' wrong' : '') + '" style="' + pos + '" data-act="map-pin" data-i="' + idx + '" type="button" aria-label="Zona ' + (idx + 1) + '">?</button>';
      }).join('');

      app.innerHTML = gamePanel(
        '🗺️ ' + (j1.title || 'Mapa'),
        esc(j1.prompt || 'Selecciona un elemento y toca su lugar en el mapa.'),
        (j1.adaptedFrom ? '<div class="hist-notice info" style="margin-bottom:14px"><span class="hist-notice-icon">🧩</span><div><strong>Actividad adaptada</strong>' + esc(j1.adaptedFrom) + '</div></div>' : '') +
        '<div class="hist-map-board variant-' + esc(j1.variant || 'world') + '">' + mapBackdrop(j1.variant) + '<div class="hist-map-compass">N<br>↑</div>' + pins + '</div>' +
        '<div class="hist-map-items">' + chips + '</div>' +
        '<p class="hist-hint" style="margin-top:10px">Las zonas están ocultas: selecciona un elemento y toca el pin que corresponde. Al acertar se revela el nombre.</p>',
        hud(g)
      );
    }

    function mapBackdrop(variant) {
      if (variant === 'climate') {
        return '<svg class="hist-map-svg" viewBox="0 0 800 450" preserveAspectRatio="none" aria-hidden="true">' +
          '<line x1="0" y1="171" x2="800" y2="171" stroke="rgba(120,53,15,.3)" stroke-width="2" stroke-dasharray="10 8"/>' +
          '<line x1="0" y1="225" x2="800" y2="225" stroke="rgba(120,53,15,.45)" stroke-width="2.5" stroke-dasharray="12 8"/>' +
          '<line x1="0" y1="279" x2="800" y2="279" stroke="rgba(120,53,15,.3)" stroke-width="2" stroke-dasharray="10 8"/>' +
          '<text x="12" y="164" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="rgba(120,53,15,.6)">Trópico</text>' +
          '<text x="12" y="218" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="rgba(120,53,15,.75)">Ecuador</text>' +
          '<text x="12" y="296" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="rgba(120,53,15,.6)">Trópico</text>' +
        '</svg><div class="hist-map-grid"></div>';
      }
      if (variant === 'chile') {
        return '<svg class="hist-map-svg" viewBox="0 0 300 520" preserveAspectRatio="none" aria-hidden="true"><path d="M150 18 C172 40 180 90 174 140 C168 200 182 260 174 320 C166 380 158 440 146 500 L118 500 C126 438 134 380 136 320 C138 260 126 200 132 140 C138 90 128 40 150 18 Z" fill="rgba(21,128,61,.2)" stroke="rgba(21,128,61,.35)" stroke-width="2"/></svg><div class="hist-map-grid"></div>';
      }
      if (variant === 'america') {
        return '<svg class="hist-map-svg" viewBox="0 0 800 450" preserveAspectRatio="none" aria-hidden="true">' +
          '<path d="M150 28 L230 40 L285 80 L270 125 L235 150 L250 182 L225 215 L245 245 L230 280 L255 310 L242 355 L215 405 L198 425 L182 392 L198 350 L178 312 L165 270 L175 228 L150 192 L140 145 L155 98 Z" fill="rgba(21,128,61,.18)" stroke="rgba(21,128,61,.3)" stroke-width="2"/>' +
          '<path d="M300 300 L340 285 L372 300 L360 335 L330 350 L305 330 Z" fill="rgba(21,128,61,.13)" stroke="rgba(21,128,61,.22)" stroke-width="2"/>' +
          '<path d="M120 345 L160 330 L195 345 L205 395 L180 430 L145 425 L118 390 Z" fill="rgba(21,128,61,.1)" stroke="rgba(21,128,61,.2)" stroke-width="2"/>' +
          '<text x="205" y="448" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="rgba(21,128,61,.55)" text-anchor="middle">AMÉRICA (esquema)</text>' +
          '</svg><div class="hist-map-grid"></div>';
      }
      return '<svg class="hist-map-svg" viewBox="0 0 800 450" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="M108 112 L165 80 L220 96 L238 140 L212 178 L168 188 L128 162 Z" fill="rgba(21,128,61,.17)" stroke="rgba(21,128,61,.3)" stroke-width="2"/>' +
        '<path d="M150 235 L198 250 L215 300 L202 355 L172 330 L158 280 Z" fill="rgba(21,128,61,.15)" stroke="rgba(21,128,61,.28)" stroke-width="2"/>' +
        '<path d="M390 115 L438 96 L470 128 L458 180 L425 208 L392 188 L378 150 Z" fill="rgba(21,128,61,.20)" stroke="rgba(21,128,61,.33)" stroke-width="2"/>' +
        '<path d="M418 218 L462 228 L475 285 L458 345 L432 322 L420 275 Z" fill="rgba(21,128,61,.16)" stroke="rgba(21,128,61,.29)" stroke-width="2"/>' +
        '<path d="M520 96 L585 82 L640 105 L660 150 L625 190 L565 196 L520 165 L505 128 Z" fill="rgba(21,128,61,.15)" stroke="rgba(21,128,61,.27)" stroke-width="2"/>' +
        '<path d="M640 285 L690 272 L718 300 L705 338 L668 345 L640 320 Z" fill="rgba(21,128,61,.18)" stroke="rgba(21,128,61,.3)" stroke-width="2"/>' +
        '<path d="M270 405 L530 402 L535 418 L265 420 Z" fill="rgba(147,197,253,.6)" stroke="rgba(29,78,216,.2)" stroke-width="1"/>' +
        '<text x="400" y="440" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="rgba(29,78,216,.45)" text-anchor="middle">PLANISFERIO ESQUEMÁTICO</text>' +
        '</svg><div class="hist-map-grid"></div>';
    }

    function renderPerspectives(g) {
      var j1 = theme.j1;
      var pool = g.cardOrder.filter(function (i) { return !g.placed[i]; }).map(function (idx) {
        var card = g.cards[idx];
        return '<button class="hist-classify-chip' + (g.selected === idx ? ' selected' : '') + (g.flash === idx ? ' wrong' : '') + '" data-act="persp-card" data-i="' + idx + '" type="button">' + esc(card.text) + '</button>';
      }).join('');

      var cols = j1.groups.map(function (grp, gi) {
        var placed = g.cardOrder.filter(function (idx) { return g.placed[idx] && g.cards[idx].group === gi; });
        return '<div class="hist-classify-col' + (g.selected != null ? ' targetable' : '') + '" data-act="persp-cat" data-g="' + gi + '" role="button" tabindex="0">' +
          '<div class="hist-classify-col-head"><span class="hist-cat-icon">' + esc(grp.icon || '👀') + '</span>' + esc(grp.name) + '</div>' +
          '<div class="hist-classify-col-cards">' + placed.map(function (idx) {
            return '<div class="hist-classify-placed">' + esc(g.cards[idx].text) + '</div>';
          }).join('') + '</div>' +
        '</div>';
      }).join('');

      app.innerHTML = gamePanel(
        '👀 ' + (j1.title || 'Reconoce la mirada'),
        esc(j1.prompt || 'Identifica qué enfatiza cada mirada.'),
        '<div class="hist-notice info" style="margin-bottom:14px"><span class="hist-notice-icon">🤝</span><div><strong>Sin ganador</strong>' + esc(j1.note || 'No hay una mirada ganadora: se trata de reconocer interpretaciones.') + '</div></div>' +
        '<div class="hist-classify-pool">' + (pool || '<span class="hist-hint">Todo clasificado. Revisa el resultado.</span>') + '</div>' +
        '<div class="hist-classify-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">' + cols + '</div>',
        hud(g)
      );
    }

    /* ---------------- J2 ---------------- */

    function renderJ2() {
      if (theme.j2 && theme.j2.pending) return renderPending('j2', theme.j2.pending);
      if (!state.game) state.game = initJ2();
      var g = state.game;
      if (!g) return;

      var rows = g.order.map(function (idx, pos) {
        var correct = g.check && g.check[idx] === true;
        var wrong = g.check && g.check[idx] === false;
        return '<div class="hist-order-row' + (correct ? ' correct' : '') + (wrong ? ' wrong' : '') + (g.selected === pos ? ' selected' : '') + '">' +
          '<div class="hist-order-num">' + (pos + 1) + '</div>' +
          '<div class="hist-order-text" data-act="order-select" data-i="' + pos + '">' + esc(theme.j2.items[idx]) + '</div>' +
          '<div class="hist-order-move">' +
            '<button data-act="order-up" data-i="' + pos + '" type="button" aria-label="Subir"' + (pos === 0 ? ' disabled' : '') + '>↑</button>' +
            '<button data-act="order-down" data-i="' + pos + '" type="button" aria-label="Bajar"' + (pos === g.order.length - 1 ? ' disabled' : '') + '>↓</button>' +
          '</div>' +
        '</div>';
      }).join('');

      app.innerHTML = gamePanel(
        '🔢 Ordena la secuencia',
        esc(theme.j2.prompt || 'Ordena los elementos correctamente.') +
          '<br><span class="hist-hint">Toca dos tarjetas para intercambiarlas o usa las flechas. El orden escrito en el contenido es el correcto.</span>',
        (theme.j2.adaptedFrom ? '<div class="hist-notice info" style="margin-bottom:14px"><span class="hist-notice-icon">🧩</span><div><strong>Actividad adaptada</strong>' + esc(theme.j2.adaptedFrom) + '</div></div>' : '') +
        '<div class="hist-order-list">' + rows + '</div>' +
        '<div class="hist-actions"><button class="hist-btn primary" data-act="order-check" type="button">Comprobar orden</button><button class="hist-btn ghost" data-act="order-reset" type="button">Volver a mezclar</button></div>',
        hud(g)
      );
    }

    function initJ2() {
      var n = theme.j2.items.length;
      var order;
      var tries = 0;
      do {
        order = shuffle(theme.j2.items.map(function (_, i) { return i; }));
        tries++;
      } while (tries < 12 && order.every(function (v, i) { return v === i; }));
      return {
        type: 'j2', order: order, selected: null, check: null,
        score: 0, done: 0, total: n, lives: RULES.lives, errors: 0
      };
    }

    /* ---------------- J3 ---------------- */

    function renderJ3() {
      if (theme.j3 && theme.j3.pending) return renderPending('j3', theme.j3.pending);
      if (!state.game) state.game = initJ3();
      var g = state.game;
      if (!g) return;

      var pool = g.pool.filter(function (idx) { return !g.placed[idx]; }).map(function (idx) {
        var card = g.cards[idx];
        return '<button class="hist-classify-chip' + (g.selected === idx ? ' selected' : '') + (g.flash === idx ? ' wrong' : '') + '" data-act="class-chip" data-i="' + idx + '" type="button">' + esc(card.text) + '</button>';
      }).join('');

      var cols = theme.j3.categories.map(function (cat, gi) {
        var placed = g.cards.filter(function (c, idx) {
          return c.group === gi && g.placed[idx];
        });
        return '<div class="hist-classify-col' + (g.selected != null ? ' targetable' : '') + '" data-act="class-cat" data-g="' + gi + '" role="button" tabindex="0">' +
          '<div class="hist-classify-col-head"><span class="hist-cat-icon">' + esc(cat.icon || '📌') + '</span>' + esc(cat.name) + '</div>' +
          '<div class="hist-classify-col-cards">' + placed.map(function (c) {
            return '<div class="hist-classify-placed">' + esc(c.text) + '</div>';
          }).join('') + '</div>' +
        '</div>';
      }).join('');

      app.innerHTML = gamePanel(
        '🗂️ Clasifica',
        esc(theme.j3.prompt || 'Selecciona una tarjeta y toca la categoría correcta.'),
        '<div class="hist-classify-pool">' + (pool || '<span class="hist-hint">Todas las tarjetas están clasificadas.</span>') + '</div>' +
        '<div class="hist-classify-grid">' + cols + '</div>',
        hud(g)
      );
    }

    function initJ3() {
      var cards = [];
      theme.j3.categories.forEach(function (cat, gi) {
        cat.cards.forEach(function (text) { cards.push({ text: text, group: gi }); });
      });
      return {
        type: 'j3', cards: cards,
        pool: shuffle(cards.map(function (_, i) { return i; })),
        placed: {}, selected: null, score: 0, done: 0, total: cards.length,
        lives: RULES.lives, errors: 0, flash: null
      };
    }

    /* ---------------- J4 ---------------- */

    function renderJ4() {
      if (theme.j4 && theme.j4.pending) return renderPending('j4', theme.j4.pending);
      if (!state.game) {
        return renderJ4Intro();
      }
      var g = state.game;
      if (g.finished) return;
      if (g.answered) return renderJ4Feedback(g);

      var t = g.turn;
      var turn = theme.j4.turns[t];
      var opts = g.optionOrder.map(function (type) {
        return '<button class="hist-option" data-act="j4-opt" data-type="' + type + '" type="button"><span class="hist-opt-type">' + type + '</span><span>' + esc(turn.options[type]) + '</span></button>';
      }).join('');

      app.innerHTML = '<div class="hist-panel">' +
        '<div class="hist-panel-head">' +
          '<div><h2>🧭 Decide: ' + esc(theme.title) + '</h2><p>' + esc(theme.j4.scenario || 'Toma tres decisiones usando lo que aprendiste.') + '</p></div>' +
          '<div class="hist-hud"><span class="hist-hud-pill">Turno <b>' + (t + 1) + '</b> de 3</span></div>' +
        '</div>' +
        (theme.j4.comprehensionNote ? '<div class="hist-notice danger" style="margin-bottom:14px"><span class="hist-notice-icon">🧑‍🏫</span><div><strong>Comprensión, no opinión</strong>' + esc(theme.j4.comprehensionNote) + '</div></div>' : '') +
        renderIndicators(g) +
        '<div class="hist-turn-progress">' + [0, 1, 2].map(function (i) {
          return '<span class="hist-turn-dot' + (i < t ? ' done' : i === t ? ' current' : '') + '"></span>';
        }).join('') + '</div>' +
        '<div class="hist-decision-card">' +
          '<span class="hist-turn-badge">Turno ' + (t + 1) + ' · Indicador: ' + esc(theme.j4.indicators[t]) + '</span>' +
          '<h3 class="hist-decision-prompt">' + esc(turn.prompt) + '</h3>' +
          '<div class="hist-options">' + opts + '</div>' +
          '<p class="hist-hint" style="margin-top:12px">O = +20 · P = +5 · R = −20. Las opciones están desordenadas. El «Porque» aparecerá después de elegir.</p>' +
        '</div>' +
      '</div>';
    }

    function renderJ4Intro() {
      app.innerHTML = '<div class="hist-panel">' +
        '<div class="hist-panel-head">' +
          '<div><h2>🧭 J4 Decide</h2><p>' + esc(theme.j4.scenario || 'Toma tres decisiones usando lo que aprendiste.') + '</p></div>' +
          '<span class="hist-hud-pill">3 turnos · 3 indicadores</span>' +
        '</div>' +
        (theme.j4.comprehensionNote ? '<div class="hist-notice danger" style="margin-bottom:14px"><span class="hist-notice-icon">🧑‍🏫</span><div><strong>Comprensión, no opinión</strong>' + esc(theme.j4.comprehensionNote) + '</div></div>' : '') +
        renderIndicators({ indicators: [50, 50, 50], turn: 0, answered: false }) +
        '<div class="hist-notice info"><span class="hist-notice-icon">🎮</span><div><strong>Cómo se juega</strong>Cada turno mueve principalmente un indicador. Las opciones O, P y R se desordenan en pantalla. Después de elegir verás el «Porque», sin importar la opción.</div></div>' +
        '<div class="hist-actions"><button class="hist-btn primary" data-act="j4-start" type="button">Comenzar decisiones →</button><button class="hist-btn ghost" data-act="review" type="button">📖 Ver fichas</button></div>' +
      '</div>';
    }

    function renderIndicators(g) {
      return '<div class="hist-indicators">' + theme.j4.indicators.map(function (name, i) {
        var v = g.indicators[i];
        var active = !g.answered && g.turn === i;
        return '<div class="hist-indicator' + (active ? ' active' : '') + '">' +
          '<div class="hist-ind-label"><span>' + esc(name) + '</span><b>' + v + '</b></div>' +
          '<div class="hist-ind-bar"><div class="hist-ind-fill ' + bandClass(v) + '" style="width:' + v + '%"></div></div>' +
        '</div>';
      }).join('') + '</div>';
    }

    function renderJ4Feedback(g) {
      var t = g.turn;
      var turn = theme.j4.turns[t];
      var chosen = g.choice;
      var delta = { O: 20, P: 5, R: -20 }[chosen];
      var cls = chosen === 'O' ? 'chosen-ok' : chosen === 'P' ? 'chosen-mid' : 'chosen-bad';
      var opts = g.optionOrder.map(function (type) {
        var selected = type === chosen;
        return '<button class="hist-option' + (selected ? ' ' + cls : '') + '" disabled type="button"><span class="hist-opt-type">' + type + '</span><span>' + esc(turn.options[type]) + '</span></button>';
      }).join('');

      app.innerHTML = '<div class="hist-panel">' +
        '<div class="hist-panel-head">' +
          '<div><h2>🧭 Decide: ' + esc(theme.title) + '</h2><p>' + esc(theme.j4.scenario || '') + '</p></div>' +
          '<div class="hist-hud"><span class="hist-hud-pill">Turno <b>' + (t + 1) + '</b> de 3</span></div>' +
        '</div>' +
        renderIndicators(g) +
        '<div class="hist-turn-progress">' + [0, 1, 2].map(function (i) {
          return '<span class="hist-turn-dot' + (i <= t ? ' done' : '') + '"></span>';
        }).join('') + '</div>' +
        '<div class="hist-decision-card">' +
          '<span class="hist-turn-badge">Turno ' + (t + 1) + ' · ' + esc(theme.j4.indicators[t]) + ' ' + (delta > 0 ? '+' : '') + delta + '</span>' +
          '<h3 class="hist-decision-prompt">' + esc(turn.prompt) + '</h3>' +
          '<div class="hist-options">' + opts + '</div>' +
          '<div class="hist-porque"><b>Porque:</b> ' + esc(turn.porque) + '</div>' +
          '<div class="hist-actions"><button class="hist-btn primary" data-act="j4-next" type="button">' + (t < 2 ? 'Siguiente turno →' : 'Ver resultado →') + '</button></div>' +
        '</div>' +
      '</div>';
    }

    function startJ4() {
      state.game = {
        indicators: [50, 50, 50], turn: 0, answered: false,
        optionOrder: shuffle(['O', 'P', 'R']), choice: null,
        history: [], finished: false
      };
      renderActivity();
    }

    function answerJ4(type) {
      var g = state.game;
      if (!g || g.answered) return;
      var delta = { O: 20, P: 5, R: -20 }[type];
      g.indicators[g.turn] = clamp(g.indicators[g.turn] + delta, 0, 100);
      g.choice = type;
      g.answered = true;
      g.history.push({ turn: g.turn, type: type, delta: delta, porque: theme.j4.turns[g.turn].porque });
      renderActivity();
    }

    function nextJ4() {
      var g = state.game;
      if (!g) return;
      if (g.turn < 2) {
        g.turn++;
        g.answered = false;
        g.choice = null;
        g.optionOrder = shuffle(['O', 'P', 'R']);
        renderActivity();
        return;
      }
      var avg = Math.round((g.indicators[0] + g.indicators[1] + g.indicators[2]) / 3);
      var stars = avg >= 68 ? 3 : avg >= 60 ? 2 : 1;
      var score = g.indicators.reduce(function (a, b) { return a + b; }, 0);
      g.finished = true;
      startFinalRound({
        activity: 'j4', stars: stars, score: score, errors: 0,
        indicators: g.indicators,
        closing: theme.j4.closing,
        note: theme.j4.comprehensionNote || null
      });
    }

    /* ---------------- Preguntas + ronda final ---------------- */

    function initPreguntas() {
      var items = buildQuestionSet(10);
      if (!items.length) return null;
      return {
        type: 'preguntas', items: items,
        index: 0, answered: false, picked: null,
        score: 0, errors: 0, lives: RULES.lives, done: 0, total: items.length
      };
    }

    function renderPreguntas() {
      if (!questionsFor(theme.id).length) {
        return renderPending('preguntas', {
          ref: 'Banco de preguntas del tema',
          note: 'Este tema aún no tiene un banco de preguntas asociado.'
        });
      }
      if (!state.game || state.game.type !== 'preguntas') state.game = initPreguntas();
      var g = state.game;
      if (!g) return;

      var item = g.items[g.index];
      if (!item) return;

      var options = item.options.map(function (opt, oi) {
        var cls = '';
        if (g.answered) {
          if (opt.ok) cls = ' q-ok';
          else if (g.picked === oi) cls = ' q-bad';
        }
        return '<button class="hist-option' + cls + '" data-act="q-opt" data-i="' + oi + '" type="button"' + (g.answered ? ' disabled' : '') + '>' +
          '<span class="hist-opt-type">' + String.fromCharCode(65 + oi) + '</span><span>' + esc(opt.text) + '</span></button>';
      }).join('');

      var feedback = '';
      if (g.answered) {
        var ok = !!(item.options[g.picked] && item.options[g.picked].ok);
        feedback = questionFeedback(item, g.picked, ok) +
          '<div class="hist-actions"><button class="hist-btn primary" data-act="q-next" type="button">' +
          (g.index < g.total - 1 && g.lives > 0 ? 'Siguiente pregunta →' : 'Ver resultado →') + '</button></div>';
      }

      app.innerHTML = '<div class="hist-panel">' +
        '<div class="hist-panel-head">' +
          '<div><h2>❓ Modo Preguntas</h2><p>' + esc(theme.title) + ': 10 preguntas al azar. La explicación aparece al acertar y al fallar.</p></div>' +
          '<div class="hist-hud">' +
            '<span class="hist-hud-pill">Pregunta <b>' + (g.index + 1) + '</b>/' + g.total + '</span>' +
            '<span class="hist-hud-pill">⭐ <b>' + g.score + '</b> pts</span>' +
            '<span class="hist-hud-pill"><span class="hist-hearts">' + heartsHTML(g.lives) + '</span></span>' +
          '</div>' +
        '</div>' +
        '<div class="hist-q-card">' +
          '<span class="hist-turn-badge">Pregunta ' + (g.index + 1) + ' de ' + g.total + '</span>' +
          '<h3 class="hist-q-text">' + esc(item.q) + '</h3>' +
          '<div class="hist-options">' + options + '</div>' +
          feedback +
        '</div>' +
      '</div>';
    }

    function answerQuestionGame(oi) {
      var g = state.game;
      if (!g || g.type !== 'preguntas' || g.answered) return;
      var item = g.items[g.index];
      var opt = item && item.options[oi];
      if (!opt) return;
      g.picked = oi;
      g.answered = true;
      g.done = g.index + 1;
      if (opt.ok) g.score += RULES.pointsPerHit;
      else { g.errors++; g.lives--; }
      renderPreguntas();
    }

    function nextQuestionGame() {
      var g = state.game;
      if (!g || g.type !== 'preguntas' || !g.answered) return;
      if (g.lives <= 0) return finishFail('preguntas', g);
      if (g.index < g.total - 1) {
        g.index++;
        g.answered = false;
        g.picked = null;
        renderPreguntas();
        return;
      }
      var stars = g.errors === 0 ? 3 : g.errors <= 2 ? 2 : 1;
      var score = g.score + (g.errors === 0 ? RULES.perfectBonus : 0);
      completeActivity('preguntas', { stars: stars, score: score, errors: g.errors });
      state.result = {
        activity: 'preguntas', success: true, stars: stars, score: score, errors: g.errors,
        questionsTotal: g.total,
        note: 'El Modo Preguntas es práctica extra: suma puntos al tema, pero no cambia sus estrellas.'
      };
      renderChrome();
      renderActivity();
      if (stars === 3) confetti();
    }

    function startFinalRound(payload) {
      var items = buildQuestionSet(3);
      if (!items.length) return finishResult(payload);
      completeActivity(payload.activity, {
        stars: payload.stars,
        score: payload.score,
        errors: payload.errors,
        indicators: payload.indicators
      });
      payload.finalRoundSaved = true;
      state.finalRound = {
        items: items, index: 0, answered: false, picked: null,
        score: 0, errors: 0, correct: 0, lives: RULES.lives,
        done: 0, total: items.length, payload: payload
      };
      state.result = null;
      renderChrome();
      renderActivity();
    }

    function renderFinalRound() {
      var r = state.finalRound;
      if (!r) return;
      var item = r.items[r.index];
      if (!item) return;

      var options = item.options.map(function (opt, oi) {
        var cls = '';
        if (r.answered) {
          if (opt.ok) cls = ' q-ok';
          else if (r.picked === oi) cls = ' q-bad';
        }
        return '<button class="hist-option' + cls + '" data-act="round-opt" data-i="' + oi + '" type="button"' + (r.answered ? ' disabled' : '') + '>' +
          '<span class="hist-opt-type">' + String.fromCharCode(65 + oi) + '</span><span>' + esc(opt.text) + '</span></button>';
      }).join('');

      var feedback = '';
      if (r.answered) {
        var ok = !!(item.options[r.picked] && item.options[r.picked].ok);
        feedback = questionFeedback(item, r.picked, ok) +
          '<div class="hist-actions"><button class="hist-btn primary" data-act="round-next" type="button">' +
          (r.index < r.total - 1 ? 'Siguiente pregunta →' : 'Ver resultado del juego →') + '</button></div>';
      }

      app.innerHTML = '<div class="hist-panel">' +
        '<div class="hist-panel-head">' +
          '<div><h2>🎯 Ronda final</h2><p>' + esc(theme.title) + ': ' + r.total + ' preguntas al azar para cerrar el juego. No se repiten hasta que veas todas.</p></div>' +
          '<div class="hist-hud">' +
            '<span class="hist-hud-pill">Pregunta <b>' + (r.index + 1) + '</b>/' + r.total + '</span>' +
            '<span class="hist-hud-pill">⭐ <b>' + r.score + '</b> pts</span>' +
            '<span class="hist-hud-pill"><span class="hist-hearts">' + heartsHTML(r.lives) + '</span></span>' +
          '</div>' +
        '</div>' +
        '<div class="hist-q-card">' +
          '<span class="hist-turn-badge">Ronda final · Pregunta ' + (r.index + 1) + ' de ' + r.total + '</span>' +
          '<h3 class="hist-q-text">' + esc(item.q) + '</h3>' +
          '<div class="hist-options">' + options + '</div>' +
          feedback +
        '</div>' +
      '</div>';
    }

    function answerRound(oi) {
      var r = state.finalRound;
      if (!r || r.answered) return;
      var item = r.items[r.index];
      var opt = item && item.options[oi];
      if (!opt) return;
      r.picked = oi;
      r.answered = true;
      r.done = r.index + 1;
      if (opt.ok) {
        r.score += RULES.pointsPerHit;
        r.correct++;
      } else {
        r.errors++;
        if (r.lives > 0) r.lives--;
      }
      renderFinalRound();
    }

    function nextRound() {
      var r = state.finalRound;
      if (!r || !r.answered) return;
      if (r.index < r.total - 1) {
        r.index++;
        r.answered = false;
        r.picked = null;
        renderFinalRound();
        return;
      }
      var payload = r.payload;
      payload.score += r.score;
      payload.finalRound = { correct: r.correct, total: r.total, score: r.score };
      state.finalRound = null;
      finishResult(payload);
    }

    function finishResult(payload) {
      completeActivity(payload.activity, {
        stars: payload.stars,
        score: payload.score,
        errors: payload.errors,
        indicators: payload.indicators
      }, { noAttempt: !!payload.finalRoundSaved });
      state.result = {
        activity: payload.activity,
        success: true,
        stars: payload.stars,
        score: payload.score,
        errors: payload.errors,
        indicators: payload.indicators || null,
        closing: payload.closing || null,
        note: payload.note || null,
        finalRound: payload.finalRound || null
      };
      renderChrome();
      renderActivity();
      if (payload.stars === 3) confetti();
    }



    function renderPending(act, pending) {
      app.innerHTML = '<div class="hist-panel">' +
        '<div class="hist-panel-head"><div><h2>⏳ Contenido pendiente</h2><p>' + esc(activityLabel(theme, act)) + ' de este tema remite a un archivo que no está en el repositorio.</p></div></div>' +
        '<div class="hist-pending">' +
          '<div class="hist-pending-emoji">📭</div>' +
          '<h3>Referencia: <code>' + esc(pending.ref) + '</code></h3>' +
          '<p>' + esc(pending.note) + '</p>' +
          '<p class="hist-hint">No se inventó contenido externo. Las demás actividades del tema sí están disponibles.</p>' +
          '<div class="hist-actions" style="justify-content:center">' +
            '<button class="hist-btn" data-act="review" type="button">📖 Repasar fichas</button>' +
            '<button class="hist-btn primary" data-act="go" data-target="logro" type="button">Ver estado del tema →</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }

    /* ---------------- Logro ---------------- */

    function renderLogro() {
      var p = progress();
      var st = themeStats(theme, p);
      if (!st.complete) {
        var missing = availableActivities(theme).filter(function (a) {
          return a.id !== 'logro' && !isDone(theme, p, a.id);
        });
        app.innerHTML = '<div class="hist-panel">' +
          '<div class="hist-panel-head"><div><h2>🏆 Logro del tema</h2><p>Completa las actividades disponibles para desbloquear el mensaje final.</p></div><span class="hist-hud-pill">' + st.done + '/' + st.total + '</span></div>' +
          '<div class="hist-pending" style="background:rgba(15,118,110,.06);border-color:var(--hist-line)">' +
            '<div class="hist-pending-emoji">🔒</div>' +
            '<h3>Te falta completar:</h3>' +
            '<p>' + missing.map(function (a) { return esc(activityLabel(theme, a.id)); }).join(' · ') + '</p>' +
            '<div class="hist-actions" style="justify-content:center">' +
              missing.map(function (a) {
                return '<button class="hist-btn primary" data-act="go" data-target="' + a.id + '" type="button">Ir a ' + esc(activityLabel(theme, a.id)) + ' →</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          (DATA.refsByTheme[theme.id] ? '<div class="hist-notice info" style="margin-top:14px"><span class="hist-notice-icon">📌</span><div><strong>Actividades pendientes por archivos faltantes</strong>' + DATA.refsByTheme[theme.id].map(function (r) { return r.act + ': ' + esc(r.ref); }).join(' · ') + '</div></div>' : '') +
        '</div>';
        return;
      }

      st = awardThemeIfNeeded();
      renderChrome();
      var games = gameActivities(theme);
      app.innerHTML = '<div class="hist-panel"><div class="hist-result">' +
        '<div class="hist-result-emoji">🏆</div>' +
        '<h2>' + esc(theme.logro) + '</h2>' +
        '<p>Completaste todas las actividades disponibles de <strong>' + esc(theme.title) + '</strong>.</p>' +
        '<div class="hist-result-stars">' + starsHTML(st.stars, st.maxStars) + '</div>' +
        '<div class="hist-result-stats">' +
          '<span class="hist-stat-pill">⭐ <strong>' + st.stars + '/' + st.maxStars + '</strong> estrellas</span>' +
          '<span class="hist-stat-pill">🏅 <strong>' + st.score + '</strong> puntos</span>' +
          '<span class="hist-stat-pill">📚 <strong>' + st.done + '/' + st.total + '</strong> actividades</span>' +
        '</div>' +
        (DATA.refsByTheme[theme.id] ? '<div class="hist-notice info" style="text-align:left;margin-top:16px"><span class="hist-notice-icon">📌</span><div><strong>Este logro se obtuvo con actividades pendientes</strong>' + DATA.refsByTheme[theme.id].map(function (r) { return r.act + ': ' + esc(r.ref); }).join(' · ') + '</div></div>' : '') +
        '<div class="hist-actions" style="justify-content:center">' +
          games.map(function (id) {
            return '<button class="hist-btn ghost" data-act="go" data-target="' + id + '" type="button">' + activityIcon(theme, id) + ' Repetir · ' + activityLabel(theme, id) + '</button>';
          }).join('') +
          '<a class="hist-btn primary" href="index.html?grado=' + encodeURIComponent(theme.grade) + '">Volver a Historia →</a>' +
        '</div>' +
      '</div></div>';
    }

    /* ---------------- activity router ---------------- */

    function renderActivity() {
      if (state.finalRound) {
        app.innerHTML = '';
        return renderFinalRound();
      }
      if (state.result) {
        app.innerHTML = resultPanel(state.result);
        return;
      }
      if (state.activity === 'aprende') return renderLearn();
      if (state.activity === 'j1') return renderJ1();
      if (state.activity === 'j2') return renderJ2();
      if (state.activity === 'j3') return renderJ3();
      if (state.activity === 'j4') return renderJ4();
      if (state.activity === 'preguntas') return renderPreguntas();
      if (state.activity === 'logro') return renderLogro();
      renderLearn();
    }

    /* ---------------- event delegation ---------------- */

    document.addEventListener('click', function (ev) {
      var el = ev.target.closest('[data-act]');
      if (!el) return;
      var act = el.getAttribute('data-act');
      var g = state.game;

      if (act === 'close-review') {
        ev.preventDefault();
        closeReview();
        return;
      }
      if (ev.target.id === 'histReview') {
        closeReview();
        return;
      }

      if (act === 'go') {
        ev.preventDefault();
        go(el.getAttribute('data-target'));
        return;
      }
      if (act === 'retry') {
        ev.preventDefault();
        state.result = null;
        state.finalRound = null;
        state.game = null;
        state.activity = el.getAttribute('data-target') || state.activity;
        renderChrome();
        renderActivity();
        return;
      }
      if (act === 'review') {
        ev.preventDefault();
        openReview();
        return;
      }
      if (act === 'mark-learn') {
        var all = loadProgress();
        var tp = themeProgress(themeId, all);
        tp.aprende = { done: true, completedAt: new Date().toISOString() };
        saveProgress(all);
        renderChrome();
        go('j1');
        return;
      }

      /* ---- J1 pairs ---- */
      if (act === 'pair-term') {
        if (!g || g.type !== 'pairs') return;
        var ti = Number(el.getAttribute('data-i'));
        if (g.matched[ti]) return;
        g.selected = g.selected === ti ? null : ti;
        g.flash = null;
        renderPairs(g);
        return;
      }
      if (act === 'pair-def') {
        if (!g || g.type !== 'pairs') return;
        var di = Number(el.getAttribute('data-i'));
        if (g.usedDefs[di]) return;
        if (g.selected == null) { toast('Primero elige un concepto de la columna izquierda.'); return; }
        var item = theme.j1.items[g.selected];
        if (item.def === theme.j1.items[di].def) {
          g.matched[g.selected] = true;
          g.usedDefs[di] = true;
          g.selected = null;
          g.score += RULES.pointsPerHit;
          g.done++;
          renderPairs(g);
          updateHudOnly(g);
          if (g.done >= g.total) return finishJ1(g);
        } else {
          g.errors++;
          g.lives--;
          g.flash = { term: g.selected, def: di };
          g.selected = null;
          renderPairs(g);
          if (g.lives <= 0) return finishFail('j1', g);
          setTimeout(function () {
            if (!state.game || state.game !== g) return;
            g.flash = null;
            renderPairs(g);
            openReview('Ese par no corresponde. Repasa las fichas y vuelve a intentarlo.');
          }, 480);
        }
        return;
      }

      /* ---- J1 map ---- */
      if (act === 'map-item') {
        if (!g || g.type !== 'map') return;
        var mi = Number(el.getAttribute('data-i'));
        if (g.placed[mi]) return;
        g.selected = g.selected === mi ? null : mi;
        g.flash = null;
        renderMap(g);
        return;
      }
      if (act === 'map-pin') {
        if (!g || g.type !== 'map') return;
        var pi = Number(el.getAttribute('data-i'));
        if (g.placed[pi]) return;
        if (g.selected == null) { toast('Primero selecciona un elemento para ubicar.'); return; }
        if (g.selected === pi) {
          g.placed[pi] = true;
          g.selected = null;
          g.score += RULES.pointsPerHit;
          g.done++;
          renderMap(g);
          if (g.done >= g.total) return finishJ1(g);
        } else {
          g.errors++;
          g.lives--;
          g.flash = pi;
          renderMap(g);
          if (g.lives <= 0) return finishFail('j1', g);
          setTimeout(function () {
            if (!state.game || state.game !== g) return;
            g.flash = null;
            renderMap(g);
            openReview('Ese lugar no corresponde. Repasa las fichas y vuelve a intentarlo.');
          }, 480);
        }
        return;
      }

      /* ---- J1 perspectives ---- */
      if (act === 'persp-card') {
        if (!g || g.type !== 'perspectives') return;
        var ci = Number(el.getAttribute('data-i'));
        if (g.placed[ci]) return;
        g.selected = g.selected === ci ? null : ci;
        g.flash = null;
        renderPerspectives(g);
        return;
      }
      if (act === 'persp-cat') {
        if (!g || g.type !== 'perspectives') return;
        if (g.selected == null) { toast('Primero selecciona una interpretación.'); return; }
        var gi = Number(el.getAttribute('data-g'));
        var card = g.cards[g.selected];
        if (card.group === gi) {
          g.placed[g.selected] = true;
          g.selected = null;
          g.score += RULES.pointsPerHit;
          g.done++;
          renderPerspectives(g);
          if (g.done >= g.total) return finishJ1(g);
        } else {
          g.errors++;
          g.lives--;
          g.flash = g.selected;
          g.selected = null;
          renderPerspectives(g);
          if (g.lives <= 0) return finishFail('j1', g);
          setTimeout(function () {
            if (!state.game || state.game !== g) return;
            g.flash = null;
            renderPerspectives(g);
            openReview('Esa interpretación pertenece a la otra mirada. Repasa las fichas y vuelve a intentarlo.');
          }, 480);
        }
        return;
      }

      /* ---- J2 ---- */
      if (act === 'order-select') {
        if (!g || g.type !== 'j2') return;
        var oi = Number(el.getAttribute('data-i'));
        if (g.selected == null) {
          g.selected = oi;
        } else if (g.selected === oi) {
          g.selected = null;
        } else {
          var tmp = g.order[g.selected];
          g.order[g.selected] = g.order[oi];
          g.order[oi] = tmp;
          g.selected = null;
          g.check = null;
        }
        renderJ2();
        return;
      }
      if (act === 'order-up' || act === 'order-down') {
        if (!g || g.type !== 'j2') return;
        var pos = Number(el.getAttribute('data-i'));
        var to = act === 'order-up' ? pos - 1 : pos + 1;
        if (to < 0 || to >= g.order.length) return;
        var tmp2 = g.order[pos];
        g.order[pos] = g.order[to];
        g.order[to] = tmp2;
        g.selected = null;
        g.check = null;
        renderJ2();
        return;
      }
      if (act === 'order-reset') {
        if (!g || g.type !== 'j2') return;
        state.game = initJ2();
        renderJ2();
        return;
      }
      if (act === 'order-check') {
        if (!g || g.type !== 'j2') return;
        g.check = {};
        var allOk = true;
        g.order.forEach(function (val, i) {
          g.check[val] = (val === i);
          if (val !== i) allOk = false;
        });
        if (allOk) {
          g.score = Math.max(30, g.total * RULES.pointsPerHit - g.errors * RULES.pointsPerHit);
          g.done = g.total;
          renderJ2();
          return finishJ2(g);
        }
        g.errors++;
        g.lives--;
        renderJ2();
        if (g.lives <= 0) return finishFail('j2', g);
        setTimeout(function () {
          if (!state.game || state.game !== g) return;
          openReview('El orden aún no es correcto. Las filas verdes ya están en su lugar. Repasa las fichas y vuelve a intentarlo.');
        }, 500);
        return;
      }

      /* ---- J3 ---- */
      if (act === 'class-chip') {
        if (!g || g.type !== 'j3') return;
        var ki = Number(el.getAttribute('data-i'));
        if (g.placed[ki]) return;
        g.selected = g.selected === ki ? null : ki;
        g.flash = null;
        renderJ3();
        return;
      }
      if (act === 'class-cat') {
        if (!g || g.type !== 'j3') return;
        if (g.selected == null) { toast('Primero selecciona una tarjeta.'); return; }
        var cgi = Number(el.getAttribute('data-g'));
        var kcard = g.cards[g.selected];
        if (kcard.group === cgi) {
          g.placed[g.selected] = true;
          g.selected = null;
          g.score += RULES.pointsPerHit;
          g.done++;
          renderJ3();
          if (g.done >= g.total) return finishJ3(g);
        } else {
          g.errors++;
          g.lives--;
          g.flash = g.selected;
          g.selected = null;
          renderJ3();
          if (g.lives <= 0) return finishFail('j3', g);
          setTimeout(function () {
            if (!state.game || state.game !== g) return;
            g.flash = null;
            renderJ3();
            openReview('Esa tarjeta pertenece a otra categoría. Repasa las fichas y vuelve a intentarlo.');
          }, 480);
        }
        return;
      }

      /* ---- J4 ---- */
      if (act === 'j4-start') {
        ev.preventDefault();
        startJ4();
        return;
      }
      if (act === 'j4-opt') {
        ev.preventDefault();
        answerJ4(el.getAttribute('data-type'));
        return;
      }
      if (act === 'j4-next') {
        ev.preventDefault();
        nextJ4();
        return;
      }

      /* ---- Preguntas ---- */
      if (act === 'q-opt') {
        ev.preventDefault();
        answerQuestionGame(Number(el.getAttribute('data-i')));
        return;
      }
      if (act === 'q-next') {
        ev.preventDefault();
        nextQuestionGame();
        return;
      }

      /* ---- Ronda final ---- */
      if (act === 'round-opt') {
        ev.preventDefault();
        answerRound(Number(el.getAttribute('data-i')));
        return;
      }
      if (act === 'round-next') {
        ev.preventDefault();
        nextRound();
        return;
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeReview();
      if (ev.key === 'Enter' || ev.key === ' ') {
        var el = ev.target.closest && ev.target.closest('[data-act="persp-cat"], [data-act="class-cat"]');
        if (el) {
          ev.preventDefault();
          el.click();
        }
      }
    });

    document.addEventListener('click', function (ev) {
      if (ev.target && ev.target.id === 'histReview') closeReview();
    });

    /* ---------------- finish helpers ---------------- */

    function updateHudOnly(g) {
      var hudEl = document.querySelector('.hist-hud');
      if (hudEl) hudEl.outerHTML = hud(g);
    }

    function finishJ1(g) {
      var stars = g.errors === 0 ? 3 : g.errors <= 2 ? 2 : 1;
      var score = g.score + (g.errors === 0 ? RULES.perfectBonus : 0);
      startFinalRound({ activity: 'j1', stars: stars, score: score, errors: g.errors });
    }

    function finishJ2(g) {
      var stars = g.errors === 0 ? 3 : g.errors <= 2 ? 2 : 1;
      var score = g.score + (g.errors === 0 ? RULES.perfectBonus : 0);
      startFinalRound({ activity: 'j2', stars: stars, score: score, errors: g.errors });
    }

    function finishJ3(g) {
      var stars = g.errors === 0 ? 3 : g.errors <= 2 ? 2 : 1;
      var score = g.score + (g.errors === 0 ? RULES.perfectBonus : 0);
      startFinalRound({ activity: 'j3', stars: stars, score: score, errors: g.errors });
    }

    function finishFail(activity, g) {
      state.result = {
        activity: activity, success: false, stars: 0,
        score: g.score, errors: g.errors
      };
      renderChrome();
      renderActivity();
    }

    /* ---------------- init ---------------- */

    renderChrome();
    renderActivity();
  }

  /* ---------------- exports ---------------- */

  var H = {
    data: DATA,
    esc: esc,
    shuffle: shuffle,
    accent: accent,
    user: user,
    isDemo: isDemo,
    session: session,
    loadProgress: loadProgress,
    saveProgress: saveProgress,
    themeProgress: themeProgress,
    availableActivities: availableActivities,
    gameActivities: gameActivities,
    isDone: isDone,
    isThemeComplete: isThemeComplete,
    themeStats: themeStats,
    starsHTML: starsHTML,
    activityLabel: activityLabel,
    activityIcon: activityIcon,
    nextActivity: nextActivity,
    progressDots: progressDots,
    renderThemeCard: renderThemeCard,
    rules: RULES
  };

  window.RKHistoria = H;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootThemePage);
  } else {
    bootThemePage();
  }
})();
