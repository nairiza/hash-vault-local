import { hashText, hashFile } from "./crypto.js";
import { loadHistory, saveEntry } from "./storage.js";
import { exportHistoryAsJson } from "./export.js";
import { setupDropZone, updateCompareStatus, renderHistory, showToast } from "./ui.js";

const textInput = document.getElementById("text-input");
const btnHashText = document.getElementById("btn-hash-text");
const btnClear = document.getElementById("btn-clear");
const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("file-input");
const hashResult = document.getElementById("hash-result");
const btnCopy = document.getElementById("btn-copy");
const compareInput = document.getElementById("compare-input");
const compareStatus = document.getElementById("compare-status");
const btnExport = document.getElementById("btn-export");
const historyList = document.getElementById("history-list");
const toastEl = document.getElementById("toast");

let currentHash = "";

async function copyToClipboard(text) {
  if (!text) return;
  await navigator.clipboard.writeText(text);
  showToast(toastEl, "Hash copiado al portapapeles");
}

function displayHash(label, hash) {
  currentHash = hash;
  hashResult.textContent = hash;
  updateCompareStatus(currentHash, compareInput.value, compareStatus);
  const updated = saveEntry({ label, hash });
  renderHistory(historyList, updated, copyToClipboard);
}

btnHashText.addEventListener("click", async () => {
  const value = textInput.value;
  if (!value.trim()) {
    showToast(toastEl, "Ingresa un texto para calcular su hash");
    return;
  }
  const digest = await hashText(value);
  displayHash(`Texto (${value.length} caracteres)`, digest);
  showToast(toastEl, "SHA-256 calculado");
});

btnClear.addEventListener("click", () => {
  textInput.value = "";
  compareInput.value = "";
  currentHash = "";
  hashResult.textContent = "Sin calcular aún...";
  compareStatus.textContent = "";
  compareStatus.className = "status-badge";
  showToast(toastEl, "Formulario limpiado");
});

btnCopy.addEventListener("click", () => copyToClipboard(currentHash));

compareInput.addEventListener("input", () => {
  updateCompareStatus(currentHash, compareInput.value, compareStatus);
});

btnExport.addEventListener("click", () => {
  const history = loadHistory();
  if (!history.length) {
    showToast(toastEl, "No hay historial para exportar");
    return;
  }
  exportHistoryAsJson(history);
  showToast(toastEl, "Reporte JSON exportado");
});

setupDropZone(dropZone, fileInput, async (file) => {
  const digest = await hashFile(file);
  displayHash(`Archivo: ${file.name}`, digest);
  showToast(toastEl, `Archivo auditado: ${file.name}`);
});

renderHistory(historyList, loadHistory(), copyToClipboard);
