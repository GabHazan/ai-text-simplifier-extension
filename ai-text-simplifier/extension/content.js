let lastSelectedText = "";
let cache = {};
let debounceTimer;

document.addEventListener("mouseup", () => {
  const selectedText = window.getSelection().toString().trim();

  if (selectedText.length > 0) {
    lastSelectedText = selectedText;
    showFloatingButton();
  }
});

function showFloatingButton() {
  let button = document.getElementById("ai-simplify-btn");

  if (!button) {
    button = document.createElement("button");
    button.id = "ai-simplify-btn";
    button.textContent = "Simplify";
    button.onclick = simplifySelectedText;
    document.body.appendChild(button);
  }

  const pos = getSelectionPosition();

  if (pos) {
    button.style.position = "absolute";
    button.style.top = `${pos.top + 25}px`;
    button.style.left = `${pos.left}px`;
  }

  button.style.display = "block";
}

async function simplifySelectedText() {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(async () => {
    const mode = getSelectedMode();
    const cacheKey = `${mode}:${lastSelectedText}`;

    showResultBox("Loading...");

    if (cache[cacheKey]) {
      showResultBox(cache[cacheKey]);
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/simplify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: lastSelectedText,
          mode: mode,
        }),
      });

      const data = await response.json();

      cache[cacheKey] = data.simplified;
      showResultBox(data.simplified);
    } catch (error) {
      showResultBox("Error: Could not connect to backend.");
    }
  }, 300);
}

function getSelectedMode() {
  const modeSelect = document.getElementById("ai-mode-select");
  return modeSelect ? modeSelect.value : "simple";
}

function showResultBox(content) {
  let box = document.getElementById("ai-result-box");

  if (!box) {
    box = document.createElement("div");
    box.id = "ai-result-box";

    box.innerHTML = `
  <div id="ai-header">
    AI Result
  </div>

  <select id="ai-mode-select">
    <option value="simple">Simplify</option>
    <option value="child">Explain like I'm 10</option>
    <option value="summary">Summarize</option>
    <option value="professor">Explain like a professor</option>
  </select>

  <div id="ai-output"></div>

  <button id="ai-copy-btn">Copy</button>
`;

    document.body.appendChild(box);

    document.getElementById("ai-copy-btn").onclick = () => {
      const text = document.getElementById("ai-output").textContent;
      navigator.clipboard.writeText(text);
    };

    makeDraggable(box);
  }

  positionResultBox(box);
  document.getElementById("ai-output").textContent = content;
}

function positionResultBox(box) {
  const pos = getSelectionPosition();

  if (pos) {
    box.style.position = "absolute";
    box.style.top = `${pos.top + 30}px`;
    box.style.left = `${pos.left}px`;
  }
}

function getSelectionPosition() {
  const selection = window.getSelection();
  if (!selection.rangeCount) return null;

  const range = selection.getRangeAt(0);
  const rect = range.getBoundingClientRect();

  return {
    top: rect.top + window.scrollY,
    left: rect.left + window.scrollX,
  };
}

function makeDraggable(element) {
  let offsetX = 0;
  let offsetY = 0;
  let isDragging = false;

  const header = document.getElementById("ai-header");

  header.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - element.offsetLeft;
    offsetY = e.clientY - element.offsetTop;
  });

  document.addEventListener("mousemove", (e) => {
    if (isDragging) {
      element.style.left = `${e.clientX - offsetX}px`;
      element.style.top = `${e.clientY - offsetY}px`;
    }
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const box = document.getElementById("ai-result-box");
    if (box) box.remove();
  }
});

document.addEventListener("click", (e) => {
  const box = document.getElementById("ai-result-box");
  const button = document.getElementById("ai-simplify-btn");

  if (box && !box.contains(e.target) && e.target.id !== "ai-simplify-btn") {
    box.remove();
    if (button) button.remove();
  }
});

document.addEventListener("mouseup", () => {
  const selectedText = window.getSelection().toString().trim();
  const button = document.getElementById("ai-simplify-btn");

  if (selectedText.length > 0) {
    lastSelectedText = selectedText;
    showFloatingButton();
  } else {
    if (button) button.remove();
  }
});
