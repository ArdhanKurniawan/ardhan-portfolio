import assert from "node:assert/strict";
import test from "node:test";
import { initNavigation } from "../src/scripts/navigation.ts";

function emitter(properties = {}) {
  const events = new Map();
  return {
    ...properties,
    addEventListener(name, handler) {
      const handlers = events.get(name) ?? [];
      handlers.push(handler);
      events.set(name, handlers);
    },
    emit(name, event = {}) {
      for (const handler of events.get(name) ?? []) handler(event);
    },
  };
}

function headerFixture() {
  const ownerDocument = emitter({ activeElement: null });
  const attributes = new Map([["aria-expanded", "false"]]);
  const toggle = emitter({
    hidden: true,
    getAttribute: (name) => attributes.get(name),
    setAttribute: (name, value) => attributes.set(name, value),
    focus: () => {
      ownerDocument.activeElement = toggle;
    },
  });
  const link = {
    focus: () => {
      ownerDocument.activeElement = link;
    },
  };
  const panel = emitter({
    contains: (node) => node === link,
    querySelector: () => link,
  });
  const header = emitter({
    ownerDocument,
    querySelector: (name) =>
      name === "[data-navigation-toggle]" ? toggle : panel,
  });
  const desktop = emitter({ matches: false });
  return {
    header,
    toggle,
    link,
    ownerDocument,
    desktop,
    expanded: () => attributes.get("aria-expanded"),
  };
}

test("disclosure opens once and Escape closes it with focus on the toggle", () => {
  const { header, toggle, link, desktop, ownerDocument, expanded } =
    headerFixture();
  initNavigation(header, desktop);
  initNavigation(header, desktop);
  assert.equal(toggle.hidden, false);
  toggle.emit("click");
  assert.equal(expanded(), "true");
  link.focus();
  let prevented = false;
  header.emit("keydown", {
    key: "Escape",
    preventDefault: () => {
      prevented = true;
    },
  });
  assert.equal(prevented, true);
  assert.equal(expanded(), "false");
  assert.equal(ownerDocument.activeElement, toggle);
});

test("breakpoint changes close the mobile disclosure and keep focus visible", () => {
  const { header, toggle, link, desktop, ownerDocument, expanded } =
    headerFixture();
  initNavigation(header, desktop);
  toggle.focus();
  toggle.emit("click");
  desktop.matches = true;
  desktop.emit("change");
  assert.equal(expanded(), "false");
  assert.equal(ownerDocument.activeElement, link);
  desktop.matches = false;
  desktop.emit("change");
  assert.equal(ownerDocument.activeElement, toggle);
});
