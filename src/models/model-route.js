#!/usr/bin/env node
function modelRoute(env = process.env) {
  return {
    provider: env.FRAMEWORK_LLM_PROVIDER || "nvidia",
    base_url: env.FRAMEWORK_LLM_BASE_URL || "https://integrate.api.nvidia.com/v1",
    model: env.FRAMEWORK_LLM_MODEL || "nvidia/nemotron-3-super-120b-a12b",
    context_window: Number(env.FRAMEWORK_LLM_CONTEXT_WINDOW || 1000000),
    max_tokens: Number(env.FRAMEWORK_LLM_MAX_TOKENS || 8192),
    reasoning: String(env.FRAMEWORK_LLM_REASONING || "true") === "true",
    key_present: Boolean(env.FRAMEWORK_LLM_API_KEY)
  };
}

function main() {
  console.log(JSON.stringify(modelRoute(), null, 2));
}

if (require.main === module) main();

module.exports = { modelRoute };

