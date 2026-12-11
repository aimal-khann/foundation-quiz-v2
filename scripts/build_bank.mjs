import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const bankDir = path.join(rootDir, 'bank');
const configPath = path.join(bankDir, 'exams.config.json');
const orderPath = path.join(bankDir, 'exam1-id-order.json');
const outPath = path.join(rootDir, 'questions.js');

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle(arr, seed = 20261211) {
  const copy = [...arr];
  const rand = mulberry32(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const existingOrder = fs.existsSync(orderPath)
  ? JSON.parse(fs.readFileSync(orderPath, 'utf8'))
  : [];
const exam1IdMap = new Map(existingOrder.map((row) => [row.question, row.id]));

const exam1Raw = [];
const exam2ExtraRaw = [];
const seenSections = new Set();

for (const srcSpec of config.SOURCE_DIRS) {
  const fullDir = path.join(rootDir, srcSpec.dir);
  const files = fs
    .readdirSync(fullDir)
    .filter((f) => f.endsWith('.js'))
    .sort();

  for (const file of files) {
    const filePath = path.join(fullDir, file);
    const ctx = { window: { CHAPTER_DATA: {} } };
    vm.runInNewContext(fs.readFileSync(filePath, 'utf8'), ctx);
    const mod = Object.values(ctx.window.CHAPTER_DATA)[0];
    if (!mod || !Array.isArray(mod.questions)) {
      throw new Error(`Invalid module structure in ${filePath}`);
    }

    for (const q of mod.questions) {
      const normalized = {
        ...q,
        category: srcSpec.categoryOverride || q.category,
        tracks: [...srcSpec.tracks]
      };

      // Normalize backward-compatible fields expected by app.js
      if (!normalized.distractors && normalized.why_incorrect) {
        normalized.distractors = normalized.why_incorrect;
      }
      if (!normalized.why_incorrect && normalized.distractors) {
        normalized.why_incorrect = normalized.distractors;
      }
      if (!normalized.whyCorrect && normalized.explanation) {
        normalized.whyCorrect = normalized.explanation;
      }

      // Validate basic question shape
      if (!normalized.question || !normalized.options || !normalized.correct) {
        throw new Error(`Malformed question in ${filePath} (id ${q.id})`);
      }
      for (const optKey of ['A', 'B', 'C', 'D']) {
        if (!normalized.options[optKey]) {
          throw new Error(`Missing option ${optKey} in ${filePath} (id ${q.id})`);
        }
      }

      seenSections.add(normalized.section);
      if (srcSpec.tracks.includes('exam1')) {
        exam1Raw.push(normalized);
      } else {
        exam2ExtraRaw.push(normalized);
      }
    }
  }
}

// Preserve exact 1..263 IDs for Exam 1 returning learners
const exam1Placed = [];
const exam1Unmatched = [];
for (const q of exam1Raw) {
  const preservedId = exam1IdMap.get(q.question);
  if (preservedId !== undefined) {
    exam1Placed.push({ ...q, id: preservedId });
  } else {
    exam1Unmatched.push(q);
  }
}
exam1Placed.sort((a, b) => a.id - b.id);
let nextId = exam1Placed.length > 0 ? exam1Placed[exam1Placed.length - 1].id + 1 : 1;
for (const q of exam1Unmatched) {
  exam1Placed.push({ ...q, id: nextId++ });
}

// Deterministically shuffle Exam 2 additions so random-order matrix mixes Part I & II cleanly
const shuffledExtras = deterministicShuffle(exam2ExtraRaw).map((q) => ({
  ...q,
  id: nextId++
}));

const allQuestions = [...exam1Placed, ...shuffledExtras];

// Verify no duplicate IDs and all SECTIONS_ORDER entries exist
const idSet = new Set();
for (const q of allQuestions) {
  if (idSet.has(q.id)) throw new Error(`Duplicate ID ${q.id}`);
  idSet.add(q.id);
}
for (const sec of seenSections) {
  if (!config.SECTIONS_ORDER.includes(sec)) {
    throw new Error(`Section "${sec}" missing from SECTIONS_ORDER in bank/exams.config.json`);
  }
}

const examCounts = {};
for (const ex of config.EXAMS) {
  examCounts[ex.id] = allQuestions.filter((q) => q.tracks.includes(ex.id)).length;
}

const payload = {
  EXAM_CONFIG: {
    title: 'PCAO-F V2 & CCAO-F Certification Studio',
    subtitle: `${allQuestions.length}-Scenario Two-Track Certification Exam Portal`,
    totalCapacity: allQuestions.length,
    durationMinutes: 250,
    passingScore: '720 / 1000',
    calculatorAllowed: false
  },
  EXAMS: config.EXAMS.map((ex) => ({
    ...ex,
    totalQuestions: examCounts[ex.id],
    domainCount: config.CATEGORIES.filter((c) => c.tracks.includes(ex.id)).length,
    sectionCount: config.CATEGORIES.filter((c) => c.tracks.includes(ex.id)).reduce(
      (sum, c) => sum + c.topics.length,
      0
    )
  })),
  CATEGORIES: config.CATEGORIES,
  SECTIONS_ORDER: config.SECTIONS_ORDER,
  QUESTIONS: allQuestions
};

const banner = `// AUTO-GENERATED BY scripts/build_bank.mjs — DO NOT HAND-EDIT.\n// Edit modular files inside bank/ and run: node scripts/build_bank.mjs\n`;
fs.writeFileSync(outPath, `${banner}window.PCAOF_DATA = ${JSON.stringify(payload, null, 2)};\n`, 'utf8');

console.log(`Built questions.js -> Total: ${allQuestions.length} | Exam counts: ${JSON.stringify(examCounts)}`);
