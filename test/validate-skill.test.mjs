import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const validator = fileURLToPath(
  new URL("../scripts/validate-skill.mjs", import.meta.url),
);

function validate(content) {
  const directory = mkdtempSync(join(tmpdir(), "sleak-validate-"));
  try {
    mkdirSync(join(directory, "scripts"));
    copyFileSync(validator, join(directory, "scripts", "validate-skill.mjs"));
    writeFileSync(join(directory, "SKILL.md"), content);
    return spawnSync(
      process.execPath,
      [join(directory, "scripts", "validate-skill.mjs")],
      {
        encoding: "utf8",
      },
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

for (const [name, newline] of [
  ["LF", "\n"],
  ["CRLF", "\r\n"],
]) {
  test(`accepts valid skill frontmatter with ${name} line endings`, () => {
    const skill = [
      "---",
      "name: sleak",
      "description: >-",
      "  Design guide.",
      "---",
      "[checklist](checklist.md)",
      "",
    ].join(newline);
    const result = validate(skill);

    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Sleak skill bundle is valid/);
  });
}

test("rejects skill content without frontmatter", () => {
  const result = validate("name: sleak\n[checklist](checklist.md)\n");

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /SKILL\.md must start with YAML frontmatter/);
});
