(function () {
  'use strict';

  var G = window.GAME;
  var UI = G.ui;
  var CH = G.chapters.concat([G.finale]);
  var STORE = 'ecc2026-escape-v3';
  var PLAY_MS = 36 * 60 * 1000;
  var PENALTY_MS = 60 * 1000;      /* falling into a trap */
  var WRONG_MS = 30 * 1000;        /* a wrong code or a wrong prayer */
  var HINT_BUY_MS = 60 * 1000;     /* opening a hint before its time */
  var DUST_MS = 5 * 1000;          /* clearing a rubble stone that hides nothing */

  var ICONS = {
    crown: '<path d="M6 30 8 13l7 8 5-11 5 11 7-8 2 17z"/><path d="M6 34h28"/>',
    lamp: '<path d="M5 25c6 6 20 6 26 0l5-4-8 1c-5-4-14-4-20 0z"/><path d="M9 19c-3-4-1-8 1-11 2 4 3 7-1 11z"/>',
    hammer: '<path d="M9 9h17v8H9z"/><path d="M17 17v17"/>',
    trowel: '<path d="M7 31 21 17l8 8z"/><path d="m24 14 8-8"/>',
    scroll: '<path d="M11 7h18v26H11z"/><path d="M8 7h6M26 33h6M15 14h10M15 19h10M15 24h6"/>'
  };

  var app = document.getElementById('app');
  var S = load() || fresh('en');
  var shownHintLevel = -1;
  var focusHeading = false;
  var shakeLock = null;

  /* ---------- state ---------- */

  function fresh(lang) {
    return {
      v: 3, lang: lang, team: '', startedAt: null, finishedAt: null, penaltyMs: 0,
      ch: 0, step: 0, puzzleStartedAt: null, choice: null, msg: null,
      traps: {}, solved: {}, frag: [], drafts: {}, hintBuy: {},
      asa: { removed: [] },
      hez: { marks: {} },
      jos: { cleared: [] }
    };
  }

  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE));
      return s && s.v === 3 ? s : null;
    } catch (e) { return null; }
  }

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* private mode */ }
  }

  function chapter() { return CH[S.ch]; }
  function stepName() { return chapter().steps[S.step]; }

  function enterStep() {
    var st = stepName();
    S.choice = null;
    S.msg = null;
    if (st === 'puzzle' || st === 'finale') S.puzzleStartedAt = Date.now();
    if (st === 'fragment' && S.frag.indexOf(chapter().id) < 0) S.frag.push(chapter().id);
  }

  function nextStep() {
    S.step++;
    if (S.step >= chapter().steps.length) { S.ch++; S.step = 0; }
    enterStep();
    save();
    focusHeading = true;
    render();
    window.scrollTo(0, 0);
  }

  /* ---------- helpers ---------- */

  function t(o, vars) {
    var s = (o && (o[S.lang] || o.en)) || '';
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function paras(s) {
    return s.split('\n\n').map(function (p) { return '<p>' + p + '</p>'; }).join('');
  }

  function clock(ms) {
    var total = Math.floor(Math.abs(ms) / 1000);
    var m = Math.floor(total / 60), s = total % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function elapsed() {
    return ((S.finishedAt || Date.now()) - S.startedAt) + S.penaltyMs;
  }

  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }

  /* ---------- shared pieces ---------- */

  function eyeSVG(opts) {
    var have = opts.have || [];
    function g(id, inner) {
      var cls = have.indexOf(id) >= 0 ? 'has' : 'missing';
      if (opts.glow === id) cls += ' glow';
      return '<g class="frag ' + cls + '">' + inner + '</g>';
    }
    var rays = '';
    if (opts.open) {
      rays = '<g class="rays">' + [30, 60, 90, 120, 150, 210, 240, 270, 300, 330].map(function (a) {
        var r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
        return '<line x1="' + (50 + 40 * c).toFixed(1) + '" y1="' + (50 - 40 * s).toFixed(1) +
          '" x2="' + (50 + 49 * c).toFixed(1) + '" y2="' + (50 - 49 * s).toFixed(1) + '"/>';
      }).join('') + '</g>';
    }
    return '<svg class="eye' + (opts.open ? ' opening' : '') + '" viewBox="-2 -2 104 104" aria-hidden="true">' + rays +
      '<g class="lids">' +
      g('asa', '<path d="M10 50Q30 30 50 30"/>') +
      g('jeh', '<path d="M50 30Q70 30 90 50"/>') +
      g('hez', '<path d="M10 50Q50 90 90 50"/>') +
      g('jos', '<circle cx="50" cy="50" r="13"/><circle class="pupil" cx="50" cy="50" r="5"/>') +
      '</g></svg>';
  }

  var LAMP = '<svg class="lamp" viewBox="0 0 20 28" aria-hidden="true"><path d="M10 2c4 7 7 11 7 16a7 7 0 0 1-14 0c0-5 3-9 7-16z" fill="#E0A458"/><path d="M10 12c2 3 3 5 3 7a3 3 0 0 1-6 0c0-2 1-4 3-7z" fill="#FBE3B5"/></svg>';

  function stairHTML(hero) {
    var steps = CH.map(function (c, i) {
      var state = 'ahead';
      if (!hero) {
        if (S.finishedAt || i < S.ch) state = 'done';
        else if (i === S.ch) state = 'current';
      }
      var name = c.king ? t(c.king) : t(UI.lastDoor);
      return '<li class="step ' + state + '" style="--i:' + i + '"' + (state === 'current' ? ' aria-current="step"' : '') + '>' +
        (state === 'current' ? LAMP : '') +
        '<span class="step-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="step-name">' + name + '</span></li>';
    }).join('');
    return '<div class="climb-row"><div class="climb-eye">' + eyeSVG({ have: hero ? [] : S.frag }) + '</div>' +
      '<ol class="stair' + (hero ? ' stair--hero' : '') + '">' + steps + '</ol></div>';
  }

  function scrollHTML() {
    var rows = G.chapters.filter(function (c) { return S.frag.indexOf(c.id) >= 0; }).map(function (c) {
      var tr = S.traps[c.id];
      return '<li><span class="sc-king">' + t(c.king) + '</span><span class="sc-years">' + t(UI.sealed) + '</span>' +
        (tr ? '<span class="sc-trap ' + tr + '">' + t(tr === 'trap' ? UI.fell : UI.avoided) + '</span>' : '') + '</li>';
    }).join('');
    return '<h2>' + t(UI.scrollTitle) + '</h2>' + (rows ? '<ul>' + rows + '</ul>' : '<p class="muted">' + t(UI.scrollEmpty) + '</p>');
  }

  function langToggle() {
    return '<div class="lang-toggle" role="group" aria-label="Language / 语言">' +
      '<button type="button" data-action="lang" data-lang="en" aria-pressed="' + (S.lang === 'en') + '">EN</button>' +
      '<button type="button" data-action="lang" data-lang="zh" aria-pressed="' + (S.lang === 'zh') + '">中文</button></div>';
  }

  function lockHTML(id, n, len, label) {
    var d = S.drafts[id] || [];
    var boxes = range(n).map(function (i) {
      return '<input class="lock-box' + (len > 1 ? ' wide' : '') + '" data-key="lock-' + id + '-' + i + '" data-i="' + i + '" ' +
        'inputmode="numeric" pattern="[0-9]*" maxlength="' + len + '" autocomplete="off" ' +
        'aria-label="' + esc(label) + ', ' + (i + 1) + '" value="' + esc(d[i] || '') + '">';
    }).join('');
    var msg = S.msg && S.msg.lock === id ? '<p class="msg" role="alert">' + t(UI.lockWrong) + '</p>' : '';
    return '<form class="lock" data-action="lock" data-lock="' + id + '" novalidate>' +
      '<p class="lock-label">' + label + '</p><div class="lock-row">' + boxes + '</div>' +
      '<button class="btn primary" data-key="lock-' + id + '-go">' + t(UI.openLock) + '</button>' + msg + '</form>';
  }

  function hintTimes(c) { return c.hintAt.map(function (m) { return m * 60 * 1000; }); }

  function hintLevel(c) {
    c = c || chapter();
    if (!S.puzzleStartedAt || !c.hintAt) return 0;
    var since = Date.now() - S.puzzleStartedAt;
    var byTime = hintTimes(c).filter(function (a) { return since >= a; }).length;
    return Math.min(c.hints.length, Math.max(byTime, S.hintBuy[c.id] || 0));
  }

  function hintsHTML(c) {
    var lvl = hintLevel(c);
    shownHintLevel = lvl;
    var last = c.hints.length - 1;
    var items = c.hints.map(function (h, i) {
      if (i < lvl) {
        return '<li class="hint' + (i === last ? ' answer' : '') + '">' + (i === last ? '<strong>' + t(UI.hintAnswer) + ':</strong> ' : '') + t(h) + '</li>';
      }
      if (i === lvl) return '<li class="hint-locked"><span data-countdown="' + i + '">' + t(UI.hintLocked, { n: i + 1, t: '' }) + '</span>' +
        '<button type="button" class="btn ghost small" data-action="hintBuy" data-key="hint-buy">' + t(UI.hintNow, { n: i + 1 }) + '</button></li>';
      return '';
    }).join('');
    return '<section class="hints" aria-live="polite"><h2>' + t(UI.hintsTitle) + '</h2><ul>' + items + '</ul></section>';
  }

  /* ---------- puzzles ---------- */

  function asaHTML(c, done) {
    var removed = S.asa.removed;
    var tiles = c.tiles.map(function (tile, i) {
      var gone = removed.indexOf(i) >= 0;
      return '<button type="button" class="idol' + (gone ? ' removed' : '') + '" data-action="asa" data-i="' + i + '" data-key="asa-' + i + '" aria-pressed="' + gone + '"' + (done ? ' disabled' : '') + '>' +
        '<span class="idol-name">' + t(tile.name) + '</span>' +
        (tile.sub ? '<span class="idol-sub">' + t(tile.sub) + '</span>' : '') +
        (gone ? '<span class="idol-gone">' + t(UI.kidron) + '</span>' : '') + '</button>';
    }).join('');
    return '<div class="idols">' + tiles + '</div>' + (done ? '' : lockHTML('asa', 4, 2, t(UI.asaLock)));
  }

  /* Jehoshaphat: four riddles answered from 2 Chronicles 17-20 open a lock */
  function jehHTML(c, done) {
    var riddles = '<ol class="riddles">' + c.riddles.map(function (r) { return '<li>' + t(r) + '</li>'; }).join('') + '</ol>';
    return riddles + (done ? '' : lockHTML('jeh', 4, 2, t(UI.riddleLock)));
  }

  /* Hezekiah: the Assyrians twisted 6 words of his prayer (2 Kings 19:15-19).
     Teams tap a twisted word and write the true word from their Bible. */
  function normWord(v) {
    return String(v || '').toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '').replace(/^the/, '');
  }

  function prayerTokens(c) {
    var zh = S.lang === 'zh';
    var text = zh ? c.prayer.zh : c.prayer.en;
    return text.split(zh ? '|' : ' ').map(function (tok) {
      var m = /^(.*?)\{(\d+):([^}]+)\}(.*)$/.exec(tok);
      return m ? { pre: m[1], word: m[3], post: m[4], n: +m[2] } : { pre: '', word: tok, post: '', n: null };
    });
  }

  function hezMarks() {
    S.hez = S.hez || {};
    S.hez.marks = S.hez.marks || {};
    return S.hez.marks;
  }

  function twistRight(c, n, v) {
    var w = normWord(v);
    return !!w && c.twist[n].some(function (a) { return normWord(a) === w; });
  }

  function hezHTML(c, done) {
    var marks = hezMarks(), zh = S.lang === 'zh';
    var words = prayerTokens(c).map(function (tk, k) {
      if (done) {
        return tk.n != null ? esc(tk.pre) + '<span class="pw-true">' + esc(marks[k]) + '</span>' + esc(tk.post) : esc(tk.pre + tk.word + tk.post);
      }
      if (marks[k] != null) {
        return '<span class="pw-fix">' + esc(tk.pre) + '<s>' + esc(tk.word) + '</s>' +
          '<input class="blank" data-k="' + k + '" data-key="fix-' + k + '" autocomplete="off" autocapitalize="off" spellcheck="false" ' +
          'aria-label="' + esc(t(UI.twistFix, { w: tk.word })) + '" value="' + esc(marks[k]) + '">' +
          '<button type="button" class="pw-undo" data-action="pwUndo" data-k="' + k + '" aria-label="' + esc(t(UI.twistUndo)) + '">×</button>' + esc(tk.post) + '</span>';
      }
      return '<button type="button" class="pw" data-action="pw" data-k="' + k + '" data-key="pw-' + k + '">' + esc(tk.pre + tk.word + tk.post) + '</button>';
    }).join(zh ? '' : ' ');
    var msg = '';
    if (S.msg && S.msg.prayer != null) {
      msg = '<p class="msg" role="alert">' + t(UI.prayerWrong, { n: S.msg.prayer }) +
        (S.msg.extra ? t(UI.prayerExtra, { m: S.msg.extra }) : '') + '</p>';
    }
    return '<figure class="letter"><figcaption>' + t(UI.letterTitle) + '</figcaption><p>' + t(c.letter.text) + '</p><cite>' + t(c.letter.ref) + '</cite></figure>' +
      '<form class="prayer" data-action="prayer" novalidate><p class="lock-label">' + t(UI.prayerTitle) + '</p>' +
      (done ? '' : '<p class="muted small">' + t(UI.twistTap) + '</p>') +
      '<p class="prayer-text">' + words + '</p>' + msg +
      (done ? '' : '<button class="btn primary" data-key="prayer-go">' + t(UI.prayerCheck) + '</button>') + '</form>';
  }

  /* Josiah: a Minesweeper-style dig. The hidden things are what you want to find;
     a dust stone costs time and counts the hidden things around it. */
  function josNb(c, i) {
    var cols = c.cols, rows = Math.ceil(c.rubbleCount / cols), r = Math.floor(i / cols), col = i % cols, out = [];
    for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      var rr = r + dr, cc = col + dc;
      if (rr < 0 || cc < 0 || cc >= cols || rr >= rows) continue;
      out.push(rr * cols + cc);
    }
    return out;
  }

  function josNear(c, i) {
    return josNb(c, i).filter(function (j) { return c.items[j]; }).length;
  }

  function josOpened(c) {
    var seen = {};
    c.open.concat(S.jos.cleared).forEach(function (i) { seen[i] = true; });
    /* a 0 clears its neighbours for free, and so on outward */
    var queue = Object.keys(seen).map(Number).filter(function (i) { return !c.items[i] && josNear(c, i) === 0; });
    while (queue.length) {
      josNb(c, queue.pop()).forEach(function (j) {
        if (seen[j] || c.items[j]) return;
        seen[j] = true;
        if (josNear(c, j) === 0) queue.push(j);
      });
    }
    return seen;
  }

  function josHTML(c, done) {
    var opened = josOpened(c);
    var radii = ['42% 36% 30% 44%', '30% 46% 40% 34%', '46% 30% 44% 38%', '36% 42% 32% 46%', '40% 34% 46% 30%'];
    var stones = range(c.rubbleCount).map(function (i) {
      var isOpen = !!opened[i], item = c.items[i];
      var inner = '', cls = 'stone', r = Math.floor(i / c.cols) + 1, col = i % c.cols + 1;
      var label = t(UI.clearRubble) + ', ' + r + '/' + col;
      if (isOpen) {
        cls += ' open' + (item ? ' item' + (item.piece != null ? ' piece' : '') : '');
        var near = josNear(c, i);
        inner = item ? '<svg class="icon" viewBox="0 0 40 40" aria-hidden="true">' + ICONS[item.icon] + '</svg>' :
          '<span class="dust-num' + (near ? '' : ' zero') + '" aria-hidden="true">' + (near || '') + '</span>';
        label = item ? t(item.name || UI.bookPiece) : t(UI.dustNear, { n: near });
      }
      return '<button type="button" class="' + cls + '" data-action="jos" data-i="' + i + '" data-key="jos-' + i + '" style="--r:' + radii[i % radii.length] + '" aria-label="' + esc(label) + '"' + (isOpen || done ? ' disabled' : '') + '>' + inner + '</button>';
    }).join('');
    var ids = Object.keys(c.items).map(Number);
    var found = ids.filter(function (i) { return opened[i]; });
    var clues = found.filter(function (i) { return c.items[i].clue; }).map(function (i) {
      var item = c.items[i];
      return '<li><svg class="icon" viewBox="0 0 40 40" aria-hidden="true">' + ICONS[item.icon] + '</svg><p>' + t(item.clue) + '</p></li>';
    }).join('');
    var pieces = ids.filter(function (i) { return c.items[i].piece != null; })
      .sort(function (a, b) { return c.items[a].piece - c.items[b].piece; });
    var anyPiece = pieces.some(function (i) { return opened[i]; });
    var book = anyPiece ? '<figure class="book"><figcaption>' + t(UI.bookTitle) + '</figcaption><p>' + pieces.map(function (i) {
      return opened[i] ? '<span>' + t(c.items[i].text) + '</span>' : '<span class="torn" aria-label="?">…</span>';
    }).join(' ') + '</p>' + (found.length === ids.length ? '<cite>' + t(c.bookRef) + '</cite>' : '') + '</figure>' : '';
    var gateOpen = found.length === ids.length || hintLevel(c) >= c.hints.length;
    var lock = done ? '' : gateOpen ? lockHTML('jos', 4, 2, t(UI.josLock)) :
      '<p class="lock-gate">' + t(UI.josGate, { t: ids.length }) + '</p>';
    return '<div class="rubble" style="--cols:' + c.cols + '">' + stones + '</div>' +
      '<p class="found">' + t(UI.found, { n: found.length, t: ids.length }) + '</p>' +
      book + (clues ? '<ul class="clues">' + clues + '</ul>' : '') + lock;
  }

  var PUZZLES = { asa: asaHTML, jeh: jehHTML, hez: hezHTML, jos: josHTML };

  /* ---------- views ---------- */

  function startView() {
    return '<div class="start">' +
      '<div class="start-top">' + langToggle() + '</div>' +
      '<div class="start-copy">' +
      '<h1 tabindex="-1">' + t(UI.title) + '</h1>' +
      '<p class="sub">' + t(UI.subtitle) + '</p>' +
      '<p>' + t(UI.introBody) + '</p>' +
      '<ul class="rules">' + UI.rules.map(function (r) { return '<li>' + t(r) + '</li>'; }).join('') + '</ul>' +
      '<form class="start-form" data-action="start">' +
      '<label for="team">' + t(UI.teamLabel) + '</label>' +
      '<input id="team" name="team" data-key="team" maxlength="40" autocomplete="off" required placeholder="' + esc(t(UI.teamPlaceholder)) + '" value="' + esc(S.team) + '">' +
      '<button class="btn primary big">' + t(UI.start) + '</button></form></div>' +
      '<div class="start-art">' + stairHTML(true) + '</div></div>';
  }

  function puzzleView(c) {
    var done = !!S.solved[c.id];
    var html = '<h1 tabindex="-1">' + t(c.title) + '</h1>';
    if (!done) html += '<div class="story">' + paras(t(c.intro)) + '</div>';
    html += '<div class="puzzle">' + PUZZLES[c.id](c, done) + '</div>';
    if (done) {
      html += '<div class="result wise solved-text">' + paras(t(c.solved)) + '</div>' +
        '<button type="button" class="btn primary big" data-action="next" data-key="next">' + t(UI.continue) + '</button>';
    } else {
      html += hintsHTML(c);
    }
    return html;
  }

  function trapView(c) {
    var tr = c.trap;
    var html = '<h1 tabindex="-1">' + t(c.title) + '</h1><div class="story">' + paras(t(tr.scene)) + '</div>';
    if (!S.choice) {
      html += '<div class="choices">' + tr.order.map(function (k) {
        return '<button type="button" class="choice" data-action="choose" data-c="' + k + '" data-key="choice-' + k + '">' + t(tr[k]) + '</button>';
      }).join('') + '</div>';
    } else {
      var trap = S.choice === 'trap';
      html += '<div class="result ' + (trap ? 'trap' : 'wise') + '" role="status">' +
        '<p class="verdict">' + t(trap ? UI.trapAdded : UI.trapAvoided) + '</p>' +
        paras(t(trap ? tr.trapResult : tr.wiseResult)) + '</div>' +
        '<button type="button" class="btn primary big" data-action="next" data-key="next">' + t(UI.continue) + '</button>';
    }
    return html;
  }

  function fragmentView(c) {
    var last = S.ch === G.chapters.length - 1;
    return '<div class="frag-view">' +
      '<div class="frag-eye">' + eyeSVG({ have: S.frag, glow: c.id }) + '</div>' +
      '<div><h1 tabindex="-1">' + t(UI.fragmentTitle) + '</h1>' +
      '<blockquote>' + t(c.fragment.text) + '<cite>' + t(c.fragment.ref) + '</cite></blockquote>' +
      '<p class="reign">' + t(c.reign) + '</p><p class="muted">' + t(UI.remember) + '</p>' +
      '<button type="button" class="btn primary big" data-action="next" data-key="next">' + t(last ? UI.toFinale : UI.nextStep) + '</button></div></div>';
  }

  function finaleView(c) {
    return '<h1 tabindex="-1">' + t(c.title) + '</h1>' +
      '<div class="story">' + paras(t(c.intro)) + '</div>' +
      '<div class="final-eye">' + eyeSVG({ have: S.frag }) + '</div>' +
      lockHTML('fin', 4, 2, t(UI.finaleLock)) + hintsHTML(c);
  }

  function endView() {
    var fell = G.chapters.filter(function (c) { return S.traps[c.id] === 'trap'; });
    return '<div class="end">' +
      '<div class="end-eye">' + eyeSVG({ have: ['asa', 'jeh', 'hez', 'jos'], open: true }) + '</div>' +
      '<h1 tabindex="-1">' + t(UI.endTitle) + '</h1>' +
      '<blockquote class="final-verse">' + t(G.finalVerse.text) + '<cite>' + t(G.finalVerse.ref) + '</cite></blockquote>' +
      '<dl class="result-list"><div><dt>' + t(UI.yourTime) + '</dt><dd><span class="big-time">' + clock(elapsed()) + '</span>' +
      (S.penaltyMs ? '<span class="muted"> ' + t(UI.inclTraps, { t: clock(S.penaltyMs) }) + '</span>' : '') + '</dd></div>' +
      '<div><dt>' + t(UI.trapsFell) + '</dt><dd>' + (fell.length ? '<ul>' + fell.map(function (c) { return '<li>' + t(c.trap.short) + '</li>'; }).join('') + '</ul>' : t(UI.noTraps)) + '</dd></div></dl>' +
      '<h2>' + t(UI.reflectTitle) + '</h2><ol class="reflect">' + UI.reflect.map(function (r) { return '<li>' + t(r) + '</li>'; }).join('') + '</ol>' +
      '<button type="button" class="btn ghost" data-action="restart">' + t(UI.playAgain) + '</button></div>';
  }

  function stageView() {
    if (S.finishedAt) return endView();
    var c = chapter(), st = stepName();
    if (st === 'puzzle') return puzzleView(c);
    if (st === 'trap') return trapView(c);
    if (st === 'fragment') return fragmentView(c);
    return finaleView(c);
  }

  function gameView() {
    return '<header class="bar"><span class="bar-title">' + t(UI.title) + '</span>' +
      '<span class="bar-team">' + esc(S.team) + '</span>' +
      '<span class="timer" id="timer" role="timer"></span>' + langToggle() + '</header>' +
      '<div class="layout">' +
      '<aside class="climb" aria-label="' + esc(t(UI.step, { n: '' })) + '">' + stairHTML(false) + '</aside>' +
      '<main class="stage" id="main">' + stageView() + '</main>' +
      '<section class="scroll">' + scrollHTML() + '</section></div>' +
      '<footer class="foot"><button type="button" class="link" data-action="restart">' + t(UI.restart) + '</button></footer>';
  }

  function render() {
    var active = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.key : null;
    document.documentElement.lang = S.lang === 'zh' ? 'zh-Hans' : 'en';
    document.title = t(UI.title);
    app.innerHTML = S.startedAt ? gameView() : startView();
    tick();
    if (focusHeading) {
      var h = app.querySelector('h1');
      if (h) h.focus({ preventScroll: true });
      focusHeading = false;
    } else if (active) {
      var el = app.querySelector('[data-key="' + active + '"]');
      if (el && !el.disabled) el.focus({ preventScroll: true });
    }
    if (shakeLock) {
      var f = app.querySelector('form[data-lock="' + shakeLock + '"]');
      if (f) f.classList.add('shake');
      shakeLock = null;
    }
  }

  function tick() {
    if (!S.startedAt) return;
    var timer = document.getElementById('timer');
    if (timer) {
      var left = PLAY_MS - elapsed();
      timer.classList.toggle('over', left < 0);
      timer.innerHTML = (left < 0 ? '+' : '') + clock(left) + ' <small>' + t(left < 0 ? UI.over : UI.left) + '</small>';
    }
    if (S.finishedAt) return;
    var st = stepName();
    var hintsVisible = (st === 'puzzle' && !S.solved[chapter().id]) || st === 'finale';
    if (hintsVisible && hintLevel() !== shownHintLevel) { render(); return; }
    app.querySelectorAll('[data-countdown]').forEach(function (el) {
      var i = +el.dataset.countdown;
      var wait = hintTimes(chapter())[i] - (Date.now() - S.puzzleStartedAt);
      el.textContent = t(UI.hintLocked, { n: i + 1, t: clock(Math.max(0, wait)) });
    });
  }

  /* ---------- actions ---------- */

  var actions = {
    lang: function (el) { S.lang = el.dataset.lang; save(); render(); },

    start: function (form) {
      var name = form.team.value.trim();
      if (!name) { form.team.focus(); return; }
      S.team = name;
      S.startedAt = Date.now();
      S.ch = 0; S.step = 0;
      enterStep();
      save();
      focusHeading = true;
      render();
      window.scrollTo(0, 0);
    },

    next: nextStep,

    restart: function () {
      if (!window.confirm(t(UI.restartConfirm))) return;
      S = fresh(S.lang);
      save();
      focusHeading = true;
      render();
      window.scrollTo(0, 0);
    },

    choose: function (el) {
      var id = chapter().id;
      if (S.traps[id]) return;
      S.traps[id] = el.dataset.c;
      S.choice = el.dataset.c;
      if (S.choice === 'trap') S.penaltyMs += PENALTY_MS;
      save();
      focusHeading = false;
      render();
      var r = app.querySelector('.result');
      if (r) r.scrollIntoView({ block: 'nearest' });
      var btn = app.querySelector('[data-action="next"]');
      if (btn) btn.focus({ preventScroll: true });
    },

    asa: function (el) {
      var i = +el.dataset.i, list = S.asa.removed, k = list.indexOf(i);
      if (k >= 0) list.splice(k, 1); else list.push(i);
      S.msg = null;
      save(); render();
    },

    prayer: function () {
      var c = chapter(), marks = hezMarks();
      var tokens = prayerTokens(c), fixed = 0, extra = 0;
      Object.keys(marks).forEach(function (k) {
        var tk = tokens[k];
        if (!tk) return;
        if (tk.n == null) extra++;
        else if (twistRight(c, tk.n, marks[k])) fixed++;
      });
      if (fixed < c.twist.length || extra) {
        S.msg = { prayer: fixed, extra: extra };
        S.penaltyMs += WRONG_MS;
        save(); render();
        var f = app.querySelector('.prayer');
        if (f) f.classList.add('shake');
        return;
      }
      S.msg = null;
      S.solved.hez = true;
      save(); render();
      focusResult();
    },

    pw: function (el) {
      var k = el.dataset.k;
      hezMarks()[k] = '';
      S.msg = null;
      save(); render();
      var box = app.querySelector('[data-key="fix-' + k + '"]');
      if (box) box.focus({ preventScroll: true });
    },

    pwUndo: function (el) {
      delete hezMarks()[el.dataset.k];
      S.msg = null;
      save(); render();
    },

    jos: function (el) {
      var c = chapter(), i = +el.dataset.i;
      if (josOpened(c)[i]) return;
      S.jos.cleared.push(i);
      if (!c.items[i]) S.penaltyMs += DUST_MS;
      save(); render();
    },

    hintBuy: function () {
      var c = chapter();
      var lvl = hintLevel(c);
      if (lvl >= c.hints.length) return;
      S.hintBuy[c.id] = lvl + 1;
      S.penaltyMs += HINT_BUY_MS;
      save(); render();
    },

    lock: function (form) {
      var id = form.dataset.lock;
      var vals = Array.prototype.map.call(form.querySelectorAll('.lock-box'), function (b) { return parseInt(b.value, 10); });
      var answer = id === 'fin' ? G.finale.answer : chapter().answer;
      var right = answer.every(function (a, i) { return vals[i] === a; });
      if (!right) {
        S.msg = { lock: id };
        S.penaltyMs += WRONG_MS;
        shakeLock = id;
        save(); render();
        return;
      }
      S.msg = null;
      delete S.drafts[id];
      if (id === 'fin') {
        S.finishedAt = Date.now();
        focusHeading = true;
        save(); render();
        window.scrollTo(0, 0);
      } else {
        S.solved[id] = true;
        save(); render();
        focusResult();
      }
    }
  };

  function focusResult() {
    var r = app.querySelector('.solved-text');
    if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var btn = app.querySelector('[data-action="next"]');
    if (btn) btn.focus({ preventScroll: true });
  }

  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el || el.tagName === 'FORM' || el.disabled) return;
    var fn = actions[el.dataset.action];
    if (fn) fn(el, e);
  });

  app.addEventListener('submit', function (e) {
    e.preventDefault();
    var fn = actions[e.target.dataset.action];
    if (fn) fn(e.target);
  });

  app.addEventListener('input', function (e) {
    var box = e.target;
    if (box.id === 'team') { S.team = box.value; save(); return; }
    if (box.classList.contains('blank')) {
      hezMarks()[box.dataset.k] = box.value;
      save();
      return;
    }
    if (!box.classList.contains('lock-box')) return;
    box.value = box.value.replace(/\D/g, '');
    var form = box.form, id = form.dataset.lock, i = +box.dataset.i;
    S.drafts[id] = S.drafts[id] || [];
    S.drafts[id][i] = box.value;
    save();
    if (box.value.length >= +box.maxLength) {
      var nextBox = form.querySelector('.lock-box[data-i="' + (i + 1) + '"]');
      if (nextBox) { nextBox.focus(); nextBox.select(); }
    }
  });

  app.addEventListener('keydown', function (e) {
    var box = e.target;
    if (e.key === 'Backspace' && box.classList && box.classList.contains('lock-box') && !box.value) {
      var prev = box.form.querySelector('.lock-box[data-i="' + (+box.dataset.i - 1) + '"]');
      if (prev) { prev.focus(); e.preventDefault(); }
    }
  });

  app.addEventListener('animationend', function (e) {
    if (e.target.classList.contains('shake')) e.target.classList.remove('shake');
  });

  setInterval(tick, 500);
  render();
})();
