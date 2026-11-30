(function () {
  "use strict";

  var STORE_KEY = "togaf10-progress-v1";
  var app = document.getElementById("app");
  var pill = document.getElementById("progressPill");
  var toastEl = null;

  /* ---------- Storage (per-browser convenience only; never required) ---------- */
  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var s = raw ? JSON.parse(raw) : null;
      if (s && typeof s === "object") return normalise(s);
    } catch (e) { /* blocked or corrupt: fall through */ }
    return normalise({});
  }
  function normalise(s) {
    return {
      lessonsDone: s.lessonsDone || {},
      answers: s.answers || {},          // questionIndex -> { correct: bool }
      attempts: s.attempts || []         // [{ date, score, total }]
    };
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { toast("Progress could not be saved in this browser."); }
  }
  var state = loadState();

  /* ---------- Helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }
  function lessonIndex(id) { for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return i; return -1; }
  function countDone() { return LESSONS.filter(function (l) { return state.lessonsDone[l.id]; }).length; }
  function updatePill() {
    var answered = Object.keys(state.answers).length;
    pill.textContent = countDone() + "/" + LESSONS.length + " lessons · " + answered + "/" + QUESTIONS.length + " Qs";
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- Views ---------- */
  function viewLearn(id) {
    if (!id) {
      var items = LESSONS.map(function (l, i) {
        var done = !!state.lessonsDone[l.id];
        return '<li><a href="#learn/' + l.id + '" class="' + (done ? "done" : "") + '">' +
          '<span><strong>' + esc(l.title) + '</strong><br><span class="meta">~' + l.minutes + ' min</span></span>' +
          '<span class="check" aria-label="' + (done ? "completed" : "not completed") + '">✓</span></a></li>';
      }).join("");
      return '<h2>Learn</h2><p class="meta">Work through the lessons in order, then take the quiz.</p><ul class="lesson-list">' + items + '</ul>';
    }
    var idx = lessonIndex(id);
    if (idx < 0) return '<p>Lesson not found.</p><a class="btn" href="#learn">Back to lessons</a>';
    var l = LESSONS[idx];
    var prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    var done = !!state.lessonsDone[l.id];
    return '<h2>' + esc(l.title) + '</h2>' +
      '<p class="meta">~' + l.minutes + ' min · Lesson ' + (idx + 1) + ' of ' + LESSONS.length + '</p>' +
      '<div class="lesson-body">' + l.html + '</div>' +
      '<div class="row">' +
        '<button class="btn" id="markDone">' + (done ? "Marked complete ✓" : "Mark lesson complete") + '</button>' +
      '</div>' +
      '<div class="nav-lesson">' +
        (prev ? '<a class="btn ghost" href="#learn/' + prev.id + '">← Previous</a>' : '<span></span>') +
        (next ? '<a class="btn" href="#learn/' + next.id + '">Next →</a>' : '<a class="btn" href="#quiz">Take the quiz →</a>') +
      '</div>';
  }

  function questionCard(qi, mode) {
    var q = QUESTIONS[qi];
    var prior = state.answers[qi];
    var locked = mode === "review" && prior !== undefined;
    var lessonTitle = (LESSONS[lessonIndex(q.lesson)] || {}).title || "";
    var opts = q.options.map(function (o, oi) {
      return '<li><button class="option" data-q="' + qi + '" data-o="' + oi + '"' + (locked ? " disabled" : "") + '>' + esc(o) + '</button></li>';
    }).join("");
    return '<div class="card" id="q' + qi + '">' +
      '<p class="meta">' + esc(lessonTitle) + '</p>' +
      '<p><strong>' + esc(q.q) + '</strong></p>' +
      '<ul class="options">' + opts + '</ul>' +
      '<div class="feedback"></div></div>';
  }

  function viewQuiz(param) {
    var mode = param && param.indexOf("lesson-") === 0 ? "lesson" : "all";
    var qs;
    if (mode === "lesson") {
      var lid = param.slice(7);
      qs = QUESTIONS.map(function (q, i) { return i; }).filter(function (i) { return QUESTIONS[i].lesson === lid; });
    } else {
      qs = QUESTIONS.map(function (q, i) { return i; });
    }
    var answeredCount = qs.filter(function (i) { return state.answers[i] !== undefined; }).length;
    var correctCount = qs.filter(function (i) { return state.answers[i] && state.answers[i].correct; }).length;
    var header = mode === "lesson"
      ? '<h2>Quiz: ' + esc((LESSONS[lessonIndex(param.slice(7))] || {}).title || "") + '</h2><a class="meta" href="#quiz">← All questions</a>'
      : '<h2>Quiz</h2><p class="meta">Pick an answer to see feedback. Your answers are saved in this browser.</p>';
    var score = '<div class="card"><div class="meta">Answered ' + answeredCount + ' of ' + qs.length + ' · Correct ' + correctCount + '</div>' +
      '<div class="bar"><span style="width:' + (qs.length ? Math.round(answeredCount / qs.length * 100) : 0) + '%"></span></div>' +
      '<div class="row"><button class="btn ghost" id="resetAnswers">Reset answers</button>' +
      (mode === "all" ? '<button class="btn" id="randomQuiz">Random 10 (fresh)</button>' : '') + '</div></div>';
    var body = qs.map(function (i) { return questionCard(i, "review"); }).join("");
    return header + score + body;
  }

  function viewProgress() {
    var lessonsPct = Math.round(countDone() / LESSONS.length * 100);
    var answered = Object.keys(state.answers);
    var correct = answered.filter(function (k) { return state.answers[k].correct; }).length;
    var pct = answered.length ? Math.round(correct / answered.length * 100) : 0;
    var lessonRows = LESSONS.map(function (l) {
      return '<tr><td>' + esc(l.title) + '</td><td>' + (state.lessonsDone[l.id] ? "✓ Done" : "Not yet") + '</td></tr>';
    }).join("");
    var attempts = state.attempts.slice(-10).reverse().map(function (a) {
      return '<tr><td>' + esc(a.date) + '</td><td>' + a.score + '/' + a.total + '</td></tr>';
    }).join("") || '<tr><td colspan="2" class="meta">No quiz runs yet.</td></tr>';
    return '<h2>Progress</h2>' +
      '<div class="card"><div class="meta">Lessons complete</div><div class="big-score">' + lessonsPct + '%</div>' +
      '<div class="bar"><span style="width:' + lessonsPct + '%"></span></div></div>' +
      '<div class="card"><div class="meta">Quiz accuracy (' + answered.length + ' answered)</div><div class="big-score">' + pct + '%</div>' +
      '<div class="bar"><span style="width:' + pct + '%"></span></div></div>' +
      '<h3>Lessons</h3><div class="table-wrap"><table><tr><th>Lesson</th><th>Status</th></tr>' + lessonRows + '</table></div>' +
      '<h3>Full-quiz runs</h3><div class="table-wrap"><table><tr><th>Date</th><th>Score</th></tr>' + attempts + '</table></div>' +
      '<div class="row"><button class="btn ghost" id="resetAll">Reset all progress</button></div>';
  }

  /* ---------- Routing ---------- */
  function route() {
    var hash = (location.hash || "#learn").slice(1);
    var parts = hash.split("/");
    var tab = parts[0] || "learn";
    var param = parts.slice(1).join("/");

    document.querySelectorAll(".tabbar a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-tab") === (tab === "quiz" ? "quiz" : tab === "progress" ? "progress" : "learn"));
    });

    var html;
    if (tab === "quiz") html = viewQuiz(param);
    else if (tab === "progress") html = viewProgress();
    else html = viewLearn(param);

    app.innerHTML = html;
    updatePill();
    window.scrollTo(0, 0);
    wire(tab);
  }

  /* ---------- Event wiring ---------- */
  function wire(tab) {
    var md = document.getElementById("markDone");
    if (md) {
      md.addEventListener("click", function () {
        var id = (location.hash || "").split("/")[1];
        state.lessonsDone[id] = true;
        saveState();
        route();
        toast("Lesson marked complete");
      });
    }

    app.querySelectorAll(".option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qi = Number(btn.getAttribute("data-q"));
        var oi = Number(btn.getAttribute("data-o"));
        var q = QUESTIONS[qi];
        if (state.answers[qi] !== undefined) return;
        var correct = oi === q.a;
        state.answers[qi] = { correct: correct };
        saveState();

        var card = document.getElementById("q" + qi);
        card.querySelectorAll(".option").forEach(function (b, bi) {
          b.disabled = true;
          if (bi === q.a) b.classList.add("correct");
          if (bi === oi && !correct) b.classList.add("wrong");
        });
        card.querySelector(".feedback").innerHTML =
          '<div class="explain"><span class="' + (correct ? "verdict-ok" : "verdict-bad") + '">' + (correct ? "Correct" : "Not quite") + '.</span> ' + esc(q.explain) + '</div>';
        updatePill();
        if (tab === "quiz" && Object.keys(state.answers).length === QUESTIONS.length) {
          recordAttemptIfFull();
        }
      });
    });

    var reset = document.getElementById("resetAnswers");
    if (reset) reset.addEventListener("click", function () {
      var param = (location.hash || "").split("/").slice(1).join("/");
      if (param.indexOf("lesson-") === 0) {
        QUESTIONS.forEach(function (q, i) { if (q.lesson === param.slice(7)) delete state.answers[i]; });
      } else {
        state.answers = {};
      }
      saveState(); route(); toast("Answers reset");
    });

    var rnd = document.getElementById("randomQuiz");
    if (rnd) rnd.addEventListener("click", function () {
      var picks = shuffle(QUESTIONS.map(function (q, i) { return i; })).slice(0, 10);
      app.innerHTML = '<h2>Random 10</h2><a class="meta" href="#quiz">← All questions</a>' +
        picks.map(function (i) { return questionCardFresh(i); }).join("");
      updatePill();
      app.querySelectorAll(".option").forEach(function (btn) { btn.addEventListener("click", function () { answerFresh(btn); }); });
    });

    var resetAll = document.getElementById("resetAll");
    if (resetAll) resetAll.addEventListener("click", function () {
      if (!confirm("Reset all lessons, answers and quiz history in this browser?")) return;
      state = normalise({}); saveState(); route(); toast("Progress reset");
    });
  }

  /* Random-10 mode answers each question fresh and does not store them,
     so it stays a practice set without changing the main accuracy figure. */
  function questionCardFresh(qi) {
    var q = QUESTIONS[qi];
    var opts = q.options.map(function (o, oi) {
      return '<li><button class="option" data-q="' + qi + '" data-o="' + oi + '">' + esc(o) + '</button></li>';
    }).join("");
    return '<div class="card" id="f' + qi + '"><p class="meta">' + esc((LESSONS[lessonIndex(q.lesson)] || {}).title || "") + '</p>' +
      '<p><strong>' + esc(q.q) + '</strong></p><ul class="options">' + opts + '</ul><div class="feedback"></div></div>';
  }
  function answerFresh(btn) {
    var qi = Number(btn.getAttribute("data-q"));
    var oi = Number(btn.getAttribute("data-o"));
    var q = QUESTIONS[qi];
    var card = document.getElementById("f" + qi);
    if (card.getAttribute("data-done")) return;
    card.setAttribute("data-done", "1");
    var correct = oi === q.a;
    card.querySelectorAll(".option").forEach(function (b, bi) {
      b.disabled = true;
      if (bi === q.a) b.classList.add("correct");
      if (bi === oi && !correct) b.classList.add("wrong");
    });
    card.querySelector(".feedback").innerHTML =
      '<div class="explain"><span class="' + (correct ? "verdict-ok" : "verdict-bad") + '">' + (correct ? "Correct" : "Not quite") + '.</span> ' + esc(q.explain) + '</div>';
  }

  function recordAttemptIfFull() {
    var score = Object.keys(state.answers).filter(function (k) { return state.answers[k].correct; }).length;
    state.attempts.push({ date: new Date().toISOString().slice(0, 10), score: score, total: QUESTIONS.length });
    saveState();
    toast("Full quiz complete: " + score + "/" + QUESTIONS.length);
  }

  /* ---------- Boot ---------- */
  window.addEventListener("hashchange", route);
  route();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("sw.js").catch(function () { /* offline support is optional */ });
  }
})();
