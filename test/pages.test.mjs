import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

test("the home page links to the menu", async () => {
  assert.match(await readFile("src/app/page.tsx", "utf8"), /href="\/menu"/);
});
