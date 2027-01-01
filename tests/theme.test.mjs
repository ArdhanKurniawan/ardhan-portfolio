import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { URL } from "node:url";
import { runInNewContext } from "node:vm";

const key = "ardhan-portfolio:theme";

function events(properties = {}) {
  const listeners = new Map();

  return {
    ...properties,
    addEventListener(type, listener, options) {
      const entries = listeners.get(type) ?? [];
      entries.push({ listener, once: options?.once });
      listeners.set(type, entries);
    },
    emit(type) {
      const entries = listeners.get(type) ?? [];
      listeners.set(
        type,
        entries.filter(({ once }) => !once),
      );
      for (const { listener } of entries) listener();
    },
    listenerCount(type) {
      return (listeners.get(type) ?? []).length;
    },
  };
}

function page({
  dark = false,
  values = new Map(),
  storage = "available",
} = {}) {
  const script = readFileSync(
    new URL("../src/scripts/theme.js", import.meta.url),
    "utf8",
  );
  const root = { dataset: {} };
  const media = events({ matches: dark });
  const control = events({ value: "system", disabled: true });
  const document = events({
    documentElement: root,
    querySelectorAll: () => [control],
  });
  const window = {
    matchMedia(query) {
      assert.equal(query, "(prefers-color-scheme: dark)");
      return media;
    },
    get localStorage() {
      if (storage === "blocked") throw new Error("Storage access is blocked");
      return {
        getItem: (name) => values.get(name) ?? null,
        setItem(name, value) {
          if (storage === "read-only")
            throw new Error("Storage writes are blocked");
          values.set(name, value);
        },
        removeItem: (name) => values.delete(name),
      };
    },
  };
  const execute = () => runInNewContext(script, { document, window });
  execute();

  return {
    control,
    media,
    execute,
    theme: () => root.dataset.theme,
    ready: () => document.emit("DOMContentLoaded"),
    select(value) {
      control.value = value;
      control.emit("change");
    },
    setOS(dark) {
      media.matches = dark;
      media.emit("change");
    },
  };
}

test("applies System before the control is available and follows OS changes", () => {
  const current = page({ dark: true });
  assert.equal(current.theme(), "dark");
  assert.equal(current.control.disabled, true);
  current.ready();
  assert.equal(current.control.value, "system");
  assert.equal(current.control.disabled, false);
  current.setOS(false);
  assert.equal(current.theme(), "light");
});

test("persists both explicit choices across pages and clears the choice for System", () => {
  const values = new Map();
  const first = page({ values });
  first.ready();
  first.select("dark");
  assert.equal(values.get(key), "dark");

  const reloaded = page({ values });
  assert.equal(reloaded.theme(), "dark");
  reloaded.ready();
  assert.equal(reloaded.control.value, "dark");
  reloaded.setOS(false);
  assert.equal(reloaded.theme(), "dark");

  reloaded.select("light");
  reloaded.setOS(true);
  assert.equal(reloaded.theme(), "light");
  assert.equal(page({ values, dark: true }).theme(), "light");

  reloaded.select("system");
  assert.equal(values.has(key), false);
  assert.equal(reloaded.theme(), "dark");
});

test("falls back to System for an unrecognized saved value", () => {
  const current = page({ dark: true, values: new Map([[key, "invalid"]]) });
  assert.equal(current.theme(), "dark");
  current.ready();
  assert.equal(current.control.value, "system");
});

test("keeps in-page switching usable when reading or writing storage throws", () => {
  for (const storage of ["blocked", "read-only"]) {
    const current = page({ dark: true, storage });
    assert.equal(current.theme(), "dark");
    current.ready();
    current.select("light");
    assert.equal(current.theme(), "light");
    current.select("system");
    assert.equal(current.theme(), "dark");
  }
});

test("does not bind multiple OS or control listeners if initialized twice", () => {
  const current = page();
  current.execute();
  current.ready();
  current.execute();
  assert.equal(current.media.listenerCount("change"), 1);
  assert.equal(current.control.listenerCount("change"), 1);
});
