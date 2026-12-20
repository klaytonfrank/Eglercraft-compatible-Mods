(function () {
  const DB_NAME = "EaglerResourceHubDB";
  const DB_VERSION = 1;
  const STORE_NAME = "importedFiles";
  const SETTINGS_KEY = "eagler_hub_settings_v3";

  let activeVersion = "all";
  let importedItems = [];
  let settings = JSON.parse(
    localStorage.getItem(SETTINGS_KEY) || '{"tabLayout":"top","theme":"dark"}'
  );

  const workspace = document.getElementById("workspace");
  const versionTabs = document.getElementById("versionTabs");
  const resourceGrid = document.getElementById("resourceGrid");
  const searchInput = document.getElementById("searchInput");
  const typeFilter = document.getElementById("typeFilter");
  const versionInfoBar = document.getElementById("versionInfoBar");

  const addModModal = document.getElementById("addModModal");
  const settingsModal = document.getElementById("settingsModal");
  const incompatibleOverlay = document.getElementById("incompatibleOverlay");
  const incompatibleDetails = document.getElementById("incompatibleDetails");

  const addModForm = document.getElementById("addModForm");
  const targetVersionSelect = document.getElementById("targetVersionSelect");
  const expectedTypeHint = document.getElementById("expectedTypeHint");
  const importKindSelect = document.getElementById("importKindSelect");
  const modFileInput = document.getElementById("modFileInput");
  const modNameInput = document.getElementById("modNameInput");
  const tabLayoutSelect = document.getElementById("tabLayoutSelect");
  const themeSelect = document.getElementById("themeSelect");

  // IndexedDB helpers so large .zip / .epk / .jar / .js / .lua files are saved and downloadable anytime
  function openDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGetAll() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = req.result || [];
        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async function dbPut(record) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function dbGetById(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbDelete(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function dbClear() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function applySettings() {
    workspace.classList.remove("top-tabs", "left-tabs", "bottom-tabs");
    workspace.classList.add(`${settings.tabLayout}-tabs`);
    tabLayoutSelect.value = settings.tabLayout;

    document.body.classList.remove("theme-dark", "theme-emerald", "theme-light");
    document.body.classList.add(`theme-${settings.theme}`);
    themeSelect.value = settings.theme;
  }

  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    applySettings();
  }

  function getFileExtension(filename) {
    const dotIndex = filename.lastIndexOf(".");
    return dotIndex === -1 ? "" : filename.slice(dotIndex).toLowerCase();
  }

  function updateVersionBanner() {
    if (activeVersion === "all") {
      versionInfoBar.innerHTML =
        "Showing resource packs and mods across <strong>all Eaglercraft builds</strong> (Beta 1.3 through 26.4 &amp; Custom Clients).";
    } else {
      const rule = VERSION_RULES[activeVersion];
      versionInfoBar.innerHTML = `<strong>${rule.label}</strong> &mdash; ${rule.description} (Accepted types: <code>${rule.allowedExtensions.join(", ")}</code>)`;
    }
  }

  function renderCards() {
    const query = searchInput.value.trim().toLowerCase();
    const kindSelected = typeFilter.value;
    const allItems = [...importedItems, ...BUILTIN_RESOURCES];

    const filtered = allItems.filter((item) => {
      const matchesVersion = activeVersion === "all" || item.version === activeVersion;
      const matchesKind = kindSelected === "all" || item.kind === kindSelected;
      const matchesText =
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.version.toLowerCase().includes(query) ||
        (item.fileName && item.fileName.toLowerCase().includes(query));
      return matchesVersion && matchesKind && matchesText;
    });

    if (filtered.length === 0) {
      resourceGrid.innerHTML = `
        <div class="card">
          <h3>No matching packs or mods found</h3>
          <p>Try switching version tabs, clearing your search filter, or clicking <strong>+ Add Mod / Pack</strong>.</p>
        </div>
      `;
      return;
    }

    resourceGrid.innerHTML = filtered
      .map((item) => {
        const isMod = item.kind === "mod";
        const isImported = Boolean(item.isImported);
        const verLabel = VERSION_RULES[item.version] ? VERSION_RULES[item.version].label : item.version;
        const typeLabel = isMod ? "Mod" : "Resource Pack";

        return `
          <article class="card">
            <div>
              <div class="card-badges">
                <span class="badge badge-version">${escapeHtml(verLabel)}</span>
                <span class="badge ${isMod ? "badge-mod" : ""}">${typeLabel}</span>
                ${isImported ? `<span class="badge badge-imported">Imported</span>` : ""}
                <span class="badge">${escapeHtml(item.fileExt)}</span>
              </div>
              <h3>${escapeHtml(item.name)}</h3>
              <p>${escapeHtml(item.description)}</p>
            </div>
            <div class="card-meta">
              <span class="file-label-truncate" title="${escapeHtml(item.fileName || item.resolution || "")}">
                ${isImported ? escapeHtml(item.fileName) : `Resolution: ${item.resolution}`}
              </span>
              <div class="card-actions">
                ${
                  isImported
                    ? `<button class="btn btn-primary" data-download-imported="${item.id}">Download</button>
                       <button class="btn btn-secondary" data-remove-id="${item.id}">Remove</button>`
                    : `<button class="btn btn-primary" data-download-pack="${escapeHtml(item.name)}">Get Pack</button>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  versionTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    versionTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeVersion = btn.dataset.version;
    updateVersionBanner();
    renderCards();
  });

  searchInput.addEventListener("input", renderCards);
  typeFilter.addEventListener("change", renderCards);

  targetVersionSelect.addEventListener("change", () => {
    const ver = targetVersionSelect.value;
    const rule = VERSION_RULES[ver];
    if (rule) {
      expectedTypeHint.innerHTML = `<strong>${rule.label}</strong> requires file types: <code>${rule.allowedExtensions.join(" or ")}</code>`;
    }
  });

  addModForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const targetVer = targetVersionSelect.value;
    const kind = importKindSelect.value;
    const file = modFileInput.files[0];
    if (!targetVer || !file) return;

    const rule = VERSION_RULES[targetVer];
    const ext = getFileExtension(file.name);

    if (!rule.allowedExtensions.includes(ext)) {
      addModModal.classList.add("hidden");
      incompatibleDetails.textContent = `You tried to load "${file.name}" (${ext || "no extension"}) into ${rule.label}, which only supports ${rule.allowedExtensions.join(" or ")}.`;
      incompatibleOverlay.classList.remove("hidden");
      addModForm.reset();
      expectedTypeHint.textContent = "Select a version above to see its required file extension.";
      return;
    }

    const displayName = modNameInput.value.trim() || file.name;
    const sizeKB = Math.max(1, Math.round(file.size / 1024));
    const kindWord = kind === "pack" ? "resource pack" : "mod";
    const arrayBuffer = await file.arrayBuffer();

    const newRecord = {
      id: "imported-" + Date.now(),
      name: displayName,
      fileName: file.name,
      fileType: file.type || "application/octet-stream",
      fileExt: ext,
      kind: kind,
      isImported: true,
      version: targetVer,
      createdAt: Date.now(),
      fileData: arrayBuffer,
      description: `Imported ${ext} ${kindWord} verified compatible with ${rule.label} (${sizeKB} KB). Ready to download anytime.`
    };

    await dbPut(newRecord);
    importedItems = await dbGetAll();

    addModForm.reset();
    expectedTypeHint.textContent = "Select a version above to see its required file extension.";
    addModModal.classList.add("hidden");
    renderCards();
  });

  document.getElementById("dismissOverlayBtn").addEventListener("click", () => {
    incompatibleOverlay.classList.add("hidden");
  });

  resourceGrid.addEventListener("click", async (e) => {
    const dlImportedBtn = e.target.closest("[data-download-imported]");
    if (dlImportedBtn) {
      const id = dlImportedBtn.dataset.downloadImported;
      const record = await dbGetById(id);
      if (record && record.fileData) {
        const blob = new Blob([record.fileData], { type: record.fileType });
        triggerDownload(blob, record.fileName);
      }
      return;
    }

    const removeBtn = e.target.closest("[data-remove-id]");
    if (removeBtn) {
      const id = removeBtn.dataset.removeId;
      await dbDelete(id);
      importedItems = await dbGetAll();
      renderCards();
      return;
    }

    const packBtn = e.target.closest("[data-download-pack]");
    if (packBtn) {
      const packName = packBtn.dataset.downloadPack;
      const blob = new Blob([`Eaglercraft Resource Pack Manifest: ${packName}`], {
        type: "text/plain"
      });
      triggerDownload(
        blob,
        `${packName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-manifest.txt`
      );
    }
  });

  document.getElementById("openAddModBtn").addEventListener("click", () => {
    if (activeVersion !== "all" && VERSION_RULES[activeVersion]) {
      targetVersionSelect.value = activeVersion;
      targetVersionSelect.dispatchEvent(new Event("change"));
    }
    addModModal.classList.remove("hidden");
  });

  document.getElementById("openSettingsBtn").addEventListener("click", () => {
    settingsModal.classList.remove("hidden");
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.close).classList.add("hidden");
    });
  });

  tabLayoutSelect.addEventListener("change", () => {
    settings.tabLayout = tabLayoutSelect.value;
    saveSettings();
  });

  themeSelect.addEventListener("change", () => {
    settings.theme = themeSelect.value;
    saveSettings();
  });

  document.getElementById("resetModsBtn").addEventListener("click", async () => {
    await dbClear();
    importedItems = [];
    renderCards();
  });

  async function init() {
    applySettings();
    updateVersionBanner();
    try {
      importedItems = await dbGetAll();
    } catch (err) {
      console.error("IndexedDB load error:", err);
      importedItems = [];
    }
    renderCards();
  }

  init();
})();
