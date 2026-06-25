const STORAGE_KEY = "ai-career-journey-progress-static";
const UNLOCK_CACHE_KEY = "ai-career-journey-unlocked-content-static";
const LOCK_BUTTON_LABEL = "Lock this browser";

const emptyState = {
  activePhaseId: "phase-1",
  notes: "",
  phases: [],
  projects: [],
  resources: []
};

let state = structuredClone(emptyState);
let saveTimer = null;
let unlockedContent = null;

const elements = {
  app: document.querySelector("#app"),
  unlockGate: document.querySelector("#unlockGate"),
  unlockForm: document.querySelector("#unlockForm"),
  unlockPassphrase: document.querySelector("#unlockPassphrase"),
  unlockBtn: document.querySelector("#unlockBtn"),
  unlockStatus: document.querySelector("#unlockStatus"),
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
  lockBtn: document.querySelector("#lockBtn"),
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

function setUnlockStatus(message, isError = false) {
  elements.unlockStatus.textContent = message;
  elements.unlockStatus.classList.toggle("error", isError);
}

function getEncryptedPayload() {
  const payload = window.ENCRYPTED_JOURNEY_PAYLOAD;
  if (!payload || payload.algorithm !== "AES-GCM" || payload.kdf !== "PBKDF2-SHA-256") {
    throw new Error("Encrypted content payload is missing or invalid.");
  }
  return payload;
}

function decodeBase64(value) {
  const binary = window.atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

function joinBytes(first, second) {
  const joined = new Uint8Array(first.length + second.length);
  joined.set(first);
  joined.set(second, first.length);
  return joined;
}

function validateUnlockedContent(content) {
  if (!content || typeof content !== "object") {
    throw new Error("Unlocked content was not a JSON object.");
  }
  if (!content.defaultProgress || !Array.isArray(content.defaultProgress.phases)) {
    throw new Error("Unlocked content did not include journey progress data.");
  }
  if (!content.curriculumMaterials || typeof content.curriculumMaterials !== "object") {
    throw new Error("Unlocked content did not include curriculum materials.");
  }
  if (!content.taskGuides || !content.projectGuides) {
    throw new Error("Unlocked content did not include guide details.");
  }
  return content;
}

async function derivePayloadKey(passphrase, payload) {
  const encoder = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    "raw",
    encoder.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  return window.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: decodeBase64(payload.salt),
      iterations: payload.iterations,
      hash: "SHA-256"
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );
}

async function decryptUnlockedContent(passphrase) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("This browser does not support the Web Crypto API required to unlock this page.");
  }

  const payload = getEncryptedPayload();
  const key = await derivePayloadKey(passphrase, payload);
  const encryptedBytes = joinBytes(decodeBase64(payload.ciphertext), decodeBase64(payload.tag));
  const decryptedBuffer = await window.crypto.subtle.decrypt(
    { name: "AES-GCM", iv: decodeBase64(payload.iv) },
    key,
    encryptedBytes
  );
  const plaintext = new TextDecoder().decode(decryptedBuffer);
  return validateUnlockedContent(JSON.parse(plaintext));
}

function cacheUnlockedContent(content) {
  const payload = getEncryptedPayload();
  localStorage.setItem(
    UNLOCK_CACHE_KEY,
    JSON.stringify({
      payloadId: payload.id,
      unlockedAt: new Date().toISOString(),
      content
    })
  );
}

function loadCachedUnlockedContent() {
  const cached = localStorage.getItem(UNLOCK_CACHE_KEY);
  if (!cached) {
    return null;
  }

  const payload = getEncryptedPayload();
  const parsed = JSON.parse(cached);
  if (parsed.payloadId !== payload.id) {
    localStorage.removeItem(UNLOCK_CACHE_KEY);
    return null;
  }

  return validateUnlockedContent(parsed.content);
}

function showUnlockGate(message = "Encrypted static content is locked on this browser.", isError = false) {
  elements.app.hidden = true;
  elements.unlockGate.hidden = false;
  setUnlockStatus(message, isError);
  window.setTimeout(() => elements.unlockPassphrase.focus(), 0);
}

function startUnlockedApp(content) {
  unlockedContent = content;
  elements.lockBtn.textContent = LOCK_BUTTON_LABEL;
  elements.unlockGate.hidden = true;
  elements.app.hidden = false;
  loadState();
}

function lockThisBrowser() {
  localStorage.removeItem(UNLOCK_CACHE_KEY);
  closeGuide();
  showUnlockGate("This browser is locked. Enter the passphrase to open the tracker again.");
}

async function unlockWithPassphrase(passphrase) {
  setUnlockStatus("Decrypting local static content...");
  elements.unlockBtn.disabled = true;

  try {
    const content = await decryptUnlockedContent(passphrase);
    cacheUnlockedContent(content);
    elements.unlockPassphrase.value = "";
    startUnlockedApp(content);
  } catch (error) {
    setUnlockStatus("That passphrase did not open this tracker. Try again.", true);
  } finally {
    elements.unlockBtn.disabled = false;
  }
}

function initializeAccessGate() {
  try {
    const cachedContent = loadCachedUnlockedContent();
    if (cachedContent) {
      startUnlockedApp(cachedContent);
      return;
    }
  } catch (error) {
    localStorage.removeItem(UNLOCK_CACHE_KEY);
  }

  try {
    getEncryptedPayload();
    showUnlockGate();
  } catch (error) {
    showUnlockGate(error.message, true);
    elements.unlockBtn.disabled = true;
  }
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
  const materialMap = unlockedContent.curriculumMaterials || {};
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
  const taskGuides = unlockedContent.taskGuides || {};
  const projectGuides = unlockedContent.projectGuides || {};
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

  state = clone(unlockedContent.defaultProgress);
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

  state = clone(unlockedContent.defaultProgress);
  ensureStateDetails();
  render();
  saveToStorage();
}

elements.unlockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  unlockWithPassphrase(elements.unlockPassphrase.value);
});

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

elements.lockBtn.addEventListener("click", lockThisBrowser);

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

initializeAccessGate();
