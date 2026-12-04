// Cloudle game logic. Data lives in rounds.js.

const $ = (id) => document.getElementById(id);
const STEPS = 1000;

let state = { i: 0, scores: [], guess: 0, cameFrom: "screen-start" };

function show(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo(0, 0);
}

// ---------- number formatting ----------
function fmt(n, type) {
  if (type === "pct") return Math.round(n) + "%";
  if (n >= 1e6) {
    const m = n / 1e6;
    return (m >= 10 ? Math.round(m) : m.toFixed(1).replace(/\.0$/, "")) + " million";
  }
  return Math.round(n).toLocaleString("en-US");
}

// Round to "nice" 2 significant figures so the guess doesn't look like 31,847.
function nice(n) {
  if (n < 10) return Math.round(n);
  const p = Math.pow(10, Math.floor(Math.log10(n)) - 1);
  return Math.round(n / p) * p;
}

// ---------- slider mapping ----------
function sliderToValue(pos, r) {
  const t = pos / STEPS;
  if (r.type === "pct") return Math.round(r.min + t * (r.max - r.min));
  const lo = Math.log10(r.min), hi = Math.log10(r.max);
  return nice(Math.pow(10, lo + t * (hi - lo)));
}

// ---------- scoring ----------
function score(guess, r) {
  if (r.type === "pct") {
    const diff = Math.abs(guess - r.answer);
    if (diff <= 2) return 100;
    return Math.max(0, Math.round(100 * (1 - (diff - 2) / 38)));
  }
  const err = Math.abs(Math.log10(guess / r.answer)); // powers of 10 off
  if (err <= 0.1) return 100;                          // within ~25%
  return Math.max(0, Math.round(100 * (1 - (err - 0.1) / 1.9)));
}

function verdict(pts, guess, r) {
  const dir = guess > r.answer ? "high" : "low";
  if (pts === 100) return "Spot on.";
  if (pts >= 80) return "Really close.";
  if (r.type === "log") {
    const x = guess > r.answer ? guess / r.answer : r.answer / guess;
    return "About " + (x >= 10 ? Math.round(x) : x.toFixed(1)) + "x too " + dir + ".";
  }
  return Math.round(Math.abs(guess - r.answer)) + " points too " + dir + ".";
}

// ---------- flow ----------
function startGame() {
  state.i = 0;
  state.scores = [];
  showCard("dataCenter", () => showRound());
}

function showCard(key, next) {
  const c = INTRO_CARDS[key];
  $("card-kicker").textContent = c.kicker;
  $("card-title").textContent = c.title;
  $("card-body").innerHTML = c.body.map((p) => "<p>" + p + "</p>").join("");
  $("card-source").textContent = c.source;
  $("btn-card-next").onclick = next;
  show("screen-card");
}

function setProgress() {
  const pct = (state.i / ROUNDS.length) * 100;
  $("progress-fill").style.width = pct + "%";
  $("progress-fill-2").style.width = ((state.i + 1) / ROUNDS.length) * 100 + "%";
}

function showRound() {
  const r = ROUNDS[state.i];
  setProgress();
  $("round-kicker").textContent = "Stop " + (state.i + 1) + " of " + ROUNDS.length + " · " + r.stop;
  $("round-where").innerHTML = r.where.map((w) => "<span>" + w + "</span>").join("");
  $("round-question").textContent = r.question;
  $("guess-unit").textContent = r.unit === "%" ? "" : r.unit;
  $("slider-min").textContent = fmt(r.min, r.type);
  $("slider-max").textContent = fmt(r.max, r.type);
  $("slider").value = STEPS / 2;
  updateGuess();
  show("screen-round");
}

function updateGuess() {
  const r = ROUNDS[state.i];
  state.guess = sliderToValue(+$("slider").value, r);
  $("guess-value").textContent = fmt(state.guess, r.type);
}

function nudge(d) {
  const s = $("slider");
  s.value = Math.min(STEPS, Math.max(0, +s.value + d * 10));
  updateGuess();
}

function lockIn() {
  const r = ROUNDS[state.i];
  const pts = score(state.guess, r);
  state.scores.push(pts);

  $("reveal-kicker").textContent = "Stop " + (state.i + 1) + " of " + ROUNDS.length + " · " + r.stop;
  $("reveal-guess").textContent = fmt(state.guess, r.type) + (r.type === "pct" ? "" : " " + r.unit);
  $("reveal-answer").textContent = "~" + fmt(r.answer, r.type) + (r.type === "pct" ? "" : " " + r.unit);
  $("reveal-points").textContent = pts;
  $("reveal-points").style.color = pts >= 80 ? "var(--good)" : pts >= 40 ? "var(--mid)" : "var(--bad)";
  $("reveal-verdict").textContent = verdict(pts, state.guess, r);
  $("reveal-learn").innerHTML = r.learn.map((p) => "<p>" + p + "</p>").join("");
  $("reveal-math").textContent = r.math;
  $("reveal-assume").textContent = r.assumptions;
  $("reveal-sources").innerHTML = r.sources.map((s) => "<li>" + s + "</li>").join("");
  document.querySelector("#screen-reveal details").open = false;
  $("btn-next").textContent = state.i === ROUNDS.length - 1 ? "See my results" : "Next";
  show("screen-reveal");
}

function next() {
  state.i++;
  if (state.i >= ROUNDS.length) return showEnd();
  const r = ROUNDS[state.i];
  if (r.intro) showCard(r.intro, showRound);
  else showRound();
}

function squares() {
  return state.scores.map((p) => (p >= 80 ? "🟩" : p >= 40 ? "🟨" : "🟥")).join("");
}

function showEnd() {
  const total = state.scores.reduce((a, b) => a + b, 0);
  const tier = TIERS.find((t) => total >= t.min);
  $("end-emoji").textContent = tier.emoji;
  $("end-tier").textContent = tier.name;
  $("end-score").textContent = total;
  $("end-squares").textContent = squares();
  $("copied").hidden = true;
  state.result = "Cloudle ☁️ " + total + "/900\n" + squares() + "\n" + tier.emoji + " " + tier.name + "\n" + location.href.split("#")[0];
  show("screen-end");
}

async function share() {
  try {
    if (navigator.share) {
      await navigator.share({ text: state.result });
      return;
    }
  } catch (e) { /* user cancelled or not allowed; fall through to copy */ }
  try {
    await navigator.clipboard.writeText(state.result);
    $("copied").hidden = false;
  } catch (e) {
    window.prompt("Copy your result:", state.result);
  }
}

function openAbout() {
  state.cameFrom = document.querySelector(".screen.active").id;
  show("screen-about");
}

function buildAllSources() {
  const all = new Set();
  ROUNDS.forEach((r) => r.sources.forEach((s) => all.add(s)));
  all.add("OECD, definition of an AI system (updated 2023; explanatory memorandum Mar 2024)");
  $("all-sources").innerHTML = [...all].sort().map((s) => "<li>" + s + "</li>").join("");
}

// ---------- wire up ----------
$("btn-start").onclick = startGame;
$("slider").oninput = updateGuess;
$("btn-minus").onclick = () => nudge(-1);
$("btn-plus").onclick = () => nudge(1);
$("btn-lock").onclick = lockIn;
$("btn-next").onclick = next;
$("btn-share").onclick = share;
$("btn-again").onclick = startGame;
$("btn-about-back").onclick = () => show(state.cameFrom);
document.querySelectorAll("[data-open=about]").forEach((b) => (b.onclick = openAbout));
buildAllSources();
