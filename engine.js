let streakCount = 0;
let best = 0;
function _el(id) { return document.getElementById(id); }

function _ensure(id, tag, parent) {
  let e = _el(id);
  if (!e) {
    e = document.createElement(tag);
    e.id = id;
    (parent || document.body).appendChild(e);
  }
  return e;
}

function _setup() {
  const q = _el("quiz");
  if (!q) return;
  _ensure("barlabel", "div", q);
  _ensure("barfill", "div", q);
  _ensure("streak", "div", q);
  _ensure("timer", "span", q);
  _ensure("question", "h2", q);
  _ensure("answers", "div", q);
  _ensure("feedback", "p", q);
  _ensure("next", "button", q).textContent = "Question suivante";
  _el("next").setAttribute("onclick", "nextQuestion()");
}

function updateStreak() {
  const box = _el("streak");
  if (!box) return;
  box.innerHTML = "";
  const a = document.createElement("span");
  a.textContent = "⭐ Score : " + score + " / " + currentQuestions.length;
  const b = document.createElement("span");
  b.textContent = "🔥 Série : " + streakCount;
  if (streakCount >= 2) b.className = "hot";
  box.append(a, b);
}

function updateUI() {
  const t = _el("timer");
  if (t) t.textContent = timeLeft;
  const rf = _el("ringfg");
  if (rf) rf.style.strokeDashoffset = 163.4 * (1 - timeLeft / 30);
  const r = _el("ring");
  if (r) r.classList.toggle("low", timeLeft <= 10);
  if (window.soundOn && timeLeft <= 5 && timeLeft > 0) tone(900, 0, .05, .05);
}

function showQuestion() {
  try { showQuestionInner(); }
  catch (e) { const d = document.getElementById('feedback'); if (d) d.textContent = 'ERÈ: ' + e.message; alert('ERÈ: ' + e.message + '\n' + (e.stack||'').slice(0,300)); }
}
function showQuestionInner() {
  _setup();
  answered = false;
  timeLeft = 30;
  const q = currentQuestions[index];
  if (!q) return;
  updateUI();
  updateStreak();
  _el("barlabel").textContent = "Question " + (index + 1) + " / " + currentQuestions.length;
  _el("barfill").style.width = ((index + 1) / currentQuestions.length * 100) + "%";
  _el("feedback").textContent = "";
  _el("next").classList.add("hidden");
  _el("question").textContent = (index + 1) + ". " + q.q;
  const box = _el("answers");
  box.innerHTML = "";
  q.a.forEach((ans, i) => {
    const b = document.createElement("button");
    b.className = "option";
    const L = document.createElement("span");
    L.className = "let";
    L.textContent = "ABCD"[i];
    const T = document.createElement("span");
    T.textContent = ans;
    b.append(L, T);
    b.onclick = () => checkAnswer(i);
    box.appendChild(b);
  });
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    updateUI();
    if (timeLeft <= 0) {
      clearInterval(timer);
      checkAnswer(-1);
    }
  }, 1000);
}

function checkAnswer(choice) {
  try { checkAnswerInner(choice); }
  catch (e) { alert('ERÈ repons: ' + e.message + '\n' + (e.stack||'').slice(0,300)); }
}
function checkAnswerInner(choice) {
  if (answered) return;
  answered = true;
  clearInterval(timer);
  const q = currentQuestions[index];
  document.querySelectorAll("#answers .option").forEach((b, i) => {
    b.disabled = true;
    if (i === q.correct) b.style.background = "#c8f7d0";
    else if (i === choice) b.style.background = "#ffd1d1";
  });
  const expl = q.explications ? q.explications[choice >= 0 ? choice : q.correct] : (q.explanation || "");
  let msg;
  if (choice === q.correct) {
    score++;
    streakCount++;
    if (streakCount > best) best = streakCount;
    msg = "Bonne réponse ! " + expl;
  } else {
    streakCount = 0;
    msg = (choice === -1 ? "Temps écoulé ! " : "Mauvaise réponse. ") + expl;
  }
  _el("feedback").textContent = msg;
  updateStreak();
  _el("next").classList.remove("hidden");
}
