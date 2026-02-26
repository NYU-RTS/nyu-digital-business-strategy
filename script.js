const schedule = [
  {
    week: "Class 1",
    date: "2026-01-21",
    title: "Digital Business Models — Overview",
    summary: "Course kickoff and orientation to digital business strategy.",
    tasks: [
      "Purchase the required reading/case packet.",
      "Complete the student info survey.",
      "Read the course syllabus."
    ],
    tags: []
  },
  {
    week: "Class 2",
    date: "2026-01-28",
    title: "Business Models — Analysis",
    summary: "Frameworks for analyzing business models.",
    tasks: [
      "Read the HBS Business Model Analysis article.",
      "Join the Brightspace threaded discussion."
    ],
    tags: []
  },
  {
    week: "Class 3",
    date: "2026-02-04",
    title: "Business Models — Online Retail and Services",
    summary: "Case discussion on online retail/service business models.",
    tasks: [
      "Read the HBS Glossier case.",
      "Join the Brightspace threaded discussion."
    ],
    tags: []
  },
  {
    week: "Class 4",
    date: "2026-02-11",
    title:
      "Business Models — Online Retail and Services (Special Guest pending)",
    summary:
      "Case work on digital experience and online retail strategy (Troverie A).",
    tasks: [
      "Read the HBS Troverie A case.",
      "Join the Brightspace threaded discussion."
    ],
    tags: []
  },
  {
    week: "Class 5",
    date: "2026-02-18",
    title: "Growing a Customer Base — Airbnb, Etsy & Uber",
    summary: "Growth dynamics and platform-style customer acquisition.",
    tasks: [
      "Read the HBS Airbnb, Etsy, and Uber case.",
      "Read the Troverie B case.",
      "Join the Brightspace threaded discussion."
    ],
    tags: []
  },
  {
    week: "Class 6",
    date: "2026-02-25",
    title: "Platforms — USC Platform Startups",
    summary: "Platform business models and startup strategy.",
    tasks: [
      "Read the USC Platform Startups article.",
      "Join the Brightspace threaded discussion."
    ],
    tags: []
  },
  {
    week: "Class 7",
    date: "2026-03-04",
    title: "Growing a Customer Base — OpenTable",
    summary: "Marketplace/platform growth mechanics in practice.",
    tasks: [
      "Read the HBS OpenTable case.",
      "Join the Brightspace threaded discussion."
    ],
    tags: []
  },
  {
    week: "Class 8",
    date: "2026-03-11",
    title: "Digital Marketing & Advertising Concepts (Special Guest)",
    summary:
      "Digital marketing/advertising concepts with guest speaker context.",
    tasks: [
      "Complete assigned reading(s) and Brightspace discussion post.",
      "Optional: podcast on influencer marketing (per syllabus)."
    ],
    tags: []
  },
  {
    week: "Spring Break",
    date: "2026-03-18",
    title: "No Class — Spring Break",
    summary: "No class meeting.",
    tasks: [],
    tags: ["break"]
  },
  {
    week: "Class 9",
    date: "2026-03-25",
    title: "Exam (In Class)",
    summary: "In-class exam covering prior materials, cases, and glossary.",
    tasks: [
      "Review past materials, case studies, and glossary.",
      "Teams posted after the exam."
    ],
    tags: ["exam"]
  },
  {
    week: "Class 10",
    date: "2026-04-01",
    title: "Digital Marketing & Advertising Concepts",
    summary: "Consumer trends and digital marketing trends module.",
    tasks: [
      "Read McKinsey: State of the Consumer 2025.",
      "Watch HubSpot Digital Marketing Trends 2025.",
      "Join the Brightspace threaded discussion.",
      "Due before class: team photo post under Assignments."
    ],
    tags: ["deadline"]
  },
  {
    week: "Class 11",
    date: "2026-04-08",
    title: "Digital Marketing Strategies (Special Guest)",
    summary:
      "Guest session focused on multicultural marketing in a shifting political climate.",
    tasks: [
      "See Brightspace Discussion Area for complete in-class assignment.",
      "Join the Brightspace threaded discussion.",
      "Read guest-provided articles."
    ],
    tags: []
  },
  {
    week: "Class 12",
    date: "2026-04-15",
    title: "Work on Business Strategy Assignment",
    summary: "Project work session for the group strategy report.",
    tasks: ["Business Strategy Reports due Sunday, May 3."],
    tags: ["deadline"]
  },
  {
    week: "Class 13",
    date: "2026-04-22",
    title: "Business Strategy Presentations + Q&A",
    summary:
      "Group presentations (3 minutes + 2 minutes Q&A) with audience feedback.",
    tasks: [
      "Deliver group strategy presentation.",
      "Team Peer Feedback Survey due by Sunday, May 3."
    ],
    tags: ["deadline"]
  },
  {
    week: "Class 14",
    date: "2026-04-29",
    title: "Final Review + Jeopardy Glossary Game",
    summary: "Course wrap-up and final review session.",
    tasks: ["Business Strategy Reports due Sunday, May 3 by 11:59 PM."],
    tags: ["deadline"]
  }
];

const scheduleListEl = document.getElementById("schedule-list");
const nextClassTitleEl = document.getElementById("next-class-title");
const nextClassDateEl = document.getElementById("next-class-date");
const nextClassTasksEl = document.getElementById("next-class-tasks");

function formatDate(isoDate) {
  const date = new Date(`${isoDate}T12:00:00`);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

function renderSchedule() {
  if (!scheduleListEl) return;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  let highlightedIndex = schedule.findIndex((item) => {
    const d = new Date(`${item.date}T00:00:00`);
    return d >= today;
  });

  if (highlightedIndex === -1) highlightedIndex = schedule.length - 1;

  scheduleListEl.innerHTML = schedule
    .map((item, index) => {
      const isBreak = item.tags.includes("break");
      const isCurrent = index === highlightedIndex;

      const tags = [
        isCurrent ? '<span class="tag deadline">Current / Next</span>' : "",
        ...item.tags.map((tag) => `<span class="tag ${tag}">${tag}</span>`)
      ]
        .filter(Boolean)
        .join("");

      const tasksHtml = item.tasks.length
        ? `<ul>${item.tasks.map((task) => `<li>${task}</li>`).join("")}</ul>`
        : "<p>No deliverables listed.</p>";

      return `
        <article class="schedule-card ${isBreak ? "break" : ""} ${isCurrent ? "current" : ""}" style="animation-delay:${Math.min(index * 45, 400)}ms">
          <div class="schedule-meta">
            <div class="week">${item.week}</div>
            <div class="date">${formatDate(item.date)}</div>
            <div class="tag-row">${tags}</div>
          </div>
          <div class="schedule-body">
            <h3>${item.title}</h3>
            <p>${item.summary}</p>
            ${tasksHtml}
          </div>
        </article>
      `;
    })
    .join("");

  updateNextClassPanel(highlightedIndex);
}

function updateNextClassPanel(index) {
  if (!nextClassTitleEl || !nextClassDateEl || !nextClassTasksEl) return;

  const item = schedule[index] || schedule[0];
  nextClassTitleEl.textContent = item.title;
  nextClassDateEl.textContent = `${item.week} • ${formatDate(item.date)}`;

  nextClassTasksEl.innerHTML = (item.tasks.length ? item.tasks : ["No tasks listed."])
    .map((task) => `<li>${task}</li>`)
    .join("");
}

function setupMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

renderSchedule();
setupMobileNav();
