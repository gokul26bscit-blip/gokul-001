// ===== Data =====
const TOPICS = [
  {
    id: "signs",
    category: "signs",
    label: "Signs & Signals",
    icon: "🚦",
    title: "Road Signs & Traffic Signals",
    summary: "Understand the three core shapes of road signs—mandatory, cautionary, and informatory—and what each traffic signal requires.",
    points: [
      "Red circles indicate mandatory rules you must obey (e.g., Stop, No Entry).",
      "Triangles warn of upcoming hazards like sharp turns or school zones.",
      "Amber means prepare to stop safely; only proceed if you are too close to brake safely."
    ],
    example: "Approaching a flashing amber signal at night means slow down, check both sides for cross traffic, and proceed only when the way is clear.",
    mistake: "Treating a yellow/amber light as a signal to speed up and beat the red light."
  },
  {
    id: "right-of-way",
    category: "signs",
    label: "Signs & Signals",
    icon: "🛣️",
    title: "Right of Way & Intersections",
    summary: "Clear rules determine who proceeds first at intersections, roundabouts, and pedestrian crossings to prevent collisions.",
    points: [
      "Always yield to pedestrians inside a marked crosswalk.",
      "Inside a roundabout, vehicles already circulating generally have priority.",
      "Emergency vehicles using sirens and flashing lights always have absolute right of way."
    ],
    example: "When an ambulance approaches behind you with sirens on, safely pull to the left edge and stop until it passes.",
    mistake: "Blocking the center of an intersection when traffic ahead is stopped."
  },
  {
    id: "speed-overtaking",
    category: "safety",
    label: "Safety & Speed",
    icon: "⚡",
    title: "Speed Limits & Overtaking",
    summary: "Speed limits are legal maximums for ideal conditions—not targets. Safe overtaking requires clear visibility and signaling.",
    points: [
      "Reduce speed in rain, fog, school zones, and residential streets.",
      "Never overtake on a blind curve, bridge, crest, or near a pedestrian crossing.",
      "Always check mirrors, blind spots, and signal before changing lanes."
    ],
    example: "On a wet highway with a 80 km/h sign, driving slower gives you the extra braking distance needed to stop safely.",
    mistake: "Tailgating the vehicle ahead before attempting to overtake."
  },
  {
    id: "safety-gear",
    category: "safety",
    label: "Safety & Speed",
    icon: "🪖",
    title: "Helmets, Seatbelts & Distractions",
    summary: "Protective gear and distraction-free driving are mandatory legal requirements designed to save lives in sudden stops.",
    points: [
      "Both riders and pillion passengers on two-wheelers must wear certified helmets.",
      "All front and rear seat occupants must fasten seatbelts where fitted.",
      "Using a handheld mobile phone while driving is strictly prohibited."
    ],
    example: "If you need to check a map or answer a call, pull safely off the road and stop completely first.",
    mistake: "Wearing an unfastened helmet or thinking short trips don't require a seatbelt."
  },
  {
    id: "documents",
    category: "legal",
    label: "Legal & Docs",
    icon: "📄",
    title: "Licensing & Required Documents",
    summary: "Know which valid documents you must carry (physically or in an approved digital wallet) whenever you drive.",
    points: [
      "Valid Driving License (matching the class of vehicle).",
      "Vehicle Registration Certificate (RC) and active Insurance policy.",
      "Pollution Under Control (PUC) / emissions certificate where required."
    ],
    example: "Presenting your verified digital Driving License and RC during a routine check fulfills legal carrying rules in supported regions.",
    mistake: "Driving with an expired insurance policy or forgetting to renew your PUC certificate."
  },
  {
    id: "violations",
    category: "legal",
    label: "Legal & Docs",
    icon: "⚖️",
    title: "DUI & Serious Violations",
    summary: "Impaired or reckless driving carries severe legal penalties including heavy fines, license suspension, and criminal liability.",
    points: [
      "Driving under the influence of alcohol or drugs drastically slows reaction time.",
      "Hit-and-run offenses carry escalated penalties—always stop and assist if safe.",
      "Repeated violations can lead to suspension or cancellation of your license."
    ],
    example: "If you plan to drink at an event, arrange a designated driver, cab, or public transit before you leave.",
    mistake: "Assuming you can 'drive carefully' after consuming alcohol or sedating medication."
  }
];

const QUIZ_QUESTIONS = [
  {
    question: "What does a solid red octagonal or circular sign usually indicate?",
    options: [
      "Informatory facility ahead",
      "Mandatory rule or complete stop required",
      "Optional caution if traffic is light",
      "Parking permitted for 10 minutes"
    ],
    answer: 1,
    explanation: "Red mandatory signs establish strict legal commands—such as Stop or No Entry—that every road user must obey."
  },
  {
    question: "An ambulance with flashing lights and sirens approaches from behind. What should you do?",
    options: [
      "Speed up to stay ahead of it",
      "Ignore it if you are in the fast lane",
      "Safely move aside and stop to give it clear passage",
      "Turn on hazard lights and keep driving in the middle"
    ],
    answer: 2,
    explanation: "Emergency vehicles on duty always have absolute right of way. Moving safely to the edge keeps the lane clear."
  },
  {
    question: "When is it legally safe to overtake another vehicle?",
    options: [
      "On a blind curve or bridge",
      "Inside a pedestrian crossing",
      "When the road ahead is clearly visible and you signal first",
      "Anytime the vehicle ahead is driving below 60 km/h"
    ],
    answer: 2,
    explanation: "Safe overtaking requires clear forward visibility, sufficient space, mirror/blind-spot checks, and proper signaling."
  },
  {
    question: "Which of the following is TRUE about using a mobile phone while driving?",
    options: [
      "Handheld texting is allowed at slow speeds",
      "Pull safely off the road and stop before using a handheld phone",
      "It is legal as long as you hold the wheel with one hand",
      "Only forbidden on highways"
    ],
    answer: 1,
    explanation: "Handheld phone use diverts visual, manual, and cognitive attention. Always stop safely before interacting with your phone."
  },
  {
    question: "Which set of documents should a driver keep accessible (physical or approved digital copy)?",
    options: [
      "Only a national ID card",
      "Driving License, Registration (RC), Insurance, and Emissions/PUC certificate",
      "Vehicle purchase invoice only",
      "No documents are needed for trips under 5 km"
    ],
    answer: 1,
    explanation: "Law enforcement checks typically require a valid license, registration certificate, active insurance, and emissions certificate."
  },
  {
    question: "Under Section 185 of India's Motor Vehicles Act, what is the maximum legal Blood Alcohol Content (BAC) limit?",
    options: [
      "80 mg per 100 ml",
      "50 mg per 100 ml",
      "30 mg per 100 ml",
      "100 mg per 100 ml"
    ],
    answer: 2,
    explanation: "Driving with a BAC exceeding 30 mg per 100 ml of blood is a punishable offense carrying heavy fines and/or imprisonment."
  },
  {
    question: "On a two-wheeler in India, who is legally required to wear an ISI-marked helmet?",
    options: [
      "Only the rider",
      "Only on national highways",
      "Both the rider and the pillion passenger",
      "Only when driving faster than 40 km/h"
    ],
    answer: 2,
    explanation: "Under Section 129 of the Motor Vehicles Act, both the rider and the pillion passenger must wear a certified helmet with the strap fastened."
  },
  {
    question: "What does a flashing amber traffic light mean?",
    options: [
      "Speed up to clear the junction",
      "Come to a permanent halt",
      "Slow down and proceed cautiously when clear",
      "No left turns allowed"
    ],
    answer: 2,
    explanation: "A flashing amber signal warns drivers to reduce speed, watch for cross traffic and pedestrians, and proceed with caution."
  },
  {
    question: "Where should you stop your vehicle when a traffic signal turns red at a zebra crossing?",
    options: [
      "Right on top of the zebra crossing",
      "Behind the white stop line before the zebra crossing",
      "Halfway past the intersection",
      "Anywhere as long as hazard lights are on"
    ],
    answer: 1,
    explanation: "Stopping behind the white stop line keeps the zebra crossing clear so pedestrians can cross safely."
  },
  {
    question: "Which digital apps are legally accepted for storing your Driving Licence and RC in India?",
    options: [
      "Only a screenshot in your gallery",
      "DigiLocker or mParivahan",
      "Any social media app",
      "Digital copies are never accepted"
    ],
    answer: 1,
    explanation: "Official electronic copies of your Driving Licence, RC, and Insurance in DigiLocker or mParivahan are legally valid during inspections."
  }
];

const REFERENCE_ITEMS = [
  { rule: "Stop Sign", category: "Signs", meaning: "Come to a complete halt behind the stop line and yield before proceeding.", severity: "High" },
  { rule: "Give Way / Yield", category: "Signs", meaning: "Slow down and let cross-traffic or pedestrians pass first.", severity: "Info" },
  { rule: "School Zone Ahead", category: "Signs", meaning: "Slow down immediately and watch carefully for crossing children.", severity: "Info" },
  { rule: "Red Light Jumping", category: "Violations", meaning: "Entering an intersection after the signal turns red; high collision risk.", severity: "High" },
  { rule: "Driving Without Helmet / Seatbelt", category: "Safety", meaning: "Mandatory protective gear missing for rider, pillion, or occupants.", severity: "Medium" },
  { rule: "Handheld Phone Use", category: "Violations", meaning: "Holding or texting on a mobile device while operating a vehicle.", severity: "Medium" },
  { rule: "Overspeeding", category: "Violations", meaning: "Exceeding posted speed limits for your vehicle class or road zone.", severity: "High" },
  { rule: "Driving Under the Influence (DUI)", category: "Violations", meaning: "Operating a vehicle while impaired by alcohol or drugs.", severity: "High" },
  { rule: "Valid Driving License", category: "Documents", meaning: "Authorizes you to legally operate a specific class of motor vehicle.", severity: "Info" },
  { rule: "Active Vehicle Insurance", category: "Documents", meaning: "Covers third-party liability and legal compliance on public roads.", severity: "Medium" },
  { rule: "Pedestrian Crosswalk", category: "Safety", meaning: "Designated crossing zone where drivers must yield to people on foot.", severity: "Info" }
];

// ===== Theme Toggle =====
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("roadiva-theme");
if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}
themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("roadiva-theme", next);
});

// ===== Mobile Menu =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== Topics Grid & Modal =====
const topicsGrid = document.getElementById("topicsGrid");
const topicSearch = document.getElementById("topicSearch");
const filterBtns = document.querySelectorAll(".filter-btn");
const topicModal = document.getElementById("topicModal");
let activeTopicFilter = "all";

function renderTopics(filter = activeTopicFilter) {
  activeTopicFilter = filter;
  const query = topicSearch ? topicSearch.value.trim().toLowerCase() : "";
  const items = TOPICS.filter(t => {
    const matchesCat = filter === "all" || t.category === filter;
    const matchesQuery =
      !query ||
      t.title.toLowerCase().includes(query) ||
      t.summary.toLowerCase().includes(query) ||
      t.label.toLowerCase().includes(query) ||
      t.points.some(p => p.toLowerCase().includes(query));
    return matchesCat && matchesQuery;
  });

  if (items.length === 0) {
    topicsGrid.innerHTML = `<p class="empty-state" style="grid-column: 1 / -1;">No traffic rules match "${query}". Try another keyword.</p>`;
    return;
  }

  topicsGrid.innerHTML = items.map(topic => `
    <article class="topic-card" tabindex="0" data-id="${topic.id}" role="button" aria-label="Read ${topic.title}">
      <div class="topic-icon" aria-hidden="true">${topic.icon}</div>
      <span class="topic-meta">${topic.label}</span>
      <h3>${topic.title}</h3>
      <p>${topic.summary}</p>
      <span class="topic-link">Read plain-language guide →</span>
    </article>
  `).join("");

  topicsGrid.querySelectorAll(".topic-card").forEach(card => {
    const open = () => openTopicModal(card.dataset.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function openTopicModal(id) {
  const topic = TOPICS.find(t => t.id === id);
  if (!topic) return;
  document.getElementById("modalTag").textContent = topic.label;
  document.getElementById("modalTitle").textContent = topic.title;
  document.getElementById("modalSummary").textContent = topic.summary;
  document.getElementById("modalPoints").innerHTML = topic.points.map(p => `<li>${p}</li>`).join("");
  document.getElementById("modalExample").textContent = topic.example;
  document.getElementById("modalMistake").textContent = topic.mistake;
  topicModal.classList.remove("hidden");
}

document.getElementById("closeModal").addEventListener("click", () => topicModal.classList.add("hidden"));
topicModal.addEventListener("click", e => {
  if (e.target === topicModal) topicModal.classList.add("hidden");
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderTopics(btn.dataset.filter);
  });
});

if (topicSearch) {
  topicSearch.addEventListener("input", () => renderTopics(activeTopicFilter));
}

// ===== Interactive Quiz =====
let currentQuestion = 0;
let score = 0;
let userAnswers = [];

const quizStep = document.getElementById("quizStep");
const quizScore = document.getElementById("quizScore");
const progressFill = document.getElementById("progressFill");
const quizBody = document.getElementById("quizBody");
const quizResult = document.getElementById("quizResult");
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");

function loadQuestion() {
  const q = QUIZ_QUESTIONS[currentQuestion];
  quizStep.textContent = `Question ${currentQuestion + 1} of ${QUIZ_QUESTIONS.length}`;
  quizScore.textContent = `Score: ${score}`;
  progressFill.style.width = `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%`;
  quizQuestion.textContent = q.question;
  quizFeedback.classList.add("hidden");
  nextQuestionBtn.classList.add("hidden");

  quizOptions.innerHTML = q.options.map((opt, idx) =>
    `<button class="quiz-option" data-index="${idx}">${opt}</button>`
  ).join("");

  quizOptions.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => selectAnswer(Number(btn.dataset.index)));
  });
}

function selectAnswer(selectedIdx) {
  const q = QUIZ_QUESTIONS[currentQuestion];
  const buttons = quizOptions.querySelectorAll(".quiz-option");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) btn.classList.add("correct");
    if (idx === selectedIdx && selectedIdx !== q.answer) btn.classList.add("wrong");
  });

  userAnswers[currentQuestion] = selectedIdx;

  if (selectedIdx === q.answer) {
    score++;
    quizScore.textContent = `Score: ${score}`;
  }

  quizFeedback.innerHTML = `<strong>${selectedIdx === q.answer ? "Correct!" : "Not quite:"}</strong> ${q.explanation}`;
  quizFeedback.classList.remove("hidden");
  nextQuestionBtn.textContent = currentQuestion === QUIZ_QUESTIONS.length - 1 ? "See Results →" : "Next Question →";
  nextQuestionBtn.classList.remove("hidden");
}

nextQuestionBtn.addEventListener("click", () => {
  if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showQuizResult();
  }
});

function showQuizResult() {
  quizBody.classList.add("hidden");
  quizResult.classList.remove("hidden");
  document.getElementById("resultTitle").textContent = `You scored ${score} out of ${QUIZ_QUESTIONS.length}`;
  const badge = document.getElementById("resultBadge");
  const msg = document.getElementById("resultMessage");
  if (score === QUIZ_QUESTIONS.length) {
    badge.textContent = "Perfect Score!";
    msg.textContent = "Outstanding! You have a clear command of essential traffic rules.";
  } else if (score >= Math.ceil(QUIZ_QUESTIONS.length * 0.6)) {
    badge.textContent = "Great Job!";
    msg.textContent = "Solid awareness. Review your answers below or explore the quick reference anytime.";
  } else {
    badge.textContent = "Keep Learning";
    msg.textContent = "Good start! Review the correct answers below and try the quiz again.";
  }

  const reviewEl = document.getElementById("quizReview");
  if (reviewEl) {
    reviewEl.innerHTML = QUIZ_QUESTIONS.map((q, idx) => {
      const picked = userAnswers[idx];
      const isCorrect = picked === q.answer;
      return `
        <div class="review-item ${isCorrect ? "is-correct" : "is-wrong"}">
          <strong>${idx + 1}. ${q.question}</strong>
          <div class="review-meta">
            <span>Your answer: <span class="${isCorrect ? "ok" : "bad"}">${q.options[picked]}</span></span>
            ${isCorrect ? "" : `<span>Correct answer: <span class="ok">${q.options[q.answer]}</span></span>`}
          </div>
        </div>
      `;
    }).join("");
  }
}

document.getElementById("restartQuizBtn").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  userAnswers = [];
  quizResult.classList.add("hidden");
  quizBody.classList.remove("hidden");
  loadQuestion();
});

// ===== Quick Reference Search & Filter =====
const refSearch = document.getElementById("refSearch");
const refCategory = document.getElementById("refCategory");
const refTableBody = document.getElementById("refTableBody");
const refEmpty = document.getElementById("refEmpty");

function renderReference() {
  const query = refSearch.value.trim().toLowerCase();
  const cat = refCategory.value;

  const filtered = REFERENCE_ITEMS.filter(item => {
    const matchesCat = cat === "all" || item.category === cat;
    const matchesQuery =
      item.rule.toLowerCase().includes(query) ||
      item.meaning.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    refTableBody.innerHTML = "";
    refEmpty.classList.remove("hidden");
    return;
  }

  refEmpty.classList.add("hidden");
  refTableBody.innerHTML = filtered.map(item => {
    const sevClass = item.severity === "High" ? "sev-high" : item.severity === "Medium" ? "sev-medium" : "sev-info";
    return `
      <tr>
        <td><strong>${item.rule}</strong></td>
        <td>${item.category}</td>
        <td>${item.meaning}</td>
        <td><span class="sev-pill ${sevClass}">${item.severity}</span></td>
      </tr>
    `;
  }).join("");
}

refSearch.addEventListener("input", renderReference);
refCategory.addEventListener("change", renderReference);

// ===== Download Modal =====
const downloadModal = document.getElementById("downloadModal");
document.getElementById("downloadApkBtn").addEventListener("click", () => downloadModal.classList.remove("hidden"));
document.getElementById("closeDownloadModal").addEventListener("click", () => downloadModal.classList.add("hidden"));
document.getElementById("okDownloadBtn").addEventListener("click", () => downloadModal.classList.add("hidden"));
downloadModal.addEventListener("click", e => {
  if (e.target === downloadModal) downloadModal.classList.add("hidden");
});

// Close modals on Escape key
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    topicModal.classList.add("hidden");
    downloadModal.classList.add("hidden");
  }
});

// ===== Contact Form =====
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    contactStatus.classList.remove("hidden");
    contactForm.reset();
    setTimeout(() => contactStatus.classList.add("hidden"), 4000);
  });
}

// ===== Init =====
renderTopics();
loadQuestion();
renderReference();

