document.addEventListener("DOMContentLoaded", () => {
  /** 4 символи — має збігатися з maxlength поля пароля. */
  const PASSWORD = "28032007";

  const loader = document.getElementById("loader");
  const app = document.getElementById("app");
  const passwordInput = document.getElementById("passwordInput");
  const enterBtn = document.getElementById("enterBtn");
  const errorText = document.getElementById("errorText");

  if (!loader || !app || !passwordInput || !enterBtn || !errorText) {
    return;
  }

  function clearError() {
    errorText.textContent = "";
    errorText.classList.remove("show");
  }

  function showError(message) {
    errorText.textContent = message;
    errorText.classList.add("show");
  }

  function shakeInput() {
    passwordInput.classList.remove("input-error");
    passwordInput.offsetWidth;
    passwordInput.classList.add("input-error");
    passwordInput.addEventListener(
      "animationend",
      () => passwordInput.classList.remove("input-error"),
      { once: true },
    );
  }

  function tryUnlock() {
    const value = passwordInput.value;

    if (value === PASSWORD) {
      clearError();
      passwordInput.value = "";
      passwordInput.blur();

      loader.classList.add("hide");
      app.classList.add("show");
      return;
    }

    showError("Wrong password");
    shakeInput();
  }

  enterBtn.addEventListener("click", tryUnlock);

  passwordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      tryUnlock();
    }
  });

  passwordInput.addEventListener("input", () => {
    clearError();
    const requiredLength = Number(passwordInput.getAttribute("maxlength"));
    if (
      Number.isFinite(requiredLength) &&
      passwordInput.value.length >= requiredLength
    ) {
      enterBtn.click();
    }
  });

  passwordInput.focus();
});

document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openPoemBtn");
  const modal = document.getElementById("poemModal");
  const closeBtn = modal?.querySelector(".close");

  if (!openBtn || !modal || !closeBtn) {
    return;
  }

  openBtn.addEventListener("click", () => {
    modal.classList.add("show");
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
    }
  });
});
