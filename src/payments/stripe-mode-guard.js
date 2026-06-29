#!/usr/bin/env node
function stripeMode(env = process.env) {
  return env.FRAMEWORK_STRIPE_MODE || "test";
}

function assertStripeKeyForMode(env = process.env) {
  const mode = stripeMode(env);
  const key = env.STRIPE_SECRET_KEY || "";
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  if (mode === "test" && !key.startsWith("sk_test_")) {
    throw new Error("Refusing test mode with non-test Stripe key");
  }
  if (mode === "live" && !key.startsWith("sk_live_")) {
    throw new Error("Refusing live mode with non-live Stripe key");
  }
  if (!["test", "live"].includes(mode)) {
    throw new Error("Invalid FRAMEWORK_STRIPE_MODE: " + mode);
  }
  return { mode, key_type: mode === "live" ? "live" : "test" };
}

function canMarkPaidFromEvent(event) {
  return event && event.verified === true && event.type === "checkout.session.completed";
}

function main() {
  try {
    console.log(JSON.stringify(assertStripeKeyForMode(), null, 2));
  } catch (err) {
    console.log(JSON.stringify({ ok: false, error: err.message }, null, 2));
  }
}

if (require.main === module) main();

module.exports = { stripeMode, assertStripeKeyForMode, canMarkPaidFromEvent };

