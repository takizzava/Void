import initWasm, { ConfDetect } from "./pkg/confdetect_wasm.js";

let detector = null;

const inputEl = document.getElementById("secret-input");
const btnEl = document.getElementById("check-btn");
const statusEl = document.getElementById("status");

async function initDetector() {
  try {
    statusEl.textContent = "Загрузка правил...";
    const rulesUrl = chrome.runtime.getURL("conf-rules.json");
    const rules = await fetch(rulesUrl).then(r => r.text());

    await initWasm();
    detector = new ConfDetect(rules);

    btnEl.disabled = false;
    btnEl.textContent = "Проверить";
    statusEl.textContent = "Готово к проверке.";
    statusEl.className = "status status-ok";
  } catch (e) {
    console.error(e);
    btnEl.disabled = true;
    btnEl.textContent = "Ошибка";
    statusEl.textContent = "Не удалось инициализировать ConfDetect. Убедитесь, что папка pkg/ собрана через wasm-pack.";
    statusEl.className = "status status-error";
  }
}

btnEl.addEventListener("click", (e) => {
  e.preventDefault();
  const value = String(inputEl.value || "");

  if (!detector) {
    statusEl.textContent = "Движок ещё не инициализирован.";
    statusEl.className = "status status-error";
    return;
  }

  if (!value.trim()) {
    statusEl.textContent = "Введите текст для проверки.";
    statusEl.className = "status status-error";
    return;
  }

  const isConfidential = detector.is_confidential(value, "password");
  if (isConfidential) {
    const t = detector.detect_type(value, "password");
    statusEl.textContent = t
      ? `Обнаружен секрет (${t}). Не вставляйте это в публичные места.`
      : "Обнаружен секрет. Не вставляйте это в публичные места.";
    statusEl.className = "status status-warn";
  } else {
    statusEl.textContent = "Секретов не обнаружено. Строка выглядит безопасной.";
    statusEl.className = "status status-ok";
  }
});

initDetector();

