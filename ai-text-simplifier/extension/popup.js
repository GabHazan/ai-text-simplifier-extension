document.getElementById("simplifyBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(
    tab.id,
    { action: "getSelectedText" },
    async (response) => {
      const text = response.text;

      document.getElementById("originalText").textContent = text;

      const result = await fetch("http://127.0.0.1:5000/simplify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await result.json();
      document.getElementById("simplifiedText").textContent = data.simplified;
    },
  );
});
