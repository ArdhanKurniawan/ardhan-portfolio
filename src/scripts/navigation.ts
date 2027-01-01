export function initNavigation(header: HTMLElement, desktop: MediaQueryList) {
  const toggle = header.querySelector<HTMLButtonElement>(
    "[data-navigation-toggle]",
  );
  const panel = header.querySelector<HTMLElement>("[data-navigation-panel]");
  if (!toggle?.hidden || !panel) return;

  const doc = header.ownerDocument;
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const close = (restoreFocus = false) => {
    if (!isOpen()) return;
    toggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(!isOpen()));
  });

  header.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    event.preventDefault();
    close(true);
  });

  header.addEventListener("focusout", (event) => {
    if (
      event.relatedTarget instanceof Node &&
      !header.contains(event.relatedTarget)
    )
      close();
  });

  doc.addEventListener("click", (event) => {
    if (event.target instanceof Node && !header.contains(event.target)) {
      close(panel.contains(doc.activeElement));
    }
  });

  panel.addEventListener("click", (event) => {
    if (
      event.target instanceof Element &&
      event.target.closest("a[href]") &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      close();
    }
  });

  desktop.addEventListener("change", () => {
    const focused = doc.activeElement;
    close();

    if (desktop.matches && focused === toggle) {
      panel.querySelector<HTMLElement>("a[href]")?.focus();
    } else if (!desktop.matches && panel.contains(focused)) {
      toggle.focus();
    }
  });

  toggle.hidden = false;
}
