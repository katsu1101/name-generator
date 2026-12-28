/* eslint @typescript-eslint/no-require-imports: "off" */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const dataRoot = path.join(process.cwd(), "src", "data", "by_region");
const allowedEras = new Set(["modern", "classic"]);

function findJsonFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory()
      ? findJsonFiles(entryPath)
      : entry.name.endsWith(".json")
        ? [entryPath]
        : [];
  });
}

test("all name entries declare at least one supported era", () => {
  for (const filePath of findJsonFiles(dataRoot)) {
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    for (const [partName, entries] of Object.entries(data.parts ?? {})) {
      for (const entry of entries) {
        assert.ok(Array.isArray(entry.era) && entry.era.length > 0,
          `${filePath}: ${partName} ${entry.native} has no era`);
        for (const era of entry.era) {
          assert.ok(allowedEras.has(era),
            `${filePath}: ${partName} ${entry.native} has unknown era ${era}`);
        }
      }
    }
  }
});

test("general name pools are not silently reused for historical generation", () => {
  for (const region of fs.readdirSync(dataRoot, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
    const filePath = path.join(dataRoot, region.name, "_base.json");
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    for (const [partName, entries] of Object.entries(data.parts ?? {})) {
      for (const entry of entries) {
        assert.deepEqual(entry.era, ["modern"],
          `${filePath}: ${partName} ${entry.native} must be explicitly classified`);
      }
    }
  }
});

test("name templates use only supported placeholders", () => {
  const patterns = JSON.parse(fs.readFileSync(
    path.join(process.cwd(), "src", "data", "region_patterns.json"), "utf8"));
  const supported = new Set(["family", "given", "childhood_name"]);
  for (const group of patterns) {
    for (const pattern of group.patterns) {
      const placeholders = [...pattern.template.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]);
      for (const placeholder of placeholders) {
        assert.ok(supported.has(placeholder),
          `${group.regionId}/${pattern.id} uses unsupported placeholder ${placeholder}`);
      }
    }
  }
});

test("Japanese royalty data does not model a palace title as a surname", () => {
  const data = JSON.parse(fs.readFileSync(
    path.join(dataRoot, "jp", "royalty.json"), "utf8"));
  assert.deepEqual(data.parts.family, []);
});


test("modern Japanese imperial names use personal names and honorific childhood titles", () => {
  const data = JSON.parse(fs.readFileSync(
    path.join(dataRoot, "jp", "royalty.json"), "utf8"));
  assert.deepEqual(data.parts.family, []);
  assert.equal(data.childhood_label, "御称号");
  assert.deepEqual(
    data.parts.given.filter((entry) => entry.era.includes("modern")).map((entry) => [entry.native, entry.childhood_forms?.[0]?.native]),
    [
      ["徳仁", "浩宮さま"],
      ["文仁", "礼宮さま"],
      ["愛子", "敬宮さま"],
    ]
  );
  for (const entry of data.parts.given.filter((candidate) => candidate.era.includes("modern"))) {
    assert.deepEqual(entry.era, ["modern"]);
    assert.ok(!entry.childhood_forms?.some((form) => /ちゃん|くん/.test(form.native)),
      `${entry.native} must not use ordinary childhood nicknames`);
  }
});


test("Japanese royalty never inherits common surnames and has historical personal-name candidates", () => {
  const data = JSON.parse(fs.readFileSync(
    path.join(dataRoot, "jp", "royalty.json"), "utf8"));
  assert.equal(data.family_mode, "none");
  assert.deepEqual(data.parts.family, []);
  assert.ok(data.parts.given.some((entry) => entry.era.includes("classic")),
    "historical Japanese royalty must have classic-era given names");
  assert.ok(data.parts.given.some((entry) => entry.native === "定省" && entry.era.includes("classic")));
  assert.ok(data.parts.given.some((entry) => entry.native === "額田部" && entry.gender === "female"));
});
