#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");
const DEFAULT_ROUTING_PATH = path.join(ROOT, "config", "worker-routing.example.json");

function loadRouting(filePath = process.env.FRAMEWORK_ROUTING_FILE || DEFAULT_ROUTING_PATH) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function recommend(taskTypeOrId, routing = loadRouting()) {
  const taskType = routing.task_map[taskTypeOrId] || taskTypeOrId;
  const route = routing.routes[taskType];
  if (!route) throw new Error("No route configured for task: " + taskTypeOrId);

  const preferred = routing.hosts[route.preferred_worker];
  const fallback = route.fallback_worker ? routing.hosts[route.fallback_worker] : null;

  return {
    input: taskTypeOrId,
    task_type: taskType,
    control_plane: routing.control_plane,
    preferred_worker: route.preferred_worker,
    preferred_role: preferred && preferred.role,
    preferred_ready: !preferred || preferred.status === "ready",
    fallback_worker: route.fallback_worker,
    fallback_role: fallback && fallback.role,
    production_effect: route.production_effect,
    approval_required: Boolean(route.approval_required),
    worker_can_write_production: Boolean(preferred && preferred.production_writes)
  };
}

function status(routing = loadRouting()) {
  return {
    version: routing.version,
    control_plane: routing.control_plane,
    host_count: Object.keys(routing.hosts).length,
    route_count: Object.keys(routing.routes).length,
    task_map_count: Object.keys(routing.task_map).length,
    hosts: Object.entries(routing.hosts).map(([name, host]) => ({
      name,
      role: host.role,
      status: host.status,
      production_writes: Boolean(host.production_writes),
      allowed_task_types: host.allowed_task_types
    }))
  };
}

function print(value) {
  console.log(JSON.stringify(value, null, 2));
}

function main() {
  const command = process.argv[2] || "status";
  if (command === "status") return print(status());
  if (command === "recommend") return print(recommend(process.argv[3] || "pricing_research"));
  if (command === "routes") return print(loadRouting().routes);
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

module.exports = { loadRouting, recommend, status };

