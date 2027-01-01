import assert from "node:assert/strict";
import test from "node:test";
import { withBase } from "../src/lib/paths.ts";

test("joins home, section routes, fragments, and assets under the Pages base", () => {
  assert.equal(withBase("/ardhan-portfolio", "/"), "/ardhan-portfolio/");
  assert.equal(
    withBase("/ardhan-portfolio/", "projects/"),
    "/ardhan-portfolio/projects/",
  );
  assert.equal(
    withBase("/ardhan-portfolio/", "/about/#experience"),
    "/ardhan-portfolio/about/#experience",
  );
  assert.equal(
    withBase("/ardhan-portfolio/", "404.html"),
    "/ardhan-portfolio/404.html",
  );
  assert.equal(
    withBase("/ardhan-portfolio/", "/fonts/inter-OFL.txt"),
    "/ardhan-portfolio/fonts/inter-OFL.txt",
  );
});

test("preserves an existing base prefix and supports root deployments", () => {
  assert.equal(
    withBase("/ardhan-portfolio/", "/ardhan-portfolio/projects/"),
    "/ardhan-portfolio/projects/",
  );
  assert.equal(
    withBase("/ardhan-portfolio/", "/ardhan-portfolio"),
    "/ardhan-portfolio/",
  );
  assert.equal(
    withBase("/ardhan-portfolio/", "/ardhan-portfolio-demo/"),
    "/ardhan-portfolio/ardhan-portfolio-demo/",
  );
  assert.equal(withBase("/", "about/"), "/about/");
  assert.equal(withBase("/", ""), "/");
});
