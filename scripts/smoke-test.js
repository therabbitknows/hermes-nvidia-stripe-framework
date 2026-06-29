#!/usr/bin/env node
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { recommend, status } = require("../src/workers/worker-routing");
const { evaluate } = require("../src/governance/policy");
const { createApproval, readQueue } = require("../src/governance/approval-queue");
const { assertStripeKeyForMode, canMarkPaidFromEvent } = require("../src/payments/stripe-mode-guard");
const { modelRoute } = require("../src/models/model-route");
const { manifest } = require("../src/research/source-manifest");

const routeStatus = status();
assert(routeStatus.host_count >= 4, "expected worker hosts in example routing");

const scout = recommend("scout_market_research");
assert.strictEqual(scout.task_type, "pricing_research");
assert.strictEqual(scout.approval_required, false);
assert.strictEqual(scout.worker_can_write_production, false);

const payment = recommend("live_payment");
assert.strictEqual(payment.approval_required, true);

const policy = evaluate({ production_effect: "live_money_movement", money_movement: "live" });
assert.strictEqual(policy.approval_required, true);
assert.strictEqual(policy.allowed_to_execute, false);

const smokeQueuePath = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "framework-smoke-")), "approval-queue.json");
const approval = createApproval(
  {
    id: "smoke-live-payment",
    production_effect: "live_money_movement",
    money_movement: "live"
  },
  smokeQueuePath
);
assert.strictEqual(approval.status, "pending");
assert(readQueue(smokeQueuePath).approvals.length === 1);

assert.deepStrictEqual(
  assertStripeKeyForMode({ FRAMEWORK_STRIPE_MODE: "test", STRIPE_SECRET_KEY: "sk_" + "test" + "_placeholder" }),
  { mode: "test", key_type: "test" }
);
assert.throws(() => assertStripeKeyForMode({ FRAMEWORK_STRIPE_MODE: "test", STRIPE_SECRET_KEY: "sk_" + "live" + "_placeholder" }));
assert.strictEqual(canMarkPaidFromEvent({ verified: true, type: "checkout.session.completed" }), true);
assert.strictEqual(canMarkPaidFromEvent({ verified: false, type: "checkout.session.completed" }), false);

const route = modelRoute({});
assert(route.model.includes("nemotron"));
assert(route.context_window >= 1000000);

const sources = manifest({ ALT_API_KEY: "present" });
assert(sources.find((source) => source.id === "alt").configured);
assert(!sources.find((source) => source.id === "card_ladder").configured);

console.log("FRAMEWORK_SMOKE_TEST_PASSED");
