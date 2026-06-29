#!/usr/bin/env node
const assert = require("assert");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");

const forbiddenNames = [
  "seed.json",
  "ledger.json",
  "dashboard.html",
  ".oddcor-private",
  ".vercel-preview",
  ".env.local",
  ".env.nemoclaw.local",
  ".env.research.local"
];

const forbiddenContent = [
  "oddcorcollectibles.com",
  "rabbit-xeon",
  "rabbit-orin",
  "rabbit-xavier",
  "rabbit-nano",
  "framerig"
];

const forbiddenPatterns = [
  /sk_live_[A-Za-z0-9]{8,}/,
  /sk_test_[A-Za-z0-9]{8,}/,
  /pk_live_[A-Za-z0-9]{8,}/,
  /pk_test_[A-Za-z0-9]{8,}/,
  /whsec_[A-Za-z0-9]{8,}/,
  /nvapi-[A-Za-z0-9]{8,}/,
  /NOUS_API_KEY=.+/,
  /HERMES_PROVIDER_API_KEY=.+/,
  /FRAMEWORK_LLM_API_KEY=.+/,
  /ALT_PASSWORD=.+/,
  /MARKETMOVERS_PASSWORD=.+/,
  /CARD_LADDER_PASSWORD=.+/
];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    out.push(full);
    if (entry.isDirectory()) out.push(...walk(full));
  }
  return out;
}

const files = walk(ROOT).filter((file) => fs.statSync(file).isFile());

for (const file of files) {
  const rel = path.relative(ROOT, file);
  for (const name of forbiddenNames) {
    assert(!rel.split(path.sep).includes(name), "forbidden file/path in framework repo: " + rel);
  }
  if (rel === path.join("scripts", "validate-framework.js")) continue;
  const body = fs.readFileSync(file, "utf8");
  for (const marker of forbiddenContent) {
    assert(!body.includes(marker), "forbidden marker " + marker + " found in " + rel);
  }
  for (const pattern of forbiddenPatterns) {
    assert(!pattern.test(body), "forbidden secret-like pattern " + pattern + " found in " + rel);
  }
}

const envExample = fs.readFileSync(path.join(ROOT, ".env.example"), "utf8");
assert(envExample.includes("FRAMEWORK_STRIPE_MODE=test"), ".env.example should document test Stripe mode");
assert(envExample.includes("FRAMEWORK_LLM_MODEL="), ".env.example should document model route");

console.log("FRAMEWORK_VALIDATE_PASSED");
