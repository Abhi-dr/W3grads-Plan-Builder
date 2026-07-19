/* ============================================================
   W3Grads Plan Builder (plan.html)
   ------------------------------------------------------------
   PRICING + SUBMISSION CONFIG live at the top so they are easy
   to change. All amounts are in INR.
   ============================================================ */

// --- Where lead submissions are sent (see notes at the bottom of this file) ---
const SUBMIT_CONFIG = {
  // Option A (easiest): create a free access key at https://web3forms.com
  // and paste it here. Submissions are emailed to you + stored in your dashboard.
  web3formsAccessKey: "",
  // Option B: your own endpoint (Google Apps Script web app, serverless
  // function, Supabase edge function, etc.). Receives the full JSON payload.
  endpointUrl: "",
};

const CONFIG = {
  // Program 1: Trainers Outsourcing - rate per trainer, per month
  trainerRates: {
    "DSA": 80000,
    "Full Stack": 85000,
    "AI/ML": 95000,
    "Gen AI / Agentic AI": 105000,
  },
  outsourcingYears: ["1st Year", "2nd Year", "3rd Year", "4th Year"],
  subjectsByYear: {
    "1st Year": ["DSA", "Full Stack", "AI/ML", "Gen AI / Agentic AI"],
    "2nd Year": ["DSA", "Full Stack", "AI/ML", "Gen AI / Agentic AI"],
    "3rd Year": ["DSA", "Full Stack", "AI/ML", "Gen AI / Agentic AI"],
    "4th Year": ["DSA", "Full Stack", "AI/ML", "Gen AI / Agentic AI"],
  },
  maxTrainersPerSubject: 10,

  // Program 2: DSA Workshop (flagship) - per-student pricing by batch size.
  customYears: ["2nd Year", "3rd Year", "4th Year"],
  customHours: {
    "2nd Year": [120, 250],
    "3rd Year": [120, 250],
    "4th Year": [120], // 4th year runs the focused 120-hour placement sprint
  },
  students: { min: 60, max: 1000, default: 120, step: 10 },

  // Per-student price: ₹3,500 at 60 students, sliding down to ₹2,500 at 400,
  // then flat ₹2,500 from 400 up to 1000.
  perStudent: { max: 3500, min: 2500, fromStudents: 60, toStudents: 400 },
};

/* Per-student rate for a given batch size (the curve described above). */
function perStudentRate(students) {
  const { max, min, fromStudents, toStudents } = CONFIG.perStudent;
  if (students <= fromStudents) return max;
  if (students >= toStudents) return min;
  const t = (students - fromStudents) / (toStudents - fromStudents);
  return Math.round((max - t * (max - min)) / 10) * 10; // nearest ₹10
}

/* Full 60-lecture DSA + LeetCode roadmap (from the proposal PDF).
   The first three are shown unlocked; the rest are shown locked. */
const DSA_LECTURES = [
  { t: "Introduction to DSA & Problem Solving", s: "What is DSA, why DSA for placements, time & space complexity overview, how LeetCode works", lc: "Two Sum" },
  { t: "Time & Space Complexity", s: "Big-O, Big-Omega, Big-Theta, best / worst / average case analysis", lc: "Find Maximum Number of String Pairs" },
  { t: "Arrays: Basics", s: "Declaration, traversal, insertion, deletion and array utilities", lc: "Remove Duplicates from Sorted Array" },
  { t: "Arrays: Searching Techniques" }, { t: "Arrays: Two Pointer Technique" },
  { t: "Arrays: Sliding Window" }, { t: "Strings: Fundamentals" }, { t: "Hashing Basics" },
  { t: "Recursion Basics" }, { t: "Recursion: Backtracking Intro" }, { t: "Advanced Recursion Problems" },
  { t: "Sorting Algorithms: Basics" }, { t: "Advanced Sorting Techniques" },
  { t: "Linked List: Introduction" }, { t: "Linked List: Advanced Problems" }, { t: "Doubly & Circular Linked List" },
  { t: "Stack: Fundamentals" }, { t: "Stack: Monotonic Stack" }, { t: "Queue: Fundamentals" }, { t: "Deque & Priority Queue" },
  { t: "Binary Tree: Introduction" }, { t: "Binary Tree: Level Order & Views" }, { t: "Binary Tree: Height-Based Problems" },
  { t: "Binary Search Tree: Basics" }, { t: "BST: Advanced Operations" }, { t: "Heap & Priority Queue" }, { t: "Trie (Prefix Tree)" },
  { t: "Graphs: Introduction" }, { t: "Graph Traversal: BFS & DFS" }, { t: "Graph Cycle Detection" }, { t: "Topological Sort" },
  { t: "Shortest Path Algorithms" }, { t: "Minimum Spanning Tree" }, { t: "Disjoint Set Union (Union-Find)" },
  { t: "Greedy Algorithms: Basics" }, { t: "Greedy: Interval Problems" },
  { t: "Introduction to Dynamic Programming" }, { t: "DP: 1D Problems" }, { t: "DP: 2D Problems" }, { t: "DP: Knapsack Pattern" }, { t: "DP on Strings" },
  { t: "Backtracking: Advanced" }, { t: "Bit Manipulation" }, { t: "Math & Number Theory" }, { t: "Advanced Data Structures Overview" },
  { t: "Sliding Window + DP Mix" }, { t: "Interview Patterns Revision" }, { t: "Mock Coding Round 1" }, { t: "Mock Coding Round 2" },
  { t: "Systematic LeetCode Strategy" }, { t: "Competitive Programming Concepts" }, { t: "Advanced Graph Problems" },
  { t: "DP Optimization Techniques" }, { t: "Hard DP Problems" }, { t: "Company-Specific Problems" }, { t: "Resume + DSA Mapping" },
  { t: "Final Mock Interview" }, { t: "Competitive Contest Practice" }, { t: "Complete Revision" }, { t: "Final Assessment & Roadmap" },
];

// Curriculum outlines for the trainer tracks (results page)
const CURRICULA = {
  "DSA": ["Arrays, Strings & Hashing", "Recursion & Backtracking", "Linked Lists, Stacks & Queues", "Trees & BST", "Graphs & Shortest Paths", "Dynamic Programming", "Greedy & Bit Manipulation", "Contest & Interview Practice"],
  "Full Stack": ["HTML, CSS & Responsive UI", "Modern JavaScript (ES6+)", "React & Component Architecture", "Node.js & REST APIs", "Databases (SQL & NoSQL)", "Auth, Deployment & DevOps basics", "Capstone Project", "Portfolio & Interview Prep"],
  "AI/ML": ["Python for ML", "Math & Statistics Foundations", "Data Wrangling & Visualization", "Supervised & Unsupervised Learning", "Model Evaluation & Tuning", "Deep Learning Basics", "Applied ML Project", "Interview & Case Prep"],
  "Gen AI / Agentic AI": ["LLM Foundations & Prompting", "Embeddings & RAG", "Building with APIs & Frameworks", "Agents & Tool Use", "Fine-tuning & Evaluation", "Guardrails & Deployment", "Capstone Agentic App", "Portfolio & Interview Prep"],
};

const EXECUTION = [
  { t: "On-campus delivery", d: "Structured classroom sessions by vetted industry trainers, mapped to a weekly plan." },
  { t: "Daily practice on our portal", d: "Every student practices curated problems daily, with progress tracked individually." },
  { t: "Weekly assessments & contests", d: "Regular tests and published leaderboards keep the batch competitive and accountable." },
  { t: "Mentorship & doubt support", d: "Ongoing mentoring, code reviews and doubt-clearing between sessions." },
  { t: "Reports for your placement cell", d: "Clear, per-student progress reports so your TPO always knows where the batch stands." },
];

const OUTCOMES = [
  "300+ curated LeetCode problems solved by each student",
  "Interview-ready fundamentals with a rated LeetCode profile",
  "Contest experience and a competitive leaderboard record",
  "Mock interviews and placement-drive readiness",
];

const PLACEMENT_JOURNEY = [
  { y: "1st & 2nd Year", t: "Foundations", d: "Programming fundamentals, DSA basics and a consistent daily practice habit." },
  { y: "3rd Year", t: "Skill building", d: "Advanced DSA, development skills and real project work, tracked on our portal." },
  { y: "Final Year", t: "Placement sprint", d: "Mock interviews, aptitude, resume building and full placement-drive preparation." },
];

/* ============================================================
   STATE
   ============================================================ */
const state = {
  step: 1, // 1 program, 2 configure, 3 details, 4 results
  program: null,
  outsourcing: { items: [{ year: null, subject: null, trainers: 1 }] },
  custom: { year: null, hours: null, students: CONFIG.students.default },
  lead: null,
};

const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const stage = document.getElementById("builderStage");
let activeSubmit = null;

const formBar = document.getElementById("formBar");
const fbTotal = document.getElementById("fbTotal");
const fbLabel = fbTotal.querySelector(".fb-label");
const fbValue = fbTotal.querySelector(".fb-value");
const fbAction = document.getElementById("fbAction");

const isMobile = () => window.matchMedia("(max-width: 880px)").matches;
const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fast, smooth programmatic scroll (~260ms), instant under reduced motion.
function animateScrollTo(targetY, duration = 260) {
  targetY = Math.max(0, targetY);
  const startY = window.pageYOffset || document.documentElement.scrollTop || 0;
  const dist = targetY - startY;
  if (Math.abs(dist) < 2) return;
  if (prefersReduced() || typeof performance === "undefined" || typeof requestAnimationFrame === "undefined") {
    window.scrollTo(0, targetY);
    return;
  }
  const startT = performance.now();
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  function frame(now) {
    const p = Math.min(1, (now - startT) / duration);
    window.scrollTo(0, startY + dist * ease(p));
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function smartScroll(el) {
  if (!el || typeof el.getBoundingClientRect !== "function") return;
  requestAnimationFrame(() => {
    const rect = el.getBoundingClientRect();
    const headerH = 66;
    const barH = isMobile() ? 92 : 0;
    if (rect.top >= headerH && rect.bottom <= window.innerHeight - barH) return;
    const targetY = (window.pageYOffset || 0) + rect.top - headerH - 14;
    animateScrollTo(targetY, 260);
  });
}

/* ============================================================
   PRICING HELPERS
   ============================================================ */
function outsourcingSubtotal(item) {
  if (!item.subject) return 0;
  return (CONFIG.trainerRates[item.subject] || 0) * item.trainers;
}
function outsourcingTotal() {
  return state.outsourcing.items.reduce((s, it) => s + outsourcingSubtotal(it), 0);
}
function customPricing() {
  const { hours, students } = state.custom;
  if (!hours) return null;
  const perStudent = perStudentRate(students);
  const base = CONFIG.perStudent.max;
  return { perStudent, base, savePerStudent: base - perStudent, students, total: perStudent * students };
}

/* ============================================================
   MOBILE TOTAL BAR  (per-student for DSA; total hidden until results)
   ============================================================ */
function currentMetric() {
  if (state.program === "outsourcing") {
    return { hasValue: state.outsourcing.items.some((i) => i.subject), label: "Estimated monthly", value: inr(outsourcingTotal()) + " /mo" };
  }
  if (state.program === "custom") {
    const p = customPricing();
    if (!p) return { hasValue: false };
    const hasDiscount = p.savePerStudent > 0;
    const onFire = p.students > 400;
    return {
      hasValue: true,
      label: onFire ? "🔥 Best rate" : "Per student",
      value: inr(p.perStudent),
      baseValue: hasDiscount ? inr(p.base) : null,
      saveText: hasDiscount ? `Save ${inr(p.savePerStudent)}/student` : null,
      onFire,
    };
  }
  return { hasValue: false };
}

function getBar() {
  if (state.step === 1 || state.step === 4) return { show: false };
  const m = currentMetric();
  if (state.step === 3) {
    const placement = state.program === "placement";
    return { show: true, ...m, actionLabel: placement ? "Request meeting" : "Submit request", enabled: true, run: () => activeSubmit && activeSubmit() };
  }
  let enabled = true;
  if (state.program === "outsourcing") enabled = state.outsourcing.items.some((i) => i.subject);
  else if (state.program === "custom") enabled = !!customPricing();
  return { show: true, ...m, actionLabel: "Continue", enabled, run: () => setStep(3) };
}

function updateFormBar() {
  const bar = getBar();
  if (!bar.show) { formBar.hidden = true; return; }
  formBar.hidden = false;
  if (bar.hasValue) {
    fbTotal.style.display = "";
    fbLabel.textContent = bar.label;
    if (bar.baseValue) {
      fbValue.innerHTML = `<span class="fb-base-strike">${bar.baseValue}</span> ${bar.value}`;
    } else {
      fbValue.textContent = bar.value;
    }
    // Save text badge
    let saveEl = formBar.querySelector(".fb-save");
    if (bar.saveText) {
      if (!saveEl) {
        saveEl = document.createElement("span");
        saveEl.className = "fb-save";
        fbTotal.appendChild(saveEl);
      }
      saveEl.textContent = bar.saveText;
    } else if (saveEl) {
      saveEl.remove();
    }
  } else {
    fbTotal.style.display = "none";
  }
  fbAction.textContent = bar.actionLabel;
  fbAction.disabled = !bar.enabled;
  fbAction.onclick = () => { if (bar.enabled) bar.run(); };
}

/* ============================================================
   STEP FLOW
   ============================================================ */
function setStep(n) {
  state.step = n;
  document.body.classList.toggle("result-mode", n === 4);
  renderStepper();
  render();
  animateScrollTo(0, 300);
}

function renderStepper() {
  document.querySelectorAll(".step-item").forEach((el) => {
    const ind = Number(el.dataset.stepInd);
    el.classList.toggle("is-active", ind === state.step);
    el.classList.toggle("is-done", ind < state.step || state.step === 4);
  });
}

function render() {
  stage.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "stage-anim";
  if (state.step === 1) wrap.appendChild(renderStep1());
  else if (state.step === 2) wrap.appendChild(renderStep2());
  else if (state.step === 3) wrap.appendChild(renderStep3());
  else wrap.appendChild(renderResults());
  stage.appendChild(wrap);
  updateFormBar();
}

/* ---------- STEP 1: choose program (auto-advances) ---------- */
function renderStep1() {
  const el = document.createElement("div");
  el.innerHTML = `
    <p class="stage-title">Which program does your college need?</p>
    <p class="stage-sub">Tap a program to continue. You can combine programs later on the scope call.</p>
    <div class="choice-grid">
      <button type="button" class="choice-card" data-prog="outsourcing">
        <span class="cc-tag">Trainers</span>
        <h4>Trainer Outsourcing</h4>
        <p>Vetted industry trainers on campus for DSA, Full Stack, AI/ML and Gen AI.</p>
      </button>
      <button type="button" class="choice-card" data-prog="custom">
        <span class="cc-tag cc-tag-new">New</span>
        <h4>DSA Workshop</h4>
        <p>Our DSA + LeetCode roadmap, sized to your batch, with per-student pricing.</p>
      </button>
      <button type="button" class="choice-card" data-prog="placement">
        <span class="cc-tag">Placements</span>
        <h4>Placement Plugin Program</h4>
        <p>Hand us a cohort of 60 to 100 students and we own their placement journey.</p>
      </button>
    </div>
  `;
  el.querySelectorAll(".choice-card").forEach((card) => {
    card.addEventListener("click", () => { state.program = card.dataset.prog; setStep(2); });
  });
  return el;
}

/* ---------- STEP 2 ---------- */
function renderStep2() {
  if (state.program === "outsourcing") return renderOutsourcing();
  if (state.program === "custom") return renderCustom();
  return renderPlacement();
}

/* --- 2a. Trainer Outsourcing --- */
function renderOutsourcing() {
  const el = document.createElement("div");
  el.innerHTML = `
    <p class="stage-title">Configure your trainer requirement</p>
    <p class="stage-sub">Pick the year and subject, then set how many trainers you need. Add as many programs as you want.</p>
    <div class="config-grid">
      <div id="progList"></div>
      <aside id="summaryBox"></aside>
    </div>
    <div class="stage-nav">
      <button type="button" class="btn-back" id="backBtn">Back</button>
      <button type="button" class="btn btn-primary btn-md stage-primary" id="nextBtn">Continue to details</button>
    </div>
  `;
  const list = el.querySelector("#progList");

  function drawItems() {
    list.innerHTML = "";
    state.outsourcing.items.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "prog-item";
      const subjects = item.year ? CONFIG.subjectsByYear[item.year] : [];
      card.innerHTML = `
        <div class="prog-item-head">
          <span class="prog-item-title">Program ${idx + 1}</span>
          ${state.outsourcing.items.length > 1 ? `<button type="button" class="prog-remove" data-idx="${idx}">Remove</button>` : ""}
        </div>
        <div class="field-block">
          <label class="field-label">Select year</label>
          <div class="opt-row" data-role="year">
            ${CONFIG.outsourcingYears.map((y) => `<button type="button" class="opt-pill ${item.year === y ? "selected" : ""}" data-val="${y}">${y}</button>`).join("")}
          </div>
        </div>
        <div class="field-block" data-block="subject" ${item.year ? "" : "hidden"}>
          <label class="field-label">Select subject</label>
          <div class="opt-row" data-role="subject">
            ${subjects.map((s) => `<button type="button" class="opt-pill ${item.subject === s ? "selected" : ""}" data-val="${s}">${s}</button>`).join("")}
          </div>
        </div>
        <div class="field-block" data-block="trainers" ${item.subject ? "" : "hidden"} style="margin-bottom:0">
          <label class="field-label">Number of trainers</label>
          <div class="counter">
            <button type="button" data-act="dec" ${item.trainers <= 1 ? "disabled" : ""} aria-label="Decrease trainers">−</button>
            <span class="counter-val">${item.trainers}</span>
            <button type="button" data-act="inc" ${item.trainers >= CONFIG.maxTrainersPerSubject ? "disabled" : ""} aria-label="Increase trainers">+</button>
          </div>
          <p class="field-hint">${item.subject ? `${inr(CONFIG.trainerRates[item.subject])} per trainer, per month` : ""}</p>
        </div>
        ${item.subject ? `
        <div class="prog-subtotal">
          <span>${item.trainers} trainer${item.trainers > 1 ? "s" : ""} · ${item.subject} · ${item.year}</span>
          <strong>${inr(outsourcingSubtotal(item))}/mo</strong>
        </div>` : ""}
      `;
      card.querySelectorAll('[data-role="year"] .opt-pill').forEach((pill) => {
        pill.addEventListener("click", () => {
          item.year = pill.dataset.val;
          if (!CONFIG.subjectsByYear[item.year].includes(item.subject)) item.subject = null;
          drawItems(); drawSummary();
          smartScroll(list.querySelectorAll(".prog-item")[idx].querySelector('[data-block="subject"]'));
        });
      });
      card.querySelectorAll('[data-role="subject"] .opt-pill').forEach((pill) => {
        pill.addEventListener("click", () => {
          item.subject = pill.dataset.val; drawItems(); drawSummary();
          smartScroll(list.querySelectorAll(".prog-item")[idx].querySelector('[data-block="trainers"]'));
        });
      });
      card.querySelectorAll(".counter button").forEach((b) => {
        b.addEventListener("click", () => {
          if (b.dataset.act === "inc" && item.trainers < CONFIG.maxTrainersPerSubject) item.trainers++;
          if (b.dataset.act === "dec" && item.trainers > 1) item.trainers--;
          drawItems(); drawSummary();
        });
      });
      const rm = card.querySelector(".prog-remove");
      if (rm) rm.addEventListener("click", () => { state.outsourcing.items.splice(idx, 1); drawItems(); drawSummary(); });
      list.appendChild(card);
    });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-program-btn";
    addBtn.textContent = "+ Add Another Program";
    addBtn.addEventListener("click", () => {
      state.outsourcing.items.push({ year: null, subject: null, trainers: 1 });
      drawItems(); drawSummary();
      smartScroll(list.querySelectorAll(".prog-item")[state.outsourcing.items.length - 1]);
    });
    list.appendChild(addBtn);
  }

  function drawSummary() {
    const box = el.querySelector("#summaryBox");
    const valid = state.outsourcing.items.filter((it) => it.subject);
    const rows = valid.map((it) =>
      `<div class="summary-row"><span>${it.subject} · ${it.year} · ${it.trainers} trainer${it.trainers > 1 ? "s" : ""}</span><span>${inr(outsourcingSubtotal(it))}</span></div>`
    ).join("");
    box.innerHTML = `
      <div class="summary-card">
        <h4>Your plan estimate</h4>
        ${valid.length ? `<div class="summary-rows">${rows}</div>
        <div class="summary-total"><span class="st-label">Estimated monthly</span><span class="st-value">${inr(outsourcingTotal())}</span></div>`
        : `<p class="summary-empty">Select a year and subject to see your estimate.</p>`}
        <p class="summary-note">Covers trainer delivery and student portal access. Final quote is confirmed on the scope call.</p>
      </div>`;
    el.querySelector("#nextBtn").toggleAttribute("disabled", !valid.length);
    updateFormBar();
  }

  drawItems();
  drawSummary();
  el.querySelector("#backBtn").addEventListener("click", () => setStep(1));
  el.querySelector("#nextBtn").addEventListener("click", () => setStep(3));
  return el;
}

/* --- 2b. DSA Workshop (per-student pricing; total hidden until results) --- */
/* ============================================================
   NON-LINEAR SLIDER
   Visual zones are equal thirds (~33% each):
     Zone 1 (blue):   60  – 119  → logical  0–99
     Zone 2 (green):  120 – 400  → logical 100–199
     Zone 3 (amber):  401 – 1000 → logical 200–300

   The <input type="range"> runs 0–300 (logical).
   We convert logical ↔ student count on every event.
   ============================================================ */
const SLIDER_LOGICAL_MAX = 300;

// Zone breakpoints in logical units (each zone = 100 logical steps)
const ZONE_BREAKS = { z1End: 99, z2End: 199 }; // 0-99 blue, 100-199 green, 200-300 amber

const SLIDER_CHECKPOINTS = [
  { val: 60,   label: "60",   zone: "blue"  },
  { val: 120,  label: "120",  zone: "green" },
  { val: 400,  label: "400",  zone: "green" },
  { val: 1000, label: "1000", zone: "orange"},
];

/* Students → logical slider position (0–300) */
function studentsToLogical(s) {
  if (s <= 60)   return 0;
  if (s < 120)   return Math.round(((s - 60) / (120 - 60)) * 99);         // 0–99
  if (s <= 400)  return Math.round(100 + ((s - 120) / (400 - 120)) * 99); // 100–199
  return          Math.round(200 + ((s - 400) / (1000 - 400)) * 100);      // 200–300
}

/* Logical slider position → students */
function logicalToStudents(l) {
  l = Math.max(0, Math.min(SLIDER_LOGICAL_MAX, l));
  if (l <= 99)  return Math.round(60  + (l / 99) * (120 - 60));
  if (l <= 199) return Math.round(120 + ((l - 100) / 99) * (400 - 120));
  return         Math.round(400 + ((l - 200) / 100) * (1000 - 400));
}

function sliderZoneForValue(v) {
  if (v < 120) return "blue";
  if (v <= 400) return "green";
  return "orange";
}

/* Gradient uses logical % directly (each zone is exactly 1/3 of track) */
function sliderTrackGradient(students) {
  const logical = studentsToLogical(students);
  const thumbPct = (logical / SLIDER_LOGICAL_MAX) * 100;

  // Zone boundaries in visual %
  const p1 = (99  / SLIDER_LOGICAL_MAX) * 100;  // ~33%
  const p2 = (199 / SLIDER_LOGICAL_MAX) * 100;  // ~66%

  const BLUE   = "#2D22C6";
  const GREEN  = "#22a861";
  const AMBER  = "#f59e0b";   // warm amber — fire vibe, not red
  const TRACK  = "var(--sky)";

  const segs = [];
  if (thumbPct <= p1) {
    segs.push(`${BLUE} 0%, ${BLUE} ${thumbPct.toFixed(2)}%`);
  } else if (thumbPct <= p2) {
    segs.push(`${BLUE} 0%, ${BLUE} ${p1.toFixed(2)}%`);
    segs.push(`${GREEN} ${p1.toFixed(2)}%, ${GREEN} ${thumbPct.toFixed(2)}%`);
  } else {
    segs.push(`${BLUE} 0%, ${BLUE} ${p1.toFixed(2)}%`);
    segs.push(`${GREEN} ${p1.toFixed(2)}%, ${GREEN} ${p2.toFixed(2)}%`);
    segs.push(`${AMBER} ${p2.toFixed(2)}%, ${AMBER} ${thumbPct.toFixed(2)}%`);
  }
  segs.push(`${TRACK} ${thumbPct.toFixed(2)}%, ${TRACK} 100%`);

  return `linear-gradient(to right, ${segs.join(", ")})`;
}

function renderCustom() {
  const el = document.createElement("div");
  el.innerHTML = `
    <p class="stage-title">Design your DSA Workshop</p>
    <div class="config-grid">
      <div>
        <div class="field-block">
          <label class="field-label">Select year</label>
          <div class="opt-row" data-role="year">
            ${CONFIG.customYears.map((y) => `<button type="button" class="opt-pill ${state.custom.year === y ? "selected" : ""}" data-val="${y}">${y}</button>`).join("")}
          </div>
        </div>
        <div class="field-block" id="hoursBlock" ${state.custom.year ? "" : "hidden"}>
          <label class="field-label">Program length</label>
          <div class="opt-row" data-role="hours"></div>
          <p class="field-hint" id="hoursHint"></p>
        </div>
        <div class="field-block" id="studentsBlock" ${state.custom.hours ? "" : "hidden"}>
          <label class="field-label">Number of students</label>
          <div class="slider-wrap">
            <span class="slider-value" id="studentsVal">${state.custom.students}</span>
            <div class="slider-zone-track" id="sliderZoneTrack">
              <input type="range" id="studentsRange" min="0" max="${SLIDER_LOGICAL_MAX}" step="1" value="${studentsToLogical(state.custom.students)}" aria-label="Number of students" />
              <div class="slider-checkpoints" id="sliderCheckpoints"></div>
            </div>
            <div class="slider-zone-labels" data-active="${sliderZoneForValue(state.custom.students)}">
              <span class="szl szl-blue">Starter</span>
              <span class="szl szl-green">Volume deal</span>
              <span class="szl szl-orange">Best rate locked</span>
            </div>
          </div>
        </div>
      </div>
      <aside id="summaryBox"></aside>
    </div>
    <div class="stage-nav">
      <button type="button" class="btn-back" id="backBtn">Back</button>
      <button type="button" class="btn btn-primary btn-md stage-primary" id="nextBtn">Continue to details</button>
    </div>
  `;

  const hoursRow = el.querySelector('[data-role="hours"]');
  const hoursHint = el.querySelector("#hoursHint");
  const range = el.querySelector("#studentsRange");

  function drawHours() {
    const block = el.querySelector("#hoursBlock");
    if (!state.custom.year) { block.setAttribute("hidden", ""); return; }
    block.removeAttribute("hidden");
    const opts = CONFIG.customHours[state.custom.year];
    if (state.custom.hours && !opts.includes(state.custom.hours)) state.custom.hours = null;
    hoursRow.innerHTML = opts.map((h) => `<button type="button" class="opt-pill ${state.custom.hours === h ? "selected" : ""}" data-val="${h}">${h} hours</button>`).join("");
    hoursHint.textContent = state.custom.year === "4th Year"
      ? "4th year batches run the focused 120-hour placement sprint."
      : "120 hours builds strong fundamentals. 250 hours adds deeper practice and more mock rounds.";
    hoursRow.querySelectorAll(".opt-pill").forEach((pill) => {
      pill.addEventListener("click", () => { state.custom.hours = Number(pill.dataset.val); drawAll(); smartScroll(el.querySelector("#studentsBlock")); });
    });
  }

  function drawCheckpoints() {
    const cpContainer = el.querySelector("#sliderCheckpoints");
    if (!cpContainer) return;
    cpContainer.innerHTML = "";
    SLIDER_CHECKPOINTS.forEach((cp) => {
      // Position based on logical coordinate so checkpoints sit at exact zone boundaries
      const logPos = studentsToLogical(cp.val);
      const pct = (logPos / SLIDER_LOGICAL_MAX) * 100;
      const isActive = state.custom.students === cp.val;
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `slider-cp slider-cp-${cp.zone}${isActive ? " active" : ""}`;
      dot.style.left = `${pct}%`;
      dot.setAttribute("aria-label", `Set to ${cp.val} students`);
      dot.title = `${cp.val} students`;
      const lbl = document.createElement("span");
      lbl.className = "slider-cp-label";
      lbl.textContent = cp.label;
      dot.appendChild(lbl);
      dot.addEventListener("click", () => {
        state.custom.students = cp.val;
        drawAll();
      });
      cpContainer.appendChild(dot);
    });
  }

  function drawStudents() {
    const block = el.querySelector("#studentsBlock");
    if (!state.custom.hours) { block.setAttribute("hidden", ""); return; }
    block.removeAttribute("hidden");
    const valEl = el.querySelector("#studentsVal");
    const zone = sliderZoneForValue(state.custom.students);
    const isOnFire = state.custom.students > 400;

    // Student count display — fireball when 400+
    if (isOnFire) {
      valEl.innerHTML = `🔥 ${state.custom.students} <span class="slider-fire-tag">Best rate!</span>`;
    } else {
      valEl.textContent = state.custom.students;
    }

    // Sync range to logical position
    const logPos = studentsToLogical(state.custom.students);
    if (Number(range.value) !== logPos) range.value = logPos;

    // Apply zone-colored gradient
    range.style.background = sliderTrackGradient(state.custom.students);
    // Thumb border color by zone
    range.dataset.zone = zone;
    // Zone label bar
    const zoneLabels = el.querySelector(".slider-zone-labels");
    if (zoneLabels) zoneLabels.dataset.active = zone;
    // Slider-value colour class
    valEl.className = "slider-value" + (zone !== "blue" ? ` zone-${zone}` : "");
    drawCheckpoints();
  }

  function drawSummary() {
    const box = el.querySelector("#summaryBox");
    const p = customPricing();
    box.innerHTML = `
      <div class="summary-card">
        <h4>Your workshop pricing</h4>
        ${p ? `
        <div class="summary-rows">
          <div class="summary-row"><span>Course</span><span>DSA + LeetCode</span></div>
          <div class="summary-row"><span>Year</span><span>${state.custom.year}</span></div>
          <div class="summary-row"><span>Program length</span><span>${state.custom.hours} hours</span></div>
          <div class="summary-row"><span>Students</span><span>${state.custom.students}</span></div>
          <div class="summary-row summary-row-save" style="${p.savePerStudent > 0 ? "" : "visibility:hidden"}"><span>Volume pricing</span><span>−${inr(p.savePerStudent > 0 ? p.savePerStudent : CONFIG.perStudent.max - CONFIG.perStudent.min)}/student</span></div>
        </div>
        <div class="summary-total"><span class="st-label">Per student</span><span class="st-value">${inr(p.perStudent)}</span></div>`
        : `<p class="summary-empty">Choose year and length to see pricing.</p>`}
        <p class="summary-note">Per-student pricing includes on-campus delivery, our portal, contests and progress reports. Your total is shared on the final step.</p>
      </div>`;
    el.querySelector("#nextBtn").toggleAttribute("disabled", !p);
    updateFormBar();
  }

  function drawAll() {
    el.querySelectorAll('[data-role="year"] .opt-pill').forEach((pill) => pill.classList.toggle("selected", pill.dataset.val === state.custom.year));
    drawHours(); drawStudents(); drawSummary();
  }

  el.querySelectorAll('[data-role="year"] .opt-pill').forEach((pill) => {
    pill.addEventListener("click", () => { state.custom.year = pill.dataset.val; drawAll(); smartScroll(el.querySelector("#hoursBlock")); });
  });
  range.addEventListener("input", () => { state.custom.students = logicalToStudents(Number(range.value)); drawStudents(); drawSummary(); });

  drawAll();
  el.querySelector("#backBtn").addEventListener("click", () => setStep(1));
  el.querySelector("#nextBtn").addEventListener("click", () => setStep(3));
  return el;
}

/* --- 2c. Placement Plugin (continue lives in stage-nav, rightmost) --- */
function renderPlacement() {
  const el = document.createElement("div");
  el.innerHTML = `
    <p class="stage-title">Placement Plugin Program</p>
    <p class="stage-sub">The simplest way to guarantee outcomes for a focused cohort.</p>
    <div class="placement-panel">
      <div>
        <p style="color: var(--ink); font-size: 1rem;">Your college nominates a cohort of <strong>60 to 100 students</strong>, from first year through final year. From that point, their placement journey is our responsibility.</p>
        <div class="placement-points check-list" style="margin-top: 22px;">
          <li>Complete training across DSA and development, matched to each student's level</li>
          <li>Personal monitoring, leaderboards and contests on our portal</li>
          <li>Interview preparation, mock interviews and placement-drive readiness</li>
          <li>Regular progress reports to your training and placement cell</li>
        </div>
      </div>
      <div class="placement-cta-card">
        <h4>Let's plan your cohort</h4>
        <p>Cohort programs are scoped per college. Share your details and we will set up a meeting with your placement cell.</p>
      </div>
    </div>
    <div class="stage-nav">
      <button type="button" class="btn-back" id="backBtn">Back</button>
      <button type="button" class="btn btn-primary btn-md stage-primary" id="nextBtn">Schedule a meeting</button>
    </div>
  `;
  el.querySelector("#backBtn").addEventListener("click", () => setStep(1));
  el.querySelector("#nextBtn").addEventListener("click", () => setStep(3));
  return el;
}

/* ---------- STEP 3: details ---------- */
function planSummaryHTML(withTotal) {
  if (state.program === "outsourcing") {
    const valid = state.outsourcing.items.filter((it) => it.subject);
    const rows = valid.map((it) => `<div class="summary-row"><span>${it.subject} · ${it.year} · ${it.trainers} trainer${it.trainers > 1 ? "s" : ""}</span><span>${inr(outsourcingSubtotal(it))}</span></div>`).join("");
    return `<div class="summary-rows"><div class="summary-row"><span>Program</span><span>Trainer Outsourcing</span></div>${rows}</div>
      <div class="summary-total"><span class="st-label">Estimated monthly</span><span class="st-value">${inr(outsourcingTotal())}</span></div>`;
  }
  if (state.program === "custom") {
    const p = customPricing();
    if (!p) return "";
    return `<div class="summary-rows">
        <div class="summary-row"><span>Program</span><span>DSA Workshop</span></div>
        <div class="summary-row"><span>Year</span><span>${state.custom.year}</span></div>
        <div class="summary-row"><span>Length · Students</span><span>${state.custom.hours}h · ${state.custom.students}</span></div>
        <div class="summary-row"><span>Per student</span><span>${inr(p.perStudent)}</span></div>
        ${withTotal ? `<div class="summary-row summary-row-save"><span>Batch of ${p.students}</span><span>${inr(p.perStudent)} × ${p.students}</span></div>` : ""}
      </div>
      ${withTotal
        ? `<div class="summary-total"><span class="st-label">Estimated total</span><span class="st-value">${inr(p.total)}</span></div>`
        : `<div class="summary-total"><span class="st-label">Per student</span><span class="st-value">${inr(p.perStudent)}</span></div>`}`;
  }
  return `<div class="summary-rows">
      <div class="summary-row"><span>Program</span><span>Placement Plugin</span></div>
      <div class="summary-row"><span>Cohort size</span><span>60 to 100 students</span></div>
      <div class="summary-row"><span>Next step</span><span>Scoping meeting</span></div>
    </div>`;
}

function renderStep3() {
  const isPlacement = state.program === "placement";
  const el = document.createElement("div");
  el.innerHTML = `
    <p class="stage-title">${isPlacement ? "Schedule your meeting" : "Almost done, share your details"}</p>
    <p class="stage-sub">${isPlacement ? "Tell us who to reach out to and we will set up the meeting within 24 hours." : "We will review your plan and get back to you with a formal proposal."}</p>
    <div class="contact-grid">
      <form class="form-grid" id="leadForm" novalidate>
        <div class="form-field">
          <label for="fullName">Full name <span class="req">*</span></label>
          <input type="text" id="fullName" name="fullName" placeholder="e.g. Dr. Rajesh Verma" autocomplete="name" required />
          <span class="field-error" id="err-fullName">Please enter your full name.</span>
        </div>
        <div class="form-field">
          <label for="email">Email <span class="req">*</span></label>
          <input type="email" id="email" name="email" placeholder="you@college.edu" autocomplete="email" required />
          <span class="field-error" id="err-email">Please enter a valid email address.</span>
        </div>
        <div class="form-field">
          <label for="phone">Phone number <span class="req">*</span></label>
          <input type="tel" id="phone" name="phone" placeholder="10-digit mobile number" autocomplete="tel" inputmode="numeric" required />
          <span class="field-error" id="err-phone">Please enter a valid 10-digit phone number.</span>
        </div>
        <div class="form-field">
          <label for="college">College name <span class="req">*</span></label>
          <input type="text" id="college" name="college" placeholder="e.g. PSIT Kanpur" autocomplete="organization" required />
          <span class="field-error" id="err-college">Please enter your college name.</span>
        </div>
        <div class="form-actions">
          <button type="button" class="btn-back" id="backBtn">Back</button>
          <button type="submit" class="btn btn-primary btn-md stage-primary" id="submitBtn">${isPlacement ? "Request Meeting" : "Submit Plan Request"}</button>
        </div>
      </form>
      <aside>
        <div class="summary-card">
          <h4>Plan summary</h4>
          ${planSummaryHTML(false)}
          <p class="summary-note">Submitting this form does not commit you to anything. It starts a conversation.</p>
        </div>
      </aside>
    </div>
  `;

  el.querySelector("#backBtn").addEventListener("click", () => setStep(2));

  const form = el.querySelector("#leadForm");
  const fields = {
    fullName: (v) => v.trim().length >= 3,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    phone: (v) => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")),
    college: (v) => v.trim().length >= 2,
  };

  Object.keys(fields).forEach((id) => {
    const input = form.querySelector("#" + id);
    input.addEventListener("blur", () => {
      const ok = fields[id](input.value);
      input.classList.toggle("invalid", !ok && input.value !== "");
      form.querySelector("#err-" + id).classList.toggle("show", !ok && input.value !== "");
    });
    input.addEventListener("input", () => {
      input.classList.remove("invalid");
      form.querySelector("#err-" + id).classList.remove("show");
    });
  });

  function doSubmit() {
    let firstInvalid = null, allOk = true;
    Object.keys(fields).forEach((id) => {
      const input = form.querySelector("#" + id);
      const ok = fields[id](input.value);
      input.classList.toggle("invalid", !ok);
      form.querySelector("#err-" + id).classList.toggle("show", !ok);
      if (!ok && !firstInvalid) firstInvalid = input;
      allOk = allOk && ok;
    });
    if (!allOk) { firstInvalid.focus(); return; }

    const submitBtn = form.querySelector("#submitBtn");
    submitBtn.innerHTML = `<span class="spinner"></span> Submitting...`;
    submitBtn.setAttribute("disabled", "");
    fbAction.disabled = true;
    fbAction.textContent = "Submitting...";

    const val = (id) => form.querySelector("#" + id).value.trim();
    state.lead = { fullName: val("fullName"), email: val("email"), phone: val("phone"), college: val("college") };

    const planText =
      state.program === "outsourcing"
        ? state.outsourcing.items.filter((i) => i.subject).map((i) => `${i.trainers}× ${i.subject} (${i.year})`).join(", ") + ` — ${inr(outsourcingTotal())}/mo`
        : state.program === "custom"
        ? (() => { const p = customPricing(); return `DSA Workshop, ${state.custom.year}, ${state.custom.hours}h, ${p.students} students @ ${inr(p.perStudent)}/student — total ${inr(p.total)}`; })()
        : "Placement Plugin (cohort of 60-100 students)";

    const payload = {
      submittedAt: new Date().toISOString(),
      program: state.program,
      details: state.lead,
      planText,
      plan: state.program === "outsourcing"
        ? { items: state.outsourcing.items.filter((i) => i.subject), estimatedMonthly: outsourcingTotal() }
        : state.program === "custom"
        ? { ...state.custom, pricing: customPricing() }
        : { type: "placement-plugin", cohort: "60-100 students" },
    };
    console.log("Lead payload:", payload);

    // Send the lead somewhere durable, then show the results page. If nothing is
    // configured, we skip the network call and just advance (demo mode).
    (async () => {
      try {
        if (SUBMIT_CONFIG.web3formsAccessKey) {
          await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: SUBMIT_CONFIG.web3formsAccessKey,
              subject: `New W3grads enquiry — ${state.lead.college}`,
              from_name: "W3grads website",
              name: state.lead.fullName, email: state.lead.email, phone: state.lead.phone,
              college: state.lead.college, program: state.program, plan: planText,
            }),
          });
        } else if (SUBMIT_CONFIG.endpointUrl) {
          await fetch(SUBMIT_CONFIG.endpointUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        }
      } catch (e) {
        console.error("Lead submission failed:", e);
      } finally {
        setStep(4);
      }
    })();
  }

  activeSubmit = doSubmit;
  form.addEventListener("submit", (e) => { e.preventDefault(); doSubmit(); });
  return el;
}

/* ---------- STEP 4: RESULTS (thank you + curriculum + proposal) ---------- */
function dsaCurriculumHTML() {
  const unlocked = DSA_LECTURES.slice(0, 3);
  const lockedPreview = DSA_LECTURES.slice(3, 12);
  const remaining = DSA_LECTURES.length - 3 - lockedPreview.length;
  return `
    <div class="res-block">
      <h3>The curriculum we follow</h3>
      <p class="res-sub">Our DSA + LeetCode roadmap: ${DSA_LECTURES.length} lectures, 300+ curated problems. First lectures previewed below.</p>
      <div class="lec-unlocked">
        ${unlocked.map((l, i) => `
          <div class="lec-card">
            <div class="lec-head"><span class="lec-num">Lecture ${i + 1}</span><span class="lec-open">Included</span></div>
            <h4>${l.t}</h4>
            <p>${l.s}</p>
            <span class="lec-lc">In-class LeetCode: ${l.lc}</span>
          </div>`).join("")}
      </div>
      <div class="lec-locked-wrap">
        <div class="lec-locked-head">
          <span>Locked lectures</span>
          <span class="lec-locked-sub">Unlock the full roadmap in the proposal</span>
        </div>
        <div class="lec-locked">
          ${lockedPreview.map((l, i) => `
            <div class="lec-lock-row">
              <span class="lec-num">Lecture ${i + 4}</span>
              <span class="lec-lock-title">${l.t}</span>
              <span class="lec-lock-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
            </div>`).join("")}
        </div>
        <div class="lec-more">+ ${remaining} more lectures, mock interviews and company-specific prep</div>
      </div>
      <button type="button" class="btn btn-primary btn-md lec-download" data-download-proposal>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>
        Download proposal (PDF)
      </button>
    </div>`;
}

function resultCurriculumHTML() {
  if (state.program === "custom") return dsaCurriculumHTML();
  if (state.program === "outsourcing") {
    const subjects = [...new Set(state.outsourcing.items.filter((i) => i.subject).map((i) => i.subject))];
    return `
      <div class="res-block">
        <h3>The curriculum we follow</h3>
        <p class="res-sub">Structured tracks for the subjects you selected.</p>
        <div class="curr-tracks">
          ${subjects.map((s) => `
            <div class="curr-track">
              <h4>${s}</h4>
              <ul>${CURRICULA[s].map((m) => `<li>${m}</li>`).join("")}</ul>
            </div>`).join("")}
        </div>
      </div>`;
  }
  return `
    <div class="res-block">
      <h3>The placement journey we run</h3>
      <p class="res-sub">A year-by-year roadmap from foundations to placement.</p>
      <div class="journey">
        ${PLACEMENT_JOURNEY.map((s) => `
          <div class="journey-step">
            <span class="js-year">${s.y}</span>
            <span class="js-line" aria-hidden="true"></span>
            <div class="js-body"><h4>${s.t}</h4><p>${s.d}</p></div>
          </div>`).join("")}
      </div>
    </div>`;
}

function renderResults() {
  const el = document.createElement("div");
  const name = state.lead && state.lead.college ? state.lead.college : "your college";
  const isPlacement = state.program === "placement";

  el.innerHTML = `
    <div class="result-hero">
      <div class="success-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg>
      </div>
      <h2>Thank you! We've received your details.</h2>
      <p>Our team will review the plan for <strong>${name}</strong> and get back to you <strong>within 24 hours</strong>${isPlacement ? " to schedule your meeting" : ""}. Here's exactly what we'll deliver.</p>
    </div>

    <div class="result-body">
      <div class="res-block">
        <h3>What your students will get</h3>
        <div class="outcome-grid">
          ${OUTCOMES.map((o) => `<div class="outcome-item"><span class="oi-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4 10-10"/></svg></span>${o}</div>`).join("")}
        </div>
      </div>

      ${resultCurriculumHTML()}

      <div class="res-block">
        <h3>How we execute</h3>
        <div class="exec-list">
          ${EXECUTION.map((e, i) => `
            <div class="exec-item">
              <span class="exec-num">${i + 1}</span>
              <div><h4>${e.t}</h4><p>${e.d}</p></div>
            </div>`).join("")}
        </div>
      </div>

      <div class="res-summary">
        <div class="summary-card">
          <h4>Your plan summary</h4>
          ${planSummaryHTML(true)}
          <p class="summary-note">Final quote is confirmed on a short scope call. This estimate is indicative.</p>
        </div>
        <div class="res-cta">
          <h4>What happens next</h4>
          <p>Our team reaches out within 24 hours to confirm scope, finalize the syllabus and share a formal proposal.</p>
          <button type="button" class="btn btn-ghost btn-md" data-download-proposal>Download proposal (PDF)</button>
          <a href="index.html" class="btn btn-primary btn-md">Back to W3grads</a>
        </div>
      </div>
    </div>
  `;

  // Generate the proposal PDF on demand (pricing + execution + platform only)
  el.querySelectorAll("[data-download-proposal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!global_hasProposalLib()) return;
      const original = btn.innerHTML;
      btn.disabled = true;
      try {
        window.W3Proposal.download(proposalData());
      } catch (err) {
        console.error("Proposal generation failed:", err);
      } finally {
        btn.disabled = false;
        btn.innerHTML = original;
      }
    });
  });
  return el;
}

function global_hasProposalLib() {
  if (window.W3Proposal && typeof window.W3Proposal.download === "function") return true;
  console.error("proposal.js not loaded - cannot generate the PDF.");
  return false;
}

/* Data handed to the PDF generator. Commercial terms only - no curriculum. */
function proposalData() {
  const lead = state.lead || {};
  const base = {
    college: lead.college || "Your college",
    contactName: lead.fullName || "-",
    email: lead.email || "-",
    phone: lead.phone || "-",
  };

  if (state.program === "custom") {
    const p = customPricing();
    return Object.assign(base, {
      programTitle: "DSA Workshop (DSA + LeetCode roadmap)",
      configRows: [
        ["Target year", state.custom.year || "-"],
        ["Program length", `${state.custom.hours} hours`],
        ["Batch size", `${p.students} students`],
      ],
      pricingRows: [
        ["Standard rate per student", inr(p.base)],
        ["Volume rate for this batch", inr(p.perStudent)],
        ["Saving per student", inr(p.savePerStudent)],
        ["Batch size", `${p.students} students`],
        ["Total programme value", `${inr(p.perStudent)} x ${p.students}`],
      ],
      headline: { label: "Estimated total", value: inr(p.total) },
    });
  }

  if (state.program === "outsourcing") {
    const items = state.outsourcing.items.filter((i) => i.subject);
    return Object.assign(base, {
      programTitle: "Trainer Outsourcing",
      configRows: items.map((i) => [`${i.subject} (${i.year})`, `${i.trainers} trainer${i.trainers > 1 ? "s" : ""}`]),
      pricingRows: items.map((i) => [`${i.subject} - ${i.trainers} x ${inr(CONFIG.trainerRates[i.subject])}`, `${inr(outsourcingSubtotal(i))} / month`]),
      headline: { label: "Estimated monthly", value: inr(outsourcingTotal()) },
    });
  }

  return Object.assign(base, {
    programTitle: "Placement Plugin Program",
    configRows: [
      ["Cohort size", "60 to 100 students"],
      ["Coverage", "First year through final year"],
      ["Scope", "Training, monitoring, contests and interview preparation"],
    ],
    pricingRows: [["Commercials", "Scoped per college on the meeting"]],
    headline: null,
    note: "Placement Plugin engagements are priced per college after a scoping meeting with your placement cell.",
  });
}

/* ============================================================
   INIT
   ============================================================ */
(function init() {
  const params = new URLSearchParams(location.search);
  const prog = params.get("program");
  const valid = ["outsourcing", "custom", "placement"];
  if (valid.includes(prog)) {
    state.program = prog;
    state.step = 2;
  }
  renderStepper();
  render();
})();