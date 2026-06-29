const PROTECTED_EFFECTS = new Set([
  "live_money_movement",
  "production_inventory_write",
  "production_deploy",
  "dns_change",
  "model_route_promotion",
  "ocr_hot_path_change",
  "provider_credential_change"
]);

function requiresApproval(action) {
  if (!action) return true;
  if (action.approval_required) return true;
  if (PROTECTED_EFFECTS.has(action.production_effect)) return true;
  if (action.money_movement === "live") return true;
  if (action.mutates_inventory === true) return true;
  if (action.exposes_public_surface === true) return true;
  return false;
}

function evaluate(action) {
  const approvalRequired = requiresApproval(action);
  return {
    allowed_to_execute: !approvalRequired,
    approval_required: approvalRequired,
    production_effect: action && action.production_effect || "unknown",
    reason: approvalRequired ? "protected action requires explicit operator approval" : "read-only or proposal-only action"
  };
}

module.exports = { PROTECTED_EFFECTS, requiresApproval, evaluate };

