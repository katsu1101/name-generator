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


test("Japanese fictional royalty uses invented personal names and fictional court titles", () => {
  const data = JSON.parse(fs.readFileSync(
    path.join(dataRoot, "jp", "royalty.json"), "utf8"));
  assert.equal(data.family_mode, "none");
  assert.deepEqual(data.parts.family, []);
  const modern = data.parts.given.filter((entry) => entry.era.includes("modern"));
  const classic = data.parts.given.filter((entry) => entry.era.includes("classic"));
  assert.equal(modern.length, 12);
  assert.equal(classic.length, 15);
  assert.ok(modern.every((entry) => entry.childhood_forms?.length > 0));
  assert.ok(modern.every((entry) => entry.childhood_forms.every((form) => /宮さま$/.test(form.native))));
  assert.ok([...modern, ...classic].every((entry) => ![
    "徳仁", "文仁", "愛子", "山部", "安殿", "惟仁", "定省", "敦仁",
    "雅仁", "尊治", "額田部", "鸕野讚良", "氷高"
  ].includes(entry.native)), "real imperial names must not be included as generated candidates");
});


test("non-Japanese royalty candidates do not use real dynastic houses as personal surnames", () => {
  const regions = ["de", "eg", "en_gb", "es", "fr", "id", "ie", "in", "it", "nordic", "ru", "th", "vn"];
  for (const region of regions) {
    const data = JSON.parse(fs.readFileSync(
      path.join(dataRoot, region, "royalty.json"), "utf8"));
    assert.equal(data.family_mode, "none",
      `${region}/royalty.json must not attach a historical dynasty as a generated surname`);
    assert.deepEqual(data.parts.family, [],
      `${region}/royalty.json must not contain dynastic labels in the family pool`);
  }
});


test("Japanese nobility surnames use court-noble and established elite house names", () => {
  const data = JSON.parse(fs.readFileSync(
    path.join(dataRoot, "jp", "nobility.json"), "utf8"));
  const families = data.parts.family;
  const names = new Set(families.map((entry) => entry.native));
  assert.equal(families.length, 44);
  assert.equal(names.size, families.length, "surname candidates must be unique");
  assert.ok(families.every((entry) =>
    entry.era.includes("modern") && entry.era.includes("classic")));
  for (const family of families) {
    assert.ok(family.native.trim().length > 0, "surname must have a native spelling");
    assert.ok(family.katakana.trim().length > 0, "surname must have a katakana reading");
    assert.ok(Number.isFinite(family.weight) && family.weight > 0,
      `${family.native} must have a positive generation weight`);
  }
});


test("Japanese nobility historical personal-name entries have valid structure", () => {
  const data = JSON.parse(fs.readFileSync(
    path.join(dataRoot, "jp", "nobility.json"), "utf8"));
  const historicalNames = data.parts.given.filter((entry) =>
    entry.era.includes("classic"));

  assert.ok(historicalNames.length > 0,
    "historical personal-name pool must not be empty");

  for (const entry of historicalNames) {
    assert.equal(typeof entry.native, "string");
    assert.ok(entry.native.trim().length > 0, "personal name must have a native spelling");
    assert.equal(typeof entry.katakana, "string");
    assert.ok(entry.katakana.trim().length > 0, "personal name must have a katakana reading");
    assert.ok(["male", "female", "neutral"].includes(entry.gender),
      "personal name must declare a supported gender");
    assert.ok(Number.isFinite(entry.weight) && entry.weight > 0,
      "personal name must have a positive generation weight");
  }
});


test("servant and slave classes do not generate surnames or inherit base surnames", () => {
  for (const regionEntry of fs.readdirSync(dataRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())) {
    const regionDirectory = path.join(dataRoot, regionEntry.name);
    for (const fileName of fs.readdirSync(regionDirectory)
      .filter((name) => name.endsWith(".json") && !name.startsWith("_"))) {
      const filePath = path.join(regionDirectory, fileName);
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      if (!["servant", "slave"].includes(data.class_id)) continue;

      assert.equal(data.family_mode, "none",
        `${filePath}: servant and slave classes must disable surnames`);
      assert.deepEqual(data.parts.family, [],
        `${filePath}: servant and slave classes must not define surname candidates`);
    }
  }
});
