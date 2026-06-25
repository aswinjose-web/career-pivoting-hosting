const STORAGE_KEY = "ai-career-journey-progress-static";

const emptyState = {
  activePhaseId: "phase-1",
  notes: "",
  phases: [],
  projects: [],
  resources: []
};

let state = structuredClone(emptyState);
let saveTimer = null;

const elements = {
  phaseNav: document.querySelector("#phaseNav"),
  currentPhaseLabel: document.querySelector("#currentPhaseLabel"),
  currentPhaseTitle: document.querySelector("#currentPhaseTitle"),
  focusStatement: document.querySelector("#focusStatement"),
  phaseGoal: document.querySelector("#phaseGoal"),
  overallProgress: document.querySelector("#overallProgress"),
  phaseProgress: document.querySelector("#phaseProgress"),
  materialProgress: document.querySelector("#materialProgress"),
  taskList: document.querySelector("#taskList"),
  materialList: document.querySelector("#materialList"),
  projectList: document.querySelector("#projectList"),
  resourceList: document.querySelector("#resourceList"),
  weeklyNotes: document.querySelector("#weeklyNotes"),
  nextAction: document.querySelector("#nextAction"),
  saveStatus: document.querySelector("#saveStatus"),
  exportBtn: document.querySelector("#exportBtn"),
  importInput: document.querySelector("#importInput"),
  reloadBtn: document.querySelector("#reloadBtn"),
  guideOverlay: document.querySelector("#guideOverlay"),
  guideKicker: document.querySelector("#guideKicker"),
  guideTitle: document.querySelector("#guideTitle"),
  guideBody: document.querySelector("#guideBody"),
  guideCloseBtn: document.querySelector("#guideCloseBtn")
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function setStatus(message, isError = false) {
  elements.saveStatus.textContent = message;
  elements.saveStatus.classList.toggle("error", isError);
}

function getActivePhase() {
  return state.phases.find((phase) => phase.id === state.activePhaseId) || state.phases[0];
}

function getTaskStats(tasks = []) {
  const done = tasks.filter((task) => task.done).length;
  return {
    done,
    total: tasks.length,
    percent: tasks.length ? Math.round((done / tasks.length) * 100) : 0
  };
}

function getOverallStats() {
  const tasks = state.phases.flatMap((phase) => phase.tasks);
  const materials = state.phases.flatMap((phase) => phase.materials || []);
  return getTaskStats([...tasks, ...materials]);
}

function ensureCurriculumMaterials() {
  const materialMap = window.DEFAULT_CURRICULUM_MATERIALS || {};
  let changed = false;

  state.phases.forEach((phase) => {
    if (!Array.isArray(phase.materials) || phase.materials.length === 0) {
      phase.materials = clone(materialMap[phase.id] || []);
      changed = true;
    }
  });

  return changed;
}

function ensureDetailedGuides() {
  const taskGuides = window.DEFAULT_TASK_GUIDES || {};
  const projectGuides = window.DEFAULT_PROJECT_GUIDES || {};
  let changed = false;

  state.phases.forEach((phase) => {
    phase.tasks.forEach((task) => {
      if (!task.guide && taskGuides[task.id]) {
        task.guide = clone(taskGuides[task.id]);
        changed = true;
      }
    });
  });

  state.projects.forEach((project) => {
    if (!project.guide && projectGuides[project.id]) {
      project.guide = clone(projectGuides[project.id]);
      changed = true;
    }
  });

  return changed;
}

function ensureStateDetails() {
  const materialsChanged = ensureCurriculumMaterials();
  const guidesChanged = ensureDetailedGuides();
  return materialsChanged || guidesChanged;
}

function saveToStorage() {
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  setStatus(`Static GitHub Pages version: saved in this browser at ${new Date(state.updatedAt).toLocaleTimeString()}`);
}

function scheduleSave() {
  setStatus("Saving in this browser...");
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(saveToStorage, 250);
}

function renderPhaseNav() {
  elements.phaseNav.innerHTML = "";
  state.phases.forEach((phase) => {
    const stats = getTaskStats(phase.tasks);
    const button = document.createElement("button");
    button.className = `phase-button${phase.id === state.activePhaseId ? " active" : ""}`;
    button.type = "button";
    button.innerHTML = `
      <span>
        <strong>${phase.title}</strong>
        <span>${phase.timeframe}</span>
      </span>
      <strong>${stats.percent}%</strong>
    `;
    button.addEventListener("click", () => {
      state.activePhaseId = phase.id;
      render();
      scheduleSave();
    });
    elements.phaseNav.appendChild(button);
  });
}

function renderTasks(phase) {
  elements.taskList.innerHTML = "";
  phase.tasks.forEach((task) => {
    const item = document.createElement("article");
    item.className = `task-item${task.done ? " done" : ""}`;
    item.innerHTML = `
      <input type="checkbox" ${task.done ? "checked" : ""} aria-label="Mark ${task.title} complete">
      <span>
        <strong>${task.title}</strong>
        <p>${task.detail}</p>
      </span>
      <span class="row-actions">
        <span class="tag">${task.type}</span>
        <button class="small-button" type="button">Guide</button>
      </span>
    `;
    item.querySelector("input").addEventListener("change", (event) => {
      task.done = event.target.checked;
      render();
      scheduleSave();
    });
    item.querySelector("button").addEventListener("click", () => openTaskGuide(task));
    elements.taskList.appendChild(item);
  });
}

function renderProjects() {
  elements.projectList.innerHTML = "";
  state.projects.forEach((project) => {
    const item = document.createElement("article");
    item.className = "project-item";
    item.innerHTML = `
      <span>
        <strong>${project.title}</strong>
        <p>${project.evidence}</p>
      </span>
      <span class="project-controls">
        <button class="small-button" type="button">Guide</button>
        <select class="status-select" aria-label="${project.title} status">
          <option value="Not started">Not started</option>
          <option value="In progress">In progress</option>
          <option value="Demo ready">Demo ready</option>
          <option value="Packaged">Packaged</option>
        </select>
      </span>
    `;
    const select = item.querySelector("select");
    select.value = project.status;
    select.addEventListener("change", (event) => {
      project.status = event.target.value;
      scheduleSave();
    });
    item.querySelector("button").addEventListener("click", () => openProjectGuide(project));
    elements.projectList.appendChild(item);
  });
}

function renderGuideSection(title, items) {
  if (!Array.isArray(items) || items.length === 0) {
    return "";
  }

  return `
    <section class="guide-section">
      <h4>${title}</h4>
      <ol>
        ${items.map((item) => `<li>${item}</li>`).join("")}
      </ol>
    </section>
  `;
}

function openTaskGuide(task) {
  const guide = task.guide || {};
  elements.guideKicker.textContent = `${task.type} checklist guide`;
  elements.guideTitle.textContent = task.title;
  elements.guideBody.innerHTML = `
    <p class="guide-outcome">${guide.outcome || task.detail}</p>
    ${renderGuideSection("Step by step", guide.steps)}
    ${renderGuideSection("Done means", guide.checklist)}
    ${guide.tip ? `<aside class="guide-tip"><strong>Practical tip:</strong> ${guide.tip}</aside>` : ""}
  `;
  elements.guideOverlay.hidden = false;
  elements.guideCloseBtn.focus();
}

function openProjectGuide(project) {
  const guide = project.guide || {};
  elements.guideKicker.textContent = "Project build guide";
  elements.guideTitle.textContent = project.title;
  elements.guideBody.innerHTML = `
    <p class="guide-outcome">${guide.outcome || project.evidence}</p>
    ${guide.suggestedStack ? `<aside class="guide-tip"><strong>Suggested stack:</strong> ${guide.suggestedStack}</aside>` : ""}
    ${renderGuideSection("Milestones", guide.milestones)}
    ${renderGuideSection("Success criteria", guide.successCriteria)}
  `;
  elements.guideOverlay.hidden = false;
  elements.guideCloseBtn.focus();
}

function closeGuide() {
  elements.guideOverlay.hidden = true;
}

function renderMaterials(phase) {
  elements.materialList.innerHTML = "";

  if (!Array.isArray(phase.materials) || phase.materials.length === 0) {
    elements.materialList.innerHTML = `<p class="empty-copy">No learning materials are attached to this phase yet.</p>`;
    return;
  }

  phase.materials.forEach((material) => {
    const item = document.createElement("article");
    item.className = `material-item${material.done ? " done" : ""}`;
    item.innerHTML = `
      <input type="checkbox" ${material.done ? "checked" : ""} aria-label="Mark ${material.title} complete">
      <div class="material-main">
        <div class="material-meta">
          <span>${material.provider}</span>
          <span>${material.type}</span>
          <span>${material.time}</span>
        </div>
        <h4>${material.title}</h4>
        <p>${material.why}</p>
        <div class="deliverable">
          <strong>Produce:</strong>
          <span>${material.deliverable}</span>
        </div>
      </div>
      <a class="launch-button" href="${material.url}" target="_blank" rel="noreferrer">Launch</a>
    `;
    item.querySelector("input").addEventListener("change", (event) => {
      material.done = event.target.checked;
      render();
      scheduleSave();
    });
    elements.materialList.appendChild(item);
  });
}

function renderResources(phase) {
  const phaseResourceIds = new Set(phase.resourceIds);
  const resources = state.resources.filter((resource) => phaseResourceIds.has(resource.id));

  elements.resourceList.innerHTML = "";
  resources.forEach((resource) => {
    const link = document.createElement("a");
    link.className = "resource-link";
    link.href = resource.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.innerHTML = `
      <strong>${resource.title}</strong>
      <span>${resource.category}</span>
    `;
    elements.resourceList.appendChild(link);
  });
}

function render() {
  const phase = getActivePhase();
  const phaseStats = getTaskStats(phase.tasks);
  const materialStats = getTaskStats(phase.materials || []);
  const overallStats = getOverallStats();
  const nextTask = phase.tasks.find((task) => !task.done);

  elements.currentPhaseLabel.textContent = phase.timeframe;
  elements.currentPhaseTitle.textContent = phase.title;
  elements.focusStatement.textContent = phase.focus;
  elements.phaseGoal.textContent = phase.goal;
  elements.overallProgress.textContent = `${overallStats.percent}%`;
  elements.phaseProgress.textContent = `${phaseStats.done} of ${phaseStats.total} done`;
  elements.materialProgress.textContent = `${materialStats.done} of ${materialStats.total} done`;
  elements.weeklyNotes.value = state.notes || "";
  elements.nextAction.textContent = nextTask
    ? `${nextTask.title}: ${nextTask.detail}`
    : "This phase is complete. Move to the next phase and keep the rhythm going.";

  renderPhaseNav();
  renderTasks(phase);
  renderMaterials(phase);
  renderProjects();
  renderResources(phase);
}

function loadState() {
  const cached = localStorage.getItem(STORAGE_KEY);
  if (cached) {
    try {
      state = JSON.parse(cached);
      const changed = ensureStateDetails();
      render();
      if (changed) {
        saveToStorage();
      } else {
        setStatus("Static GitHub Pages version: progress saves in this browser");
      }
      return;
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY);
      setStatus("Saved browser progress was invalid. Loaded starter data instead.", true);
    }
  }

  state = clone(window.DEFAULT_JOURNEY_PROGRESS);
  ensureStateDetails();
  render();
  saveToStorage();
}

function downloadJson() {
  const blob = new Blob([`${JSON.stringify(state, null, 2)}\n`], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "career-pivoting-progress.json";
  link.click();
  URL.revokeObjectURL(url);
}

async function importJson(file) {
  const text = await file.text();
  const imported = JSON.parse(text);
  if (!Array.isArray(imported.phases) || !Array.isArray(imported.resources)) {
    throw new Error("Imported file is not a valid journey progress JSON document.");
  }
  state = imported;
  ensureStateDetails();
  render();
  saveToStorage();
}

function resetStarterData() {
  const confirmed = window.confirm("Reset this browser to the starter roadmap data? Export your JSON first if you want a backup.");
  if (!confirmed) {
    return;
  }

  state = clone(window.DEFAULT_JOURNEY_PROGRESS);
  ensureStateDetails();
  render();
  saveToStorage();
}

elements.weeklyNotes.addEventListener("input", (event) => {
  state.notes = event.target.value;
  scheduleSave();
});

elements.exportBtn.addEventListener("click", downloadJson);

elements.importInput.addEventListener("change", async (event) => {
  const [file] = event.target.files;
  if (!file) return;

  try {
    await importJson(file);
    setStatus("Imported JSON and saved in this browser");
  } catch (error) {
    setStatus(error.message, true);
  } finally {
    event.target.value = "";
  }
});

elements.reloadBtn.addEventListener("click", resetStarterData);

elements.guideCloseBtn.addEventListener("click", closeGuide);

elements.guideOverlay.addEventListener("click", (event) => {
  if (event.target === elements.guideOverlay) {
    closeGuide();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elements.guideOverlay.hidden) {
    closeGuide();
  }
});

loadState();
