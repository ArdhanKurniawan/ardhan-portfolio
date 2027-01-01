// @ts-check
/* global document, window */

(() => {
  const root = document.documentElement;
  if (root.dataset.theme) return;

  const key = "ardhan-portfolio:theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");

  /** @param {string | null} value */
  function normalize(value) {
    return value === "light" || value === "dark" ? value : "system";
  }

  /** @type {"light" | "dark" | "system"} */
  let preference = "system";
  try {
    preference = normalize(window.localStorage.getItem(key));
  } catch {
    // The OS preference remains available when storage is blocked.
  }

  function applyTheme() {
    root.dataset.theme =
      preference === "system"
        ? system.matches
          ? "dark"
          : "light"
        : preference;
  }

  applyTheme();
  system.addEventListener("change", () => {
    if (preference === "system") applyTheme();
  });

  document.addEventListener(
    "DOMContentLoaded",
    () => {
      const controls = /** @type {NodeListOf<HTMLSelectElement>} */ (
        document.querySelectorAll("select[data-theme-control]")
      );

      for (const control of controls) {
        control.value = preference;
        control.disabled = false;
        control.addEventListener("change", () => {
          preference = normalize(control.value);
          applyTheme();
          for (const sibling of controls) sibling.value = preference;

          try {
            if (preference === "system") window.localStorage.removeItem(key);
            else window.localStorage.setItem(key, preference);
          } catch {
            // Explicit choices can still apply until the next navigation.
          }
        });
      }
    },
    { once: true },
  );
})();
