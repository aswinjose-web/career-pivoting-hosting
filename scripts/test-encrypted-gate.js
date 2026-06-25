const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

function read(filePath) {
  return fs.readFileSync(path.join(root, filePath), "utf8");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function fileExists(filePath) {
  return fs.existsSync(path.join(root, filePath));
}

function assertNoPlaintextRoadmapContent() {
  const plaintextMarkers = [
    "RW5naW5lZXJpbmcgU3RhdHVzIENvcGlsb3Q=",
    "VGVhbSBLbm93bGVkZ2UgQXNzaXN0YW50",
    "QUkgRGVsaXZlcnkgUmlzayBSZXZpZXdlcg==",
    "T3BlbkFJIFBsYXRmb3JtIFF1aWNrc3RhcnQ=",
    "V3JpdGUgeW91ciBBSSBnbG9zc2FyeQ=="
  ].map((marker) => Buffer.from(marker, "base64").toString("utf8"));

  const scannedFiles = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => /\.(html|js|json|md|css)$/.test(name));

  scannedFiles.push(
    ...fs
      .readdirSync(path.join(root, "scripts"), { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => path.join("scripts", entry.name))
      .filter((name) => /\.(js|json|md)$/.test(name))
  );

  const offenders = [];
  for (const filePath of scannedFiles) {
    const content = read(filePath);
    for (const marker of plaintextMarkers) {
      if (content.includes(marker)) {
        offenders.push(`${filePath}: ${marker}`);
      }
    }
  }

  assert(
    offenders.length === 0,
    `Plaintext roadmap content found in committed static files:\n${offenders.join("\n")}`
  );
}

function assertEncryptedPayloadShape() {
  assert(fileExists("encrypted-payload.js"), "encrypted-payload.js should exist");
  const payloadSource = read("encrypted-payload.js");
  assert(
    payloadSource.includes("window.ENCRYPTED_JOURNEY_PAYLOAD"),
    "encrypted-payload.js should expose window.ENCRYPTED_JOURNEY_PAYLOAD"
  );
  assert(
    /"algorithm"\s*:\s*"AES-GCM"/.test(payloadSource),
    "encrypted payload should record AES-GCM metadata"
  );
  assert(
    /"kdf"\s*:\s*"PBKDF2-SHA-256"/.test(payloadSource),
    "encrypted payload should record PBKDF2 metadata"
  );
}

function assertHtmlLoadsEncryptedPayloadOnly() {
  const html = read("index.html");
  assert(
    html.includes("encrypted-payload.js"),
    "index.html should load encrypted-payload.js"
  );
  for (const plaintextScript of [
    "default-progress.js",
    "curriculum-materials.js",
    "guide-details.js"
  ]) {
    assert(
      !html.includes(plaintextScript),
      `index.html should not load plaintext script ${plaintextScript}`
    );
  }
  assert(
    html.includes("unlockGate"),
    "index.html should include the unlock gate markup"
  );
  assert(html.includes("lockBtn"), "index.html should include a lock button");
}

function assertAppUsesWebCryptoGate() {
  const app = read("app.js");
  assert(app.includes("crypto.subtle"), "app.js should use Web Crypto");
  assert(
    app.includes("UNLOCK_CACHE_KEY"),
    "app.js should cache successful unlocks in localStorage"
  );
  assert(
    app.includes("Lock this browser"),
    "app.js should wire lock-this-browser behavior"
  );
}

assertEncryptedPayloadShape();
assertHtmlLoadsEncryptedPayloadOnly();
assertAppUsesWebCryptoGate();
assertNoPlaintextRoadmapContent();

console.log("Encrypted static gate checks passed.");
