const COPY_TEXT = document.documentElement.lang === "pl"
  ? { done: "Skopiowano", failed: "Nie udało się skopiować. Zaznacz adres ręcznie." }
  : { done: "Copied", failed: "Copy failed. Select the address instead." };

for (const button of document.querySelectorAll("[data-copy]")) {
  const status = button.parentElement.querySelector(".copy-status");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
    } catch {
      status.textContent = COPY_TEXT.failed;
      return;
    }
    button.classList.add("is-done");
    status.textContent = COPY_TEXT.done;
    setTimeout(() => {
      button.classList.remove("is-done");
      status.textContent = "";
    }, 1400);
  });
}
