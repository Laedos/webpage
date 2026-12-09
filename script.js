for (const button of document.querySelectorAll("[data-copy]")) {
  const status = button.parentElement.querySelector(".copy-status");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
    } catch {
      status.textContent = "Copy failed. Select the address instead.";
      return;
    }
    button.classList.add("is-done");
    status.textContent = "Copied";
    setTimeout(() => {
      button.classList.remove("is-done");
      status.textContent = "";
    }, 1400);
  });
}
