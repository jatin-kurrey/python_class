/* ============================================================
   PyHero — Platform Engine v3 (Multi-Course)
   Courses: python (90d), webdev (30d), java (30d), cpp (30d), sql (20d)
   Theme · Search · Progress · Catalog · Roadmap · Dashboard · Quiz · Certificate
   ============================================================ */
(function () {
  'use strict';

  /* ---------- tiny helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function toast(msg, ms) {
    var t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove('show'); }, ms || 2600);
  }

  /* ---------- course helpers ---------- */
  function courseFromPath() {
    var m = location.pathname.match(/\/lessons\/([a-z]+)\//);
    return m && COURSES[m[1]] ? m[1] : null;
  }
  function currentCourse() {
    var fromPath = courseFromPath();
    if (fromPath) return fromPath;
    var q = new URLSearchParams(location.search).get('c');
    if (q && COURSES[q]) return q;
    return 'python';
  }
  function courseLessons(cid) {
    var out = [];
    COURSES[cid].phases.forEach(function (ph) { ph.lessons.forEach(function (l) { out.push(l); }); });
    return out;
  }
  function lessonHref(cid, l) { return 'lessons/' + cid + '/' + l.file; }
  function checkKey(cid, n, id) { return (cid === 'python' ? 'd' + n : cid + '-d' + n) + '-' + id; }

  /* ---------- theme ---------- */
  function initTheme() {
    var saved = LS.get('pyhero-theme', 'light');
    document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
    var btn = $('#theme-toggle');
    var paint = function () {
      if (btn) btn.textContent = document.documentElement.getAttribute('data-theme') === 'light' ? '☾' : '☀';
    };
    paint();
    if (btn) {
      btn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', cur);
        LS.set('pyhero-theme', cur);
        paint();
      });
    } else if ($('.nav')) {
      btn = document.createElement('button');
      btn.className = 'theme-toggle'; btn.id = 'theme-toggle';
      btn.title = 'Theme badlo'; btn.setAttribute('aria-label', 'Toggle theme');
      $('.nav').appendChild(btn);
      paint();
      btn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', cur);
        LS.set('pyhero-theme', cur);
        btn.textContent = cur === 'light' ? '☾' : '☀';
      });
    }
  }

  /* ---------- progress store ---------- */
  var PROGRESS_KEY = 'pyhero-progress-v1';
  function loadProgress() {
    try { return JSON.parse(LS.get(PROGRESS_KEY, null)) || { days: {}, checks: {}, quizzes: {}, name: '' }; }
    catch (e) { return { days: {}, checks: {}, quizzes: {}, name: '' }; }
  }
  function saveProgress(p) { LS.set(PROGRESS_KEY, JSON.stringify(p)); }
  function dayKey(cid, n) { return cid === 'python' ? String(n) : cid + ':' + n; }
  function dayComplete(cid, n) { var p = loadProgress(); return !!p.days[dayKey(cid, n)]; }
  function setDayComplete(cid, n, done) {
    var p = loadProgress();
    if (done) p.days[dayKey(cid, n)] = Date.now(); else delete p.days[dayKey(cid, n)];
    saveProgress(p);
  }
  function checksDoneFor(cid) {
    var p = loadProgress(), n = 0, k;
    var prefix = cid === 'python' ? 'd' : cid + '-d';
    for (k in p.checks) if (p.checks[k] === 1 && k.indexOf(prefix) === 0) n++;
    return n;
  }
  function quizzesPassedFor(cid) {
    var p = loadProgress(), n = 0;
    if (typeof QUIZZES !== 'undefined') {
      QUIZZES.forEach(function (q) {
        if (q.course !== cid) return;
        if ((p.quizzes[q.id] || 0) >= Math.ceil(q.questions.length * 0.6)) n++;
      });
    }
    return n;
  }
  function courseProgressPct(cid) {
    var ls = courseLessons(cid), done = 0;
    ls.forEach(function (l) { if (dayComplete(cid, l.n)) done++; });
    return { done: done, total: ls.length, pct: Math.round(done / ls.length * 100) };
  }

  /* ---------- animated counters (index) ---------- */
  function initCounters() {
    var els = $$('[data-count]');
    if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, target = parseInt(el.getAttribute('data-count'), 10), cur = 0;
        var step = Math.max(1, Math.round(target / 40));
        var iv = setInterval(function () {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(iv); }
          el.textContent = cur + (cur >= target && target > 1 ? '+' : '');
        }, 30);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- course catalog (index.html) ---------- */
  function renderCatalog() {
    var grid = $('#course-grid');
    if (!grid || typeof COURSES === 'undefined') return;
    grid.innerHTML = Object.keys(COURSES).map(function (cid) {
      var c = COURSES[cid];
      var pr = courseProgressPct(cid);
      var live = pr.done > 0;
      return '<a class="course-card" href="course.html?c=' + cid + '" style="--cc:' + c.color + '">' +
        '<div class="course-head"><span class="course-icon">' + c.icon + '</span>' +
        '<span class="badge' + (pr.pct === 100 ? ' green' : '') + '">' + (pr.pct === 100 ? 'Complete' : pr.done > 0 ? pr.pct + '% done' : 'Start here') + '</span></div>' +
        '<h3>' + esc(c.label) + ' Course</h3>' +
        '<p class="muted small">' + esc(c.desc) + '</p>' +
        '<div class="course-meta"><span>' + c.total + ' Days</span><span>' + c.phases.length + ' Phases</span><span>' + (live ? pr.done + ' done' : 'Free') + '</span></div>' +
        '<div class="progress-bar"><div style="width:' + pr.pct + '%"></div></div>' +
        '<span class="course-cta">Open course →</span>' +
        '</a>';
    }).join('');
  }

  /* ---------- course roadmap (course.html) ---------- */
  function renderRoadmap() {
    var grid = $('#roadmap-grid');
    if (!grid || typeof COURSES === 'undefined') return;
    var cid = currentCourse();
    var c = COURSES[cid];
    document.title = c.label + ' Course — ' + c.total + ' Days | PyHero';
    var title = $('#course-title'); if (title) title.innerHTML = c.icon + ' ' + esc(c.label) + ' Course — <span class="grad">' + c.total + ' Din</span>';
    var sub = $('#course-sub'); if (sub) sub.textContent = c.tagline + ' · ' + c.phases.length + ' phases · step-by-step Hinglish lessons';
    var heroKicker = $('#course-kicker'); if (heroKicker) heroKicker.textContent = c.label.toUpperCase() + ' COURSE · HINGLISH MEDIUM · 100% FREE';

    var html = '';
    c.phases.forEach(function (ph) {
      html += '<div class="phase-head">' + esc(ph.name) + ' <span>' + esc(ph.tag) + '</span></div>';
      ph.lessons.forEach(function (l) {
        var done = dayComplete(cid, l.n);
        var ready = l.exists;
        var cls = done ? ' done' : ready ? '' : ' locked';
        var status = done ? 'Completed — revise karo' : ready ? 'Start lesson' : 'Coming soon';
        var href = ready ? lessonHref(cid, l) : 'javascript:void(0)';
        var tag = ready ? '' : ' style="opacity:.55;cursor:not-allowed"';
        html += '<a class="day-card' + cls + '" href="' + href + '"' + tag + '>' +
          '<div class="num">' + esc(l.num) + '</div>' +
          '<h3>' + esc(l.title) + '</h3>' +
          '<p>' + esc(l.desc) + '</p>' +
          '<span class="status' + (ready ? '' : ' locked') + '">' + status + '</span>' +
          '</a>';
      });
    });
    grid.innerHTML = html;

    // course switcher pills
    var pills = $('#course-pills');
    if (pills) {
      pills.innerHTML = Object.keys(COURSES).map(function (k) {
        return '<a class="pill-link' + (k === cid ? ' active' : '') + '" href="course.html?c=' + k + '">' + COURSES[k].icon + ' ' + COURSES[k].label + '</a>';
      }).join('');
    }
  }

  /* ---------- search ---------- */
  function initSearch() {
    var overlay = $('#search-overlay');
    if (!overlay) return;
    var input = $('#search-input'), results = $('#search-results');
    var openBtn = $('#search-open');
    var hl = -1, items = [];

    function open() {
      overlay.classList.add('open');
      input.value = ''; render('');
      setTimeout(function () { input.focus(); }, 30);
    }
    function close() { overlay.classList.remove('open'); hl = -1; }
    function render(q) {
      if (typeof SEARCH_INDEX === 'undefined') { results.innerHTML = '<div class="search-hint">Index load nahi hua…</div>'; return; }
      q = q.trim().toLowerCase();
      var hits;
      if (!q) {
        hits = SEARCH_INDEX.slice(0, 8);
      } else {
        hits = SEARCH_INDEX.map(function (d) {
          var t = d.t.toLowerCase(), x = d.x.toLowerCase();
          var score = 0;
          if (t.indexOf(q) !== -1) score += 100;
          q.split(/\s+/).forEach(function (w) {
            if (t.indexOf(w) !== -1) score += 20;
            if (x.indexOf(w) !== -1) score += 4;
          });
          return { d: d, s: score };
        }).filter(function (r) { return r.s > 0; })
          .sort(function (a, b) { return b.s - a.s; })
          .slice(0, 10).map(function (r) { return r.d; });
      }
      items = hits;
      hl = hits.length ? 0 : -1;
      results.innerHTML = hits.length ? hits.map(function (d, i) {
        var snippet = d.x.replace(/\s+/g, ' ').substr(0, 110);
        var label = COURSES[d.c] ? COURSES[d.c].label : d.c;
        return '<a class="search-result' + (i === 0 ? ' hl' : '') + '" href="lessons/' + d.c + '/day' + d.n + '.html" data-i="' + i + '">' +
          '<b>[' + label + '] Day ' + d.n + ' — ' + esc(d.t) + '</b><span>' + esc(snippet) + '…</span></a>';
      }).join('') : '<div class="search-hint">Kuch nahi mila — dusre keywords try karo (e.g. "loop", "join", "pointer")</div>';
    }

    document.addEventListener('keydown', function (e) {
      var inField = /input|textarea/i.test((e.target.tagName || ''));
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !inField && !overlay.classList.contains('open'))) {
        e.preventDefault(); open();
      } else if (e.key === 'Escape') { close(); }
    });
    if (openBtn) openBtn.addEventListener('click', open);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) return;
        hl = (hl + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        $$('.search-result', results).forEach(function (el, i) { el.classList.toggle('hl', i === hl); });
        var cur = $$('.search-result', results)[hl];
        if (cur) cur.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && hl >= 0 && items[hl]) {
        window.location.href = 'lessons/' + items[hl].c + '/day' + items[hl].n + '.html';
      }
    });
    results.addEventListener('click', function () { setTimeout(close, 50); });
  }

  /* ---------- back to top ---------- */
  function initBackTop() {
    var btn = $('#back-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
    btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ============================================================
     LESSON PAGE ENHANCEMENTS (lessons/<course>/dayN.html)
     ============================================================ */
  function currentDay() {
    var m = location.pathname.match(/day(\d+)\.html/);
    return m ? parseInt(m[1], 10) : null;
  }

  function initLesson() {
    var n = currentDay();
    if (!n) return;
    var cid = currentCourse();
    var c = COURSES[cid];

    // copy buttons on code blocks
    $$('pre.src').forEach(function (pre) {
      if (pre.querySelector('.copy-btn')) return;
      var b = document.createElement('button');
      b.className = 'copy-btn'; b.type = 'button'; b.textContent = 'Copy';
      b.addEventListener('click', function () {
        var txt = pre.textContent.replace(/^Copy\s*/m, '');
        var done = function () { b.textContent = 'Copied'; toast('Code copy ho gaya.'); setTimeout(function () { b.textContent = 'Copy'; }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
        else { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); done(); }
      });
      pre.appendChild(b);
    });

    // "Mark complete" button in hero
    var hero = $('.hero-mini');
    if (hero && !$('#mark-complete')) {
      var wrapBtn = document.createElement('div');
      wrapBtn.style.marginTop = '14px';
      var b = document.createElement('button');
      b.id = 'mark-complete';
      b.className = 'btn btn-sm';
      var paint = function () {
        var done = dayComplete(cid, n);
        b.textContent = done ? 'Completed — click to undo' : 'Mark day as complete';
        b.classList.toggle('btn-ghost', done);
      };
      paint();
      b.addEventListener('click', function () {
        var done = dayComplete(cid, n);
        setDayComplete(cid, n, !done);
        paint();
        if (!done) {
          toast('Day ' + n + ' complete! Agla day kholo.');
          if (n < c.total) setTimeout(function () { location.href = 'day' + (n + 1) + '.html'; }, 1400);
        } else toast('Day ' + n + ' incomplete mark ho gaya.');
      });
      wrapBtn.appendChild(b);
      hero.appendChild(wrapBtn);
    }

    // checklist persistence + auto-complete day when all ticked
    var boxes = $$('#checklist-items input[type=checkbox]');
    if (boxes.length) {
      var refresh = function () {
        var all = boxes.every(function (cb) { return cb.checked; });
        if (all && !dayComplete(cid, n)) {
          setDayComplete(cid, n, true);
          toast('Saare tasks done — Day ' + n + ' automatically complete!');
        }
      };
      boxes.forEach(function (cb) {
        cb.addEventListener('change', function () {
          var p = loadProgress();
          p.checks[checkKey(cid, n, cb.dataset.id)] = cb.checked ? 1 : 0;
          saveProgress(p);
          refresh();
        });
      });
      refresh();
    }
  }

  /* ============================================================
     DASHBOARD (dashboard.html) — course tabs
     ============================================================ */
  function initDashboard() {
    var tabs = $('#course-tabs');
    if (!tabs || typeof COURSES === 'undefined') return;
    var cid = new URLSearchParams(location.search).get('c') || LS.get('pyhero-last-course', 'python');
    if (!COURSES[cid]) cid = 'python';

    function paintTabs() {
      tabs.innerHTML = Object.keys(COURSES).map(function (k) {
        var pr = courseProgressPct(k);
        return '<a class="tab' + (k === cid ? ' active' : '') + '" href="dashboard.html?c=' + k + '">' +
          COURSES[k].icon + ' ' + COURSES[k].label + ' <span class="tab-pct">' + pr.pct + '%</span></a>';
      }).join('');
    }
    paintTabs();

    var ls = courseLessons(cid);
    var doneCount = ls.filter(function (l) { return dayComplete(cid, l.n); }).length;
    var pct = Math.round(doneCount / ls.length * 100);

    var ring = $('#ring-bar');
    if (ring) {
      var C = 2 * Math.PI * 52;
      ring.setAttribute('stroke-dasharray', C.toFixed(1));
      requestAnimationFrame(function () { ring.setAttribute('stroke-dashoffset', (C * (1 - pct / 100)).toFixed(1)); });
    }
    var label = $('#ring-label'); if (label) label.textContent = pct + '% Complete';
    var sub = $('#ring-sub');
    if (sub) sub.textContent = COURSES[cid].label + ': ' + doneCount + ' / ' + ls.length + ' days complete · ' +
      (pct === 0 ? 'chalo shuru karte hain' : pct === 100 ? 'sab complete — legend!' : 'keep going, tum kar loge');
    var bar = $('#overall-bar'); if (bar) bar.style.width = pct + '%';

    var checks = checksDoneFor(cid);
    $('#stat-days').textContent = doneCount;
    $('#stat-checks').textContent = checks;
    $('#stat-quizzes').textContent = quizzesPassedFor(cid);
    var phasesDone = COURSES[cid].phases.filter(function (ph) {
      return ph.lessons.filter(function (l) { return l.exists; }).length > 0 &&
             ph.lessons.filter(function (l) { return l.exists; }).every(function (l) { return dayComplete(cid, l.n); });
    }).length;
    $('#stat-phase').textContent = phasesDone + '/' + COURSES[cid].phases.length;

    // continue card
    var next = null;
    for (var i = 0; i < ls.length; i++) { if (ls[i].exists && !dayComplete(cid, ls[i].n)) { next = ls[i]; break; } }
    if (next) {
      $('#continue-title').textContent = 'Agla Lesson: Day ' + next.n;
      $('#continue-desc').textContent = next.h1 || next.title;
      $('#continue-btn').href = lessonHref(cid, next);
      $('#continue-btn').textContent = 'Day ' + next.n + ' Kholo →';
    } else if (doneCount >= ls.filter(function (l) { return l.exists; }).length && doneCount > 0) {
      $('#continue-title').textContent = 'Available lessons complete!';
      $('#continue-desc').textContent = 'Naye lessons aa rahe hain. Tab tak quizzes do ya certificate dekho.';
      $('#continue-btn').href = 'quizzes.html?c=' + cid;
      $('#continue-btn').textContent = 'Quizzes Try Karo';
    } else {
      $('#continue-title').textContent = 'Aage badho';
      $('#continue-desc').textContent = 'Tumhara agla lesson ready hai.';
      $('#continue-btn').href = lessonHref(cid, ls[0]);
      $('#continue-btn').textContent = 'Day 1 Kholo →';
    }

    // phase cards
    var grid = $('#phase-grid');
    grid.innerHTML = COURSES[cid].phases.map(function (ph) {
      var avail = ph.lessons.filter(function (l) { return l.exists; });
      var done = avail.filter(function (l) { return dayComplete(cid, l.n); }).length;
      var pp = avail.length ? Math.round(done / avail.length * 100) : 0;
      var tag = avail.length ? done + '/' + avail.length : 'soon';
      return '<div class="card">' +
        '<div class="flex" style="justify-content:space-between"><h3 class="mt-0 mb-1" style="font-size:14.5px">' + esc(ph.name) + '</h3>' +
        '<span class="badge' + (avail.length && pp === 100 ? ' green' : '') + '">' + tag + '</span></div>' +
        '<p class="muted small mt-0">' + esc(ph.tag) + '</p>' +
        '<div class="progress-bar"><div style="width:' + pp + '%"></div></div>' +
        '</div>';
    }).join('');

    // all days
    var all = $('#all-days');
    all.innerHTML = ls.map(function (l) {
      var done = dayComplete(cid, l.n);
      var ready = l.exists;
      var href = ready ? lessonHref(cid, l) : 'javascript:void(0)';
      return '<a class="day-card' + (done ? ' done' : '') + (ready ? '' : ' locked') + '" href="' + href + '"' + (ready ? '' : ' style="opacity:.55;cursor:not-allowed"') + '>' +
        '<div class="num">' + esc(l.num) + '</div><h3>' + esc(l.title) + '</h3>' +
        '<span class="status' + (ready ? '' : ' locked') + '">' + (done ? 'Completed' : ready ? 'Start' : 'Coming soon') + '</span></a>';
    }).join('');

    // backup / import / reset
    $('#export-progress').addEventListener('click', function () {
      var blob = new Blob([LS.get(PROGRESS_KEY, '{}')], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'pyhero-progress-backup.json';
      a.click(); URL.revokeObjectURL(a.href);
      toast('Backup download ho gaya.');
    });
    $('#import-progress').addEventListener('click', function () {
      var inp = document.createElement('input');
      inp.type = 'file'; inp.accept = '.json,application/json';
      inp.onchange = function () {
        var f = inp.files[0]; if (!f) return;
        var r = new FileReader();
        r.onload = function () {
          try {
            var data = JSON.parse(r.result);
            if (!data || typeof data !== 'object' || !data.days) throw 0;
            saveProgress(data);
            toast('Progress import ho gayi.'); setTimeout(function () { location.reload(); }, 900);
          } catch (e) { toast('Ye valid PyHero backup file nahi hai.'); }
        };
        r.readAsText(f);
      };
      inp.click();
    });
    $('#reset-progress').addEventListener('click', function () {
      if (confirm('Sari progress delete ho jayegi. Pakka?')) {
        LS.del(PROGRESS_KEY);
        try {
          Object.keys(localStorage).forEach(function (k) { if (/^pycourse-/.test(k)) localStorage.removeItem(k); });
        } catch (e) {}
        toast('Progress reset ho gayi.'); setTimeout(function () { location.reload(); }, 700);
      }
    });
  }

  /* ============================================================
     QUIZ ENGINE (quizzes.html) — QUIZZES entries have .course
     ============================================================ */
  function initQuizzes() {
    var list = $('#quiz-list');
    if (!list || typeof QUIZZES === 'undefined') return;
    var urlC = new URLSearchParams(location.search).get('c');
    var cid = urlC && COURSES[urlC] ? urlC : 'python';

    var tabs = $('#quiz-tabs');
    function paintTabs() {
      if (!tabs) return;
      tabs.innerHTML = Object.keys(COURSES).map(function (k) {
        var count = QUIZZES.filter(function (q) { return q.course === k; }).length;
        return '<a class="tab' + (k === cid ? ' active' : '') + '" href="quizzes.html?c=' + k + '">' +
          COURSES[k].icon + ' ' + COURSES[k].label + ' <span class="tab-pct">' + count + '</span></a>';
      }).join('');
    }
    paintTabs();

    var visible = QUIZZES.filter(function (q) { return q.course === cid; });
    var p = loadProgress();
    list.innerHTML = visible.length ? visible.map(function (q, qi) {
      var best = p.quizzes[q.id] || -1;
      return '<div class="quiz-card" data-quiz="' + QUIZZES.indexOf(q) + '">' +
        '<div class="flex" style="justify-content:space-between"><div>' +
        '<span class="badge">' + esc(q.phase) + '</span>' +
        '<h3 class="mt-1 mb-1" style="margin-top:10px">' + esc(q.title) + '</h3>' +
        '<p class="muted small mt-0">' + esc(q.desc) + '</p></div>' +
        (best >= 0 ? '<span class="badge ' + (best / q.questions.length >= 0.6 ? 'green' : 'yellow') + '">Best: ' + best + '/' + q.questions.length + '</span>' : '') +
        '</div>' +
        '<div class="quiz-body"></div>' +
        '<button class="btn btn-sm quiz-start">Quiz Shuru Karo</button>' +
        '</div>';
    }).join('') : '<div class="card text-center"><h3>Is course ke quizzes jald aa rahe hain</h3><p class="muted small">Content ke saath quizzes bhi add ho rahe hain — thoda sabr.</p></div>';

    list.addEventListener('click', function (e) {
      var card = e.target.closest('.quiz-card');
      if (!card) return;
      var qi = parseInt(card.getAttribute('data-quiz'), 10);
      var quiz = QUIZZES[qi];
      var body = card.querySelector('.quiz-body');

      if (e.target.classList.contains('quiz-start')) {
        e.target.style.display = 'none';
        body._state = { i: 0, score: 0, answered: false };
        renderQ(quiz, body, 0);
      } else if (e.target.classList.contains('quiz-opt')) {
        answerStep(quiz, body, e.target);
      } else if (e.target.classList.contains('quiz-next')) {
        nextStep(quiz, body, card);
      }
    });

    function renderQ(quiz, body, i) {
      var st = body._state;
      var q = quiz.questions[i];
      st.answered = false;
      body.innerHTML =
        '<p class="muted small mt-2 mb-1">Question ' + (i + 1) + ' / ' + quiz.questions.length + '</p>' +
        '<div class="progress-bar" style="height:6px"><div style="width:' + (i / quiz.questions.length * 100) + '%"></div></div>' +
        '<p class="quiz-q">' + esc(q.q) + '</p>' +
        '<div class="quiz-opts">' + q.options.map(function (o, oi) {
          return '<button class="quiz-opt" data-oi="' + oi + '"><span>' + String.fromCharCode(65 + oi) + '.</span> ' + esc(o) + '</button>';
        }).join('') + '</div>' +
        '<div class="quiz-explain"></div>' +
        '<button class="btn btn-sm quiz-next mt-2" style="display:none">Next →</button>';
    }
    function answerStep(quiz, body, optEl) {
      var st = body._state;
      if (st.answered) return;
      st.answered = true;
      var q = quiz.questions[st.i];
      var chosen = parseInt(optEl.getAttribute('data-oi'), 10);
      var correct = chosen === q.a;
      if (correct) st.score++;
      $$('.quiz-opt', body).forEach(function (b) {
        var oi = parseInt(b.getAttribute('data-oi'), 10);
        b.disabled = true;
        if (oi === q.a) b.classList.add('correct');
        else if (oi === chosen) b.classList.add('wrong');
      });
      var ex = body.querySelector('.quiz-explain');
      ex.textContent = (correct ? 'Sahi! ' : 'Galat — sahi answer: ' + q.options[q.a] + '. ') + (q.explain || '');
      ex.classList.add('show');
      var nextBtn = body.querySelector('.quiz-next');
      nextBtn.style.display = 'inline-flex';
      nextBtn.textContent = st.i === quiz.questions.length - 1 ? 'Result Dekho' : 'Next →';
    }
    function nextStep(quiz, body, card) {
      var st = body._state;
      if (st.i < quiz.questions.length - 1) { st.i++; renderQ(quiz, body, st.i); return; }
      var total = quiz.questions.length;
      var score = st.score;
      var cls = score / total >= 0.8 ? 'good' : score / total >= 0.6 ? 'mid' : 'bad';
      var msg = score / total >= 0.8 ? 'Shandaar!' : score / total >= 0.6 ? 'Theek hai — thoda revise karo' : 'Koi baat nahi — lesson dobara padho';
      var p = loadProgress();
      p.quizzes[quiz.id] = Math.max(p.quizzes[quiz.id] || 0, score);
      saveProgress(p);
      body.innerHTML =
        '<div class="text-center mt-2 mb-2">' +
        '<div class="quiz-score ' + cls + '" style="font-size:34px">' + score + ' / ' + total + '</div>' +
        '<p class="sub">' + msg + '</p>' +
        '<button class="btn btn-sm quiz-start">Dobara Try Karo</button>' +
        '</div>';
      var startBtn = card.querySelector('.quiz-start');
      if (startBtn) startBtn.style.display = 'inline-flex';
    }
  }

  /* ============================================================
     CERTIFICATE (certificate.html) — per course
     ============================================================ */
  function initCertificate() {
    var status = $('#cert-status');
    if (!status) return;
    var REQUIRED = 25;
    var cid = new URLSearchParams(location.search).get('c') || 'python';
    if (!COURSES[cid]) cid = 'python';

    // course selector
    var sel = $('#cert-course');
    if (sel) {
      sel.innerHTML = Object.keys(COURSES).map(function (k) {
        return '<a class="tab' + (k === cid ? ' active' : '') + '" href="certificate.html?c=' + k + '">' + COURSES[k].icon + ' ' + COURSES[k].label + '</a>';
      }).join('');
    }

    var done = checksDoneFor(cid);
    var bar = $('#cert-bar');
    var pct = Math.min(100, Math.round(done / REQUIRED * 100));
    bar.style.width = pct + '%';

    var unlocked = done >= REQUIRED || courseProgressPct(cid).done >= 30;
    if (unlocked) {
      status.style.borderColor = 'color-mix(in srgb, var(--green) 50%, transparent)';
      $('#cert-status-title').textContent = 'Unlocked — ab certificate bana sakte ho';
      $('#cert-status-desc').innerHTML = COURSES[cid].label + ' course mein ' + done + ' tasks complete ho chuke hain. Naam likho aur generate karo 👇';
      $('#cert-area').style.display = 'block';
      var nameInput = $('#cert-name');
      nameInput.value = loadProgress().name || '';
      $('#cert-generate').addEventListener('click', function () {
        var name = nameInput.value.trim();
        if (!name) { toast('Pehle apna naam likho.'); nameInput.focus(); return; }
        var p = loadProgress(); p.name = name; saveProgress(p);
        drawCert(name);
        toast('Certificate ready.');
      });
      $('#cert-download').addEventListener('click', function () {
        var c = $('#cert-canvas');
        var a = document.createElement('a');
        a.href = c.toDataURL('image/png');
        a.download = 'PyHero-Certificate-' + COURSES[cid].label + '-' + ($('#cert-name').value.trim() || 'student').replace(/\s+/g, '-') + '.png';
        a.click();
        toast('Certificate download ho raha hai…');
      });
      if (loadProgress().name) drawCert(loadProgress().name);
    }

    function drawCert(name) {
      var c = $('#cert-canvas'), x = c.getContext('2d');
      var W = c.width, H = c.height;
      x.fillStyle = '#fbfaf6'; x.fillRect(0, 0, W, H);
      x.fillStyle = 'rgba(16,24,40,0.05)';
      for (var gx = 40; gx < W - 40; gx += 34) for (var gy = 40; gy < H - 40; gy += 34) x.fillRect(gx, gy, 1.6, 1.6);
      var band = x.createLinearGradient(0, 0, 0, 210);
      band.addColorStop(0, '#0e1a3a'); band.addColorStop(1, '#16264f');
      x.fillStyle = band; x.fillRect(0, 0, W, 200);
      x.strokeStyle = '#b08d2f'; x.lineWidth = 3;
      x.strokeRect(40, 40, W - 80, H - 80);
      x.strokeStyle = 'rgba(176,141,47,0.35)'; x.lineWidth = 1;
      x.strokeRect(52, 52, W - 104, H - 104);
      x.textAlign = 'center';
      x.fillStyle = '#d9b64a';
      x.font = '700 24px Georgia, serif';
      x.fillText('P Y H E R O   A C A D E M Y', W / 2, 105);
      x.fillStyle = 'rgba(255,255,255,0.75)';
      x.font = '600 17px Arial';
      x.fillText('CERTIFICATE OF COMPLETION', W / 2, 150);
      x.fillStyle = '#0e1a3a';
      x.font = '700 50px Georgia, serif';
      x.fillText('Certificate of Achievement', W / 2, 300);
      x.fillStyle = '#5a6478'; x.font = '400 22px Arial';
      x.fillText('This certificate is proudly presented to', W / 2, 372);
      x.fillStyle = '#3b5bdb';
      x.font = 'italic 700 62px Georgia, serif';
      x.fillText(name, W / 2, 458);
      x.strokeStyle = 'rgba(59,91,219,0.45)'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(W / 2 - 300, 484); x.lineTo(W / 2 + 300, 484); x.stroke();
      x.fillStyle = '#5a6478'; x.font = '400 22px Arial';
      x.fillText('for successfully completing the', W / 2, 548);
      x.fillStyle = '#0e1a3a'; x.font = '700 30px Arial';
      x.fillText(COURSES[cid].label + ' Programming Course — ' + COURSES[cid].total + ' Days', W / 2, 598);
      x.fillStyle = '#5a6478'; x.font = '400 20px Arial';
      x.fillText(COURSES[cid].phases.length + ' Phases · ' + COURSES[cid].tagline, W / 2, 648);
      var p = loadProgress();
      var days = courseProgressPct(cid).done;
      x.fillStyle = '#1f9d61'; x.font = '700 23px Arial';
      x.fillText(days + '/' + COURSES[cid].total + ' Days Completed   ·   ' + done + ' Tasks Done   ·   ' + quizzesPassedFor(cid) + ' Quizzes Passed', W / 2, 735);
      var d = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
      x.fillStyle = '#5a6478'; x.font = '400 18px Arial';
      x.textAlign = 'left';
      x.fillText('Date: ' + d, 90, H - 110);
      x.textAlign = 'right';
      x.fillStyle = '#0e1a3a'; x.font = 'italic 700 26px Georgia, serif';
      x.fillText('PyHero Academy', W - 90, H - 118);
      x.fillStyle = '#98a2b3'; x.font = '400 15px Arial';
      x.fillText('Authorized Signature', W - 90, H - 90);
      x.textAlign = 'center';
    }
  }

  /* ---------- PWA ---------- */
  function initPWA() {
    var local = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || local)) return;
    var swUrl = location.pathname.indexOf('/lessons/') !== -1 ? '../../sw.js' : 'sw.js';
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(swUrl).catch(function () {});
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    if (typeof COURSES === 'undefined') { initTheme(); initBackTop(); return; }
    initTheme();
    renderCatalog();
    renderRoadmap();
    initCounters();
    initSearch();
    initBackTop();
    initLesson();
    initDashboard();
    initQuizzes();
    initCertificate();
    initPWA();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
