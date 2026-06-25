const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const sourceDir = path.resolve(process.argv[2] || root);
const outputFile = path.join(root, "encrypted-payload.js");
const passphrase = process.env.ACCESS_GATE_PASSPHRASE;

const sourceFiles = [
  "default-progress.js",
  "curriculum-materials.js",
  "guide-details.js"
];

function readSourceData() {
  const context = { window: {} };
  vm.createContext(context);

  for (const fileName of sourceFiles) {
    const filePath = path.join(sourceDir, fileName);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing source file: ${filePath}`);
    }
    const source = fs.readFileSync(filePath, "utf8");
    vm.runInContext(source, context, { filename: fileName });
  }

  const payload = {
    defaultProgress: context.window.DEFAULT_JOURNEY_PROGRESS,
    curriculumMaterials: context.window.DEFAULT_CURRICULUM_MATERIALS,
    taskGuides: context.window.DEFAULT_TASK_GUIDES,
    projectGuides: context.window.DEFAULT_PROJECT_GUIDES
  };

  for (const [key, value] of Object.entries(payload)) {
    if (!value) {
      throw new Error(`Source data did not define ${key}`);
    }
  }

  return payload;
}

function encryptPayload(payload) {
  const plaintext = Buffer.from(JSON.stringify(payload), "utf8");
  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const iterations = 310000;
  const key = crypto.pbkdf2Sync(passphrase, salt, iterations, 32, "sha256");
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();
  const id = crypto
    .createHash("sha256")
    .update(salt)
    .update(iv)
    .update(ciphertext)
    .update(tag)
    .digest("hex");

  return {
    version: 1,
    id,
    algorithm: "AES-GCM",
    kdf: "PBKDF2-SHA-256",
    iterations,
    salt: salt.toString("base64"),
    iv: iv.toString("base64"),
    ciphertext: ciphertext.toString("base64"),
    tag: tag.toString("base64")
  };
}

if (!passphrase) {
  throw new Error("Set ACCESS_GATE_PASSPHRASE before generating encrypted-payload.js");
}

const encryptedPayload = encryptPayload(readSourceData());
const fileBody = `window.ENCRYPTED_JOURNEY_PAYLOAD = ${JSON.stringify(encryptedPayload, null, 2)};\n`;
fs.writeFileSync(outputFile, fileBody, "utf8");

console.log(`Wrote ${path.relative(root, outputFile)} (${encryptedPayload.id.slice(0, 12)})`);
