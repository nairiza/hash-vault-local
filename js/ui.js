let toastTimer;

export function showToast(toastEl, message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

export function setupDropZone(dropZone, fileInput, onFileSelected) {
  dropZone.addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) onFileSelected(file);
  });

  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("dragover");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("dragover");
  });

  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragover");
    const file = e.dataTransfer.files[0];
    if (file) onFileSelected(file);
  });
}

export function updateCompareStatus(currentHash, expectedHash, statusEl) {
  const cleanExpected = expectedHash.trim().toLowerCase();
  statusEl.className = "status-badge";

  if (!cleanExpected || !currentHash) {
    statusEl.textContent = "";
    return;
  }

  if (currentHash.toLowerCase() === cleanExpected) {
    statusEl.textContent = "Integridad verificada: los hashes coinciden.";
    statusEl.classList.add("match");
  } else {
    statusEl.textContent = "Alerta: los hashes no coinciden.";
    statusEl.classList.add("mismatch");
  }
}

export function renderHistory(listEl, history, onCopy) {
  listEl.innerHTML = "";
  if (!history.length) {
    listEl.innerHTML = `<li class="history-item">Sin auditorías registradas aún.</li>`;
    return;
  }

  history.forEach((item) => {
    const li = document.createElement("li");
    li.className = "history-item";
    li.innerHTML = `
      <div>
        <strong>${item.label}</strong><br />
        <code>${item.hash.slice(0, 24)}...</code>
      </div>
      <button class="btn secondary" type="button">Copiar</button>
    `;
    li.querySelector("button").addEventListener("click", () => onCopy(item.hash));
    listEl.appendChild(li);
  });
}
