let detector = null;
let initPromise = null;

async function initDetector() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    try {
      const { default: initWasm, ConfDetect } = await import(
        chrome.runtime.getURL("pkg/confdetect_wasm.js")
      );
      const rulesUrl = chrome.runtime.getURL("conf-rules.json");
      const rules = await fetch(rulesUrl).then((r) => r.text());
      await initWasm();
      detector = new ConfDetect(rules);
    } catch (e) {
      console.error("[ConfDetect] Failed to init wasm:", e);
    }
  })();
  return initPromise;
}

function ensureWarningElement(input) {
  if (input.__confdetectWarning) return input.__confdetectWarning;
  const span = document.createElement("div");
  span.style.marginTop = "4px";
  span.style.fontSize = "11px";
  span.style.fontFamily =
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  span.style.color = "#fbbf24";
  span.style.maxWidth = "420px";
  span.style.whiteSpace = "normal";
  input.insertAdjacentElement("afterend", span);
  input.__confdetectWarning = span;
  return span;
}

function attachToInput(input) {
  if (input.__confdetectAttached) return;
  input.__confdetectAttached = true;

  input.addEventListener("blur", async () => {
    const value = String(input.value || "");
    if (!value.trim()) {
      if (input.__confdetectWarning) {
        input.__confdetectWarning.textContent = "";
      }
      return;
    }

    await initDetector();
    if (!detector) return;

    const isConf = detector.is_confidential(value, "password");
    const warningEl = ensureWarningElement(input);

    if (isConf) {
      const t = detector.detect_type(value, "password");
      warningEl.textContent = t
        ? `ConfDetect: обнаружен возможный секрет (${t}). Подумайте, стоит ли вводить это здесь.`
        : "ConfDetect: строка похожа на секрет. Подумайте, стоит ли вводить это здесь.";
    } else {
      warningEl.textContent = "";
    }
  });
}

function scanPage() {
  const candidates = document.querySelectorAll(
    'input[type="password"], input[type="text"], input[type="email"], textarea'
  );
  for (const el of candidates) {
    attachToInput(el);
  }
}

// Первый проход после загрузки документа
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", scanPage);
} else {
  scanPage();
}

// Простейшее наблюдение за динамическими изменениями DOM
const observer = new MutationObserver(() => {
  scanPage();
});

observer.observe(document.documentElement || document.body, {
  childList: true,
  subtree: true,
});

