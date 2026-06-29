#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const { evaluate } = require("./policy");

const ROOT = path.join(__dirname, "..", "..");
const QUEUE_PATH = process.env.FRAMEWORK_APPROVAL_QUEUE || path.join(ROOT, "examples", "artifacts", "approval-queue.demo.json");

function readQueue(filePath = QUEUE_PATH) {
  if (!fs.existsSync(filePath)) return { approvals: [] };
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function writeQueue(queue, filePath = QUEUE_PATH) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(queue, null, 2) + "\n");
}

function createApproval(action, filePath = QUEUE_PATH) {
  const queue = readQueue(filePath);
  const decision = evaluate(action);
  const record = {
    id: action.id || "proposal-" + String(queue.approvals.length + 1).padStart(3, "0"),
    created_at: new Date().toISOString(),
    status: decision.approval_required ? "pending" : "not_required",
    action,
    decision
  };
  queue.approvals.push(record);
  writeQueue(queue, filePath);
  return record;
}

function demo() {
  return createApproval({
    id: "demo-live-payment",
    label: "Create live payment link",
    production_effect: "live_money_movement",
    money_movement: "live",
    approval_required: true
  });
}

function main() {
  const command = process.argv[2] || "list";
  if (command === "demo") return console.log(JSON.stringify(demo(), null, 2));
  if (command === "list") return console.log(JSON.stringify(readQueue(), null, 2));
  throw new Error("Unknown command: " + command);
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

module.exports = { readQueue, writeQueue, createApproval };

