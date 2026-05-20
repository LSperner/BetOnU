const STORAGE_KEY = "betonu-30-day-roadmap-progress-v1";

const roadmap = [
  {
    week: 1,
    theme: "Foundation and product clarity",
    goal: "Leave the week with a clear offer, simple product version, confirmed boundaries, and a working decision list.",
    days: [
      {
        day: 1,
        title: "Define the working launch target",
        summary: "Turn the next 30 days into one specific launch preparation sprint.",
        tasks: [
          task("Define the exact launch audience for the first version", "High", "Start with international soccer players, especially German or European players where relevant."),
          task("Write the one-sentence BetOnU launch promise", "High", "Keep it about guidance, structure, feedback, and execution."),
          task("Create a decision log for unresolved launch choices", "Medium", "Track open questions instead of letting them float.")
        ]
      },
      {
        day: 2,
        title: "Lock the offer boundary",
        summary: "Clarify what BetOnU includes and what it does not do.",
        tasks: [
          task("Write the current offer in plain language", "High", "Make it clear BetOnU is not an agency or placement service."),
          task("List included support types and support limits", "High", "Separate templates, feedback, education, and accountability from done-for-you work."),
          task("Draft a short parent-safe expectation note", "Medium", "Explain that outcomes depend on level, fit, timing, academics, and execution.")
        ]
      },
      {
        day: 3,
        title: "Review the phase system",
        summary: "Shape the recruiting process into a simple path users can follow.",
        tasks: [
          task("Define 4 to 6 recruiting phases for the first version", "High", "Keep the path simple enough to launch."),
          task("Assign one clear outcome to each phase", "High", "Each phase should produce a concrete player asset or action."),
          task("Mark which phase materials are required for launch", "Medium", "Separate must-have from later improvements.")
        ]
      },
      {
        day: 4,
        title: "Define the first product version",
        summary: "Make the first version small enough to finish and useful enough to sell.",
        tasks: [
          task("Write the MVP product checklist", "High", "Include profile, video, outreach, follow-up, tracking, and feedback basics."),
          task("Remove anything that requires custom software before validation", "High", "Use simple systems before building a platform."),
          task("Create a later list for future features", "Low", "Keep AI tools, dashboards, and automation out of current claims.")
        ]
      },
      {
        day: 5,
        title: "Clarify pricing and tier direction",
        summary: "Choose a simple offer structure that is easy for players and parents to understand.",
        tasks: [
          task("Draft the core tier and premium tier difference", "High", "Premium can include more feedback without becoming agency work."),
          task("Write pricing principles before choosing exact prices", "Medium", "Low-cost compared with agencies, serious enough to signal value."),
          task("List support boundaries for any higher-priced option", "Medium", "Avoid unlimited personal coaching by default.")
        ]
      },
      {
        day: 6,
        title: "Map the first user journey",
        summary: "Define what happens from interest to first action inside the system.",
        tasks: [
          task("Sketch the path from landing page to payment or waitlist", "High", "Keep the path direct and realistic."),
          task("Define the first action after joining", "High", "Usually profile completion, video link, timeline, and recruiting goals."),
          task("Note where feedback enters the journey", "Medium", "Make reviews structured instead of random.")
        ]
      },
      {
        day: 7,
        title: "Weekly foundation review",
        summary: "Close the first week by turning decisions into the working build brief.",
        tasks: [
          task("Review all Week 1 decisions for consistency", "High", "Check against the DIY recruiting system boundary."),
          task("Write the Week 2 materials build list", "High", "Prioritize templates and assets needed for launch."),
          task("Document remaining open questions", "Medium", "Keep unclear items visible without blocking progress.")
        ]
      }
    ]
  },
  {
    week: 2,
    theme: "Product materials and offer structure",
    goal: "Create the minimum useful materials a player needs to start the recruiting process with structure.",
    days: [
      {
        day: 8,
        title: "Prepare the player profile template",
        summary: "Create the core profile structure players can use for outreach and evaluation.",
        tasks: [
          task("Define required player profile fields", "High", "Include sport, position, graduation year, academics, video, contact, and goals."),
          task("Add guidance notes for each important field", "Medium", "Help players avoid vague or inflated claims."),
          task("Create a quick quality checklist for profile readiness", "High", "Make the profile review process easier later.")
        ]
      },
      {
        day: 9,
        title: "Prepare highlight video guidance",
        summary: "Give players a clear standard for improving first impressions.",
        tasks: [
          task("Write a highlight video review checklist", "High", "Cover intro, clip selection, pacing, position clarity, and contact info."),
          task("Define common video mistakes to avoid", "Medium", "Keep feedback practical and specific."),
          task("Create a simple before-sending video standard", "High", "Players should know when a video is ready enough for outreach.")
        ]
      },
      {
        day: 10,
        title: "Prepare coach outreach templates",
        summary: "Create outreach copy that helps players contact coaches professionally.",
        tasks: [
          task("Draft the first coach email template", "High", "Make it specific, short, and personalized."),
          task("Draft a coach DM template", "Medium", "Useful for platforms where email is not the first touch."),
          task("Add personalization instructions", "High", "Prevent generic mass outreach.")
        ]
      },
      {
        day: 11,
        title: "Prepare follow-up templates",
        summary: "Make follow-up a normal part of the system, not an afterthought.",
        tasks: [
          task("Draft first and second follow-up templates", "High", "Keep tone respectful and direct."),
          task("Create a follow-up timing guide", "High", "Players need a simple cadence they can actually follow."),
          task("Add guidance for when to stop or change target schools", "Medium", "Keep expectations realistic.")
        ]
      },
      {
        day: 12,
        title: "Define the feedback process",
        summary: "Make reviews actionable, scalable, and bounded.",
        tasks: [
          task("Choose the first feedback types BetOnU will support", "High", "Profile, video, outreach, and strategy are the likely launch set."),
          task("Create a feedback submission checklist", "High", "Define what users must provide before review."),
          task("Write the review response structure", "Medium", "Strengths, weaknesses, next improvements.")
        ]
      },
      {
        day: 13,
        title: "Create the recruiting checklist",
        summary: "Turn the process into visible actions players can complete.",
        tasks: [
          task("Draft a one-page recruiting readiness checklist", "High", "Include profile, video, targets, outreach, tracking, and follow-up."),
          task("Group checklist items by phase", "Medium", "Match the product path from Week 1."),
          task("Mark which items require BetOnU feedback", "Low", "Useful for premium support clarity.")
        ]
      },
      {
        day: 14,
        title: "Package the first offer",
        summary: "Turn the materials into a clear product shape.",
        tasks: [
          task("Write a concise offer summary", "High", "Explain what users get and what work they still do."),
          task("Create a simple product contents list", "High", "Keep current materials separate from future roadmap ideas."),
          task("Review language for claims risk", "Medium", "Remove guaranteed outcomes or agency-like phrasing.")
        ]
      }
    ]
  },
  {
    week: 3,
    theme: "Marketing, content, and landing page",
    goal: "Prepare the public-facing launch assets needed to explain BetOnU clearly and collect interest.",
    days: [
      {
        day: 15,
        title: "Define the lead magnet",
        summary: "Create one useful free asset that attracts the right players.",
        tasks: [
          task("Choose one lead magnet idea", "High", "Example: US college soccer recruiting readiness checklist."),
          task("Write the lead magnet outline", "High", "Make it practical, not a vague hype PDF."),
          task("Define the opt-in promise and delivery path", "Medium", "Keep the signup flow simple.")
        ]
      },
      {
        day: 16,
        title: "Draft landing page copy",
        summary: "Explain BetOnU with clarity, credibility, and boundaries.",
        tasks: [
          task("Write the hero headline and subheadline", "High", "Focus on DIY structure for US college soccer recruiting."),
          task("Draft sections for problem, system, offer, and FAQ", "High", "Address expensive agency concerns without attacking agencies."),
          task("Add realistic expectation copy", "Medium", "Be direct about player responsibility and variables BetOnU cannot control.")
        ]
      },
      {
        day: 17,
        title: "Prepare proof opportunities",
        summary: "Plan what evidence can be collected honestly during launch.",
        tasks: [
          task("List proof you can collect without fake results", "High", "Examples: user feedback, template usefulness, clarity improvements."),
          task("Create first-user feedback questions", "Medium", "Learn what confused them and what helped them act."),
          task("Define rules for using testimonials later", "Low", "Avoid implying guaranteed outcomes.")
        ]
      },
      {
        day: 18,
        title: "Create first content batch outline",
        summary: "Build a content set that teaches the process and creates trust.",
        tasks: [
          task("Choose 5 core content pillars for launch", "High", "Mistakes, outreach, video, profile, D2/NAIA/JUCO reality, parent concerns."),
          task("Draft 10 short-form post hooks", "High", "Use direct, useful, grounded language."),
          task("Map each post to one BetOnU belief", "Medium", "Structure, not shortcuts.")
        ]
      },
      {
        day: 19,
        title: "Write the first scripts or captions",
        summary: "Turn the content outline into publishable assets.",
        tasks: [
          task("Write 5 complete short-form scripts", "High", "Keep each focused on one recruiting mistake or action."),
          task("Write 5 caption drafts", "Medium", "Make them useful even without watching a video."),
          task("Add a soft call to action for waitlist or lead magnet", "Medium", "No fake urgency.")
        ]
      },
      {
        day: 20,
        title: "Prepare the email sequence draft",
        summary: "Build a simple path from interest to informed decision.",
        tasks: [
          task("Draft welcome email for lead magnet signups", "High", "Deliver value and set the BetOnU frame."),
          task("Draft 2 education emails", "Medium", "Teach profile, video, outreach, or follow-up basics."),
          task("Draft a soft launch invitation email", "High", "Invite interested players without overpromising.")
        ]
      },
      {
        day: 21,
        title: "Review launch messaging",
        summary: "Make the public story simple enough to publish.",
        tasks: [
          task("Review landing page and content for claims safety", "High", "Remove guaranteed scholarships, offers, replies, admissions, visas, or placements."),
          task("Tighten copy for clarity and action", "High", "Shorter, sharper, more useful."),
          task("Create a final launch asset punch list", "Medium", "List what must be finished before soft launch.")
        ]
      }
    ]
  },
  {
    week: 4,
    theme: "Launch preparation, feedback, and first users",
    goal: "Move from preparation into a controlled soft launch that creates learning, proof, and product improvements.",
    days: [
      {
        day: 22,
        title: "Prepare onboarding flow",
        summary: "Make the first user experience clear from the first minute.",
        tasks: [
          task("Write the welcome message", "High", "Explain what BetOnU is, what it is not, and where to start."),
          task("Create the first task checklist for new users", "High", "Profile, video link, target timeline, academic status, recruiting goal."),
          task("Define where users ask for help", "Medium", "Keep support easy to understand.")
        ]
      },
      {
        day: 23,
        title: "Prepare payment or waitlist path",
        summary: "Choose the simplest path for the first launch test.",
        tasks: [
          task("Decide whether soft launch starts with payment or waitlist", "High", "Use the lowest-friction option that still validates real interest."),
          task("Prepare the checkout or signup copy", "High", "Be clear about access, support, and current version."),
          task("Create a manual backup process", "Low", "Know how to handle first users if automation is not ready.")
        ]
      },
      {
        day: 24,
        title: "Create launch checklist",
        summary: "Make sure the launch path is complete before inviting people in.",
        tasks: [
          task("List every asset needed for soft launch", "High", "Landing page, signup/payment path, welcome message, core materials, feedback process."),
          task("Test the user path end to end", "High", "Pretend to be a player and find friction."),
          task("Create a risk list for confusing or risky claims", "Medium", "Fix language before publishing.")
        ]
      },
      {
        day: 25,
        title: "Define first user acquisition actions",
        summary: "Pick practical actions that can produce early conversations.",
        tasks: [
          task("List 20 warm or relevant outreach targets", "High", "Players, parents, clubs, coaches, or contacts who can give honest signal."),
          task("Write a short invitation message", "High", "Ask for interest or feedback, not guaranteed outcomes."),
          task("Choose the first 3 channels to test", "Medium", "Keep the test small and trackable.")
        ]
      },
      {
        day: 26,
        title: "Publish the first content set",
        summary: "Start creating market signal with useful recruiting education.",
        tasks: [
          task("Publish or schedule 3 to 5 content pieces", "High", "Use the strongest Week 3 topics."),
          task("Track questions or objections from comments and messages", "High", "Feed this into product and FAQ improvements."),
          task("Save reusable hooks and angles", "Low", "Build the content system as you learn.")
        ]
      },
      {
        day: 27,
        title: "Invite first users or waitlist leads",
        summary: "Move from preparation into real conversations.",
        tasks: [
          task("Send the first batch of direct invitations", "High", "Keep it personal and transparent."),
          task("Track responses, questions, and objections", "High", "Do not rely on memory."),
          task("Identify the strongest buying or interest signals", "Medium", "Look for urgency, fit, and willingness to do the work.")
        ]
      },
      {
        day: 28,
        title: "Collect early feedback",
        summary: "Use first reactions to improve the system before pushing harder.",
        tasks: [
          task("Ask early users or leads what is unclear", "High", "Confusion is product feedback."),
          task("Review where people hesitate", "High", "Offer, price, trust, time, or outcome expectations."),
          task("Capture exact user language", "Medium", "Use real wording to improve copy later.")
        ]
      },
      {
        day: 29,
        title: "Improve the launch surface",
        summary: "Make practical fixes based on real signal.",
        tasks: [
          task("Update landing page or invitation copy", "High", "Address the strongest confusion from Day 28."),
          task("Improve one core product material", "High", "Choose the material that creates the most user clarity."),
          task("Add new FAQ items from real questions", "Medium", "Keep answers honest and grounded.")
        ]
      },
      {
        day: 30,
        title: "Close the sprint and choose next moves",
        summary: "Turn the first 30 days into decisions for the next build cycle.",
        tasks: [
          task("Summarize what was completed and what is still open", "High", "Create a practical handoff for the next roadmap."),
          task("Document proof, objections, and learning", "High", "Separate evidence from assumptions."),
          task("Choose the next 30-day focus", "Medium", "Options might include more users, better materials, stronger onboarding, or offer refinement.")
        ]
      }
    ]
  }
];

function task(title, priority, note) {
  return { title, priority, note };
}

const state = {
  filter: "all",
  completed: loadProgress()
};

const elements = {
  weeksContainer: document.querySelector("#weeksContainer"),
  progressPercent: document.querySelector("#progressPercent"),
  progressFill: document.querySelector("#progressFill"),
  completedCount: document.querySelector("#completedCount"),
  openCount: document.querySelector("#openCount"),
  highOpenCount: document.querySelector("#highOpenCount"),
  statusPill: document.querySelector("#statusPill"),
  todayTitle: document.querySelector("#todayTitle"),
  todaySummary: document.querySelector("#todaySummary"),
  todayFocusList: document.querySelector("#todayFocusList"),
  nextActionTitle: document.querySelector("#nextActionTitle"),
  nextActionText: document.querySelector("#nextActionText"),
  jumpNextAction: document.querySelector("#jumpNextAction"),
  weekGoalTitle: document.querySelector("#weekGoalTitle"),
  weekGoalText: document.querySelector("#weekGoalText"),
  weekProgressLabel: document.querySelector("#weekProgressLabel"),
  weekProgressFill: document.querySelector("#weekProgressFill"),
  resetProgress: document.querySelector("#resetProgress"),
  filterButtons: document.querySelectorAll(".filter-button")
};

let nextActionId = null;

renderRoadmap();
bindEvents();
updateDashboard();

function renderRoadmap() {
  elements.weeksContainer.innerHTML = roadmap.map((week) => {
    const dayCards = week.days.map((day) => renderDay(week.week, day)).join("");

    return `
      <article class="week" data-week="${week.week}">
        <header class="week-header">
          <div>
            <p class="section-label">Week ${week.week}</p>
            <h2>${week.theme}</h2>
            <p>${week.goal}</p>
          </div>
          <span class="task-count-pill" data-week-count="${week.week}">0% done</span>
        </header>
        <div class="days-grid">
          ${dayCards}
        </div>
      </article>
    `;
  }).join("");
}

function renderDay(weekNumber, day) {
  const groupedTasks = ["High", "Medium", "Low"].map((priority) => {
    const tasks = day.tasks
      .map((taskItem, taskIndex) => ({ ...taskItem, id: getTaskId(day.day, taskIndex) }))
      .filter((taskItem) => taskItem.priority === priority);

    if (!tasks.length) return "";

    return `
      <div class="priority-group priority-${priority.toLowerCase()}" data-priority-group="${priority}">
        <div class="priority-heading"><span class="priority-pill"></span>${priority} priority</div>
        ${tasks.map(renderTask).join("")}
      </div>
    `;
  }).join("");

  return `
    <article class="day-card" id="day-${day.day}" data-day="${day.day}" data-week="${weekNumber}">
      <div class="day-meta">
        <span class="day-number">${day.day}</span>
        <div class="day-label">
          <h3>${day.title}</h3>
          <p>${day.summary}</p>
        </div>
        <span class="day-progress" data-day-progress="${day.day}">0/0</span>
      </div>
      ${groupedTasks}
    </article>
  `;
}

function renderTask(taskItem) {
  const isComplete = Boolean(state.completed[taskItem.id]);

  return `
    <label class="task-row ${isComplete ? "is-complete" : ""}" data-task-id="${taskItem.id}" data-priority="${taskItem.priority}">
      <input class="task-checkbox" type="checkbox" ${isComplete ? "checked" : ""} aria-label="${taskItem.title}">
      <span class="task-info">
        <span class="task-title">${taskItem.title}</span>
        <span class="task-note">${taskItem.note}</span>
      </span>
    </label>
  `;
}

function bindEvents() {
  elements.weeksContainer.addEventListener("change", (event) => {
    const checkbox = event.target.closest(".task-checkbox");
    if (!checkbox) return;

    const taskRow = checkbox.closest(".task-row");
    const taskId = taskRow.dataset.taskId;
    state.completed[taskId] = checkbox.checked;
    taskRow.classList.toggle("is-complete", checkbox.checked);

    saveProgress();
    applyFilter();
    updateDashboard();
  });

  elements.filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.filter = button.dataset.filter;
      elements.filterButtons.forEach((item) => item.classList.toggle("active", item === button));
      applyFilter();
    });
  });

  elements.resetProgress.addEventListener("click", () => {
    const shouldReset = window.confirm("Reset all saved progress for this roadmap?");
    if (!shouldReset) return;

    state.completed = {};
    saveProgress();

    document.querySelectorAll(".task-checkbox").forEach((checkbox) => {
      checkbox.checked = false;
      checkbox.closest(".task-row").classList.remove("is-complete");
    });

    applyFilter();
    updateDashboard();
  });

  elements.jumpNextAction.addEventListener("click", () => {
    if (!nextActionId) return;

    const taskRow = document.querySelector(`[data-task-id="${nextActionId}"]`);
    if (!taskRow) return;

    const dayCard = taskRow.closest(".day-card");
    dayCard.scrollIntoView({ behavior: "smooth", block: "center" });
    dayCard.classList.add("highlighted");
    setTimeout(() => dayCard.classList.remove("highlighted"), 1200);
  });
}

function updateDashboard() {
  const allTasks = getAllTasks();
  const completedTasks = allTasks.filter((taskItem) => state.completed[taskItem.id]);
  const openTasks = allTasks.filter((taskItem) => !state.completed[taskItem.id]);
  const highOpenTasks = openTasks.filter((taskItem) => taskItem.priority === "High");
  const percent = Math.round((completedTasks.length / allTasks.length) * 100);
  const activeDay = getActiveDay(openTasks);
  const activeWeek = roadmap.find((week) => week.week === activeDay.week);
  const weekTasks = allTasks.filter((taskItem) => taskItem.week === activeDay.week);
  const weekCompleted = weekTasks.filter((taskItem) => state.completed[taskItem.id]);
  const weekPercent = Math.round((weekCompleted.length / weekTasks.length) * 100);
  const nextTask = getNextTask(openTasks);

  elements.progressPercent.textContent = `${percent}%`;
  elements.progressFill.style.width = `${percent}%`;
  elements.completedCount.textContent = completedTasks.length;
  elements.openCount.textContent = openTasks.length;
  elements.highOpenCount.textContent = highOpenTasks.length;
  elements.statusPill.textContent = percent === 100 ? "Complete" : percent >= 70 ? "Launch mode" : percent >= 35 ? "In motion" : "Ready";

  elements.todayTitle.textContent = `Day ${activeDay.day}: ${activeDay.title}`;
  elements.todaySummary.textContent = activeDay.summary;
  elements.todayFocusList.innerHTML = activeDay.tasks
    .filter((taskItem, index) => taskItem.priority === "High" && !state.completed[getTaskId(activeDay.day, index)])
    .slice(0, 3)
    .map((taskItem) => `<div class="focus-item">${taskItem.title}</div>`)
    .join("") || `<div class="focus-item">Review the day and close any remaining open task.</div>`;

  nextActionId = nextTask ? nextTask.id : null;
  elements.nextActionTitle.textContent = nextTask ? nextTask.title : "Roadmap complete";
  elements.nextActionText.textContent = nextTask
    ? `Day ${nextTask.day} · ${nextTask.priority} priority · ${nextTask.note}`
    : "All tasks are checked off. Review the sprint learning and plan the next cycle.";
  elements.jumpNextAction.disabled = !nextTask;
  elements.jumpNextAction.textContent = nextTask ? "Jump to task" : "All done";

  elements.weekGoalTitle.textContent = `Week ${activeWeek.week}: ${activeWeek.theme}`;
  elements.weekGoalText.textContent = activeWeek.goal;
  elements.weekProgressLabel.textContent = `${weekPercent}%`;
  elements.weekProgressFill.style.width = `${weekPercent}%`;

  updateDayAndWeekCounts(allTasks);
}

function updateDayAndWeekCounts(allTasks) {
  roadmap.forEach((week) => {
    const weekTasks = allTasks.filter((taskItem) => taskItem.week === week.week);
    const completedWeekTasks = weekTasks.filter((taskItem) => state.completed[taskItem.id]);
    const weekPercent = Math.round((completedWeekTasks.length / weekTasks.length) * 100);
    const weekCounter = document.querySelector(`[data-week-count="${week.week}"]`);
    weekCounter.textContent = `${weekPercent}% done`;

    week.days.forEach((day) => {
      const dayTasks = allTasks.filter((taskItem) => taskItem.day === day.day);
      const completedDayTasks = dayTasks.filter((taskItem) => state.completed[taskItem.id]);
      const dayCounter = document.querySelector(`[data-day-progress="${day.day}"]`);
      dayCounter.textContent = `${completedDayTasks.length}/${dayTasks.length}`;
    });
  });
}

function applyFilter() {
  const cards = document.querySelectorAll(".day-card");

  cards.forEach((card) => {
    let visibleTasks = 0;

    card.querySelectorAll(".task-row").forEach((taskRow) => {
      const isComplete = taskRow.classList.contains("is-complete");
      const isHigh = taskRow.dataset.priority === "High";
      const showTask =
        state.filter === "all" ||
        (state.filter === "open" && !isComplete) ||
        (state.filter === "completed" && isComplete) ||
        (state.filter === "high" && isHigh);

      taskRow.classList.toggle("is-hidden", !showTask);
      if (showTask) visibleTasks += 1;
    });

    card.classList.toggle("hidden-by-filter", visibleTasks === 0);
  });

  document.querySelectorAll(".priority-group").forEach((group) => {
    const visibleInGroup = group.querySelectorAll(".task-row:not(.is-hidden)").length;
    group.style.display = visibleInGroup ? "grid" : "none";
  });
}

function getActiveDay(openTasks) {
  const nextTask = getNextTask(openTasks);
  if (!nextTask) {
    const finalWeek = roadmap[roadmap.length - 1];
    return { ...finalWeek.days.at(-1), week: finalWeek.week };
  }

  return roadmap
    .flatMap((week) => week.days.map((day) => ({ ...day, week: week.week })))
    .find((day) => day.day === nextTask.day);
}

function getNextTask(openTasks) {
  return openTasks.find((taskItem) => taskItem.priority === "High") || openTasks[0] || null;
}

function getAllTasks() {
  return roadmap.flatMap((week) => week.days.flatMap((day) => (
    day.tasks.map((taskItem, index) => ({
      ...taskItem,
      id: getTaskId(day.day, index),
      day: day.day,
      week: week.week
    }))
  )));
}

function getTaskId(day, index) {
  return `day-${day}-task-${index}`;
}

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.completed));
}
