const toast = document.getElementById("toast");
const copySchemaButton = document.getElementById("copySchema");
const copyButtons = document.querySelectorAll("[data-copy-target]");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 1800);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    showToast("Clipboard access was blocked.");
  }
}

if (copySchemaButton) {
  copySchemaButton.addEventListener("click", () => {
    const schema = document.getElementById("schema")?.textContent?.trim() || "";
    copyText(schema, "Schema copied.");
  });
}

copyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("data-copy-target");
    const text = document.getElementById(targetId)?.textContent?.trim() || "";
    copyText(text, "SQL copied.");
  });
});
