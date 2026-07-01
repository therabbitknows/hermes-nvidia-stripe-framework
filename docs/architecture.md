# Architecture

## Roles

| Layer | Responsibility | Example |
|---|---|---|
| Control plane | Approvals, Stripe, routing, final writes | `src/governance`, `src/payments` |
| Worker plane | Proposal-only specialized execution | `src/workers` |
| Model plane | Route selection and model metadata | `src/models` |
| Research plane | Source manifests and attribution | `src/research` |
| Security plane | NemoClaw/OpenShell policies and sandbox boundary | `docs/guardrails.md` |

## Control Plane / Worker Plane

The control plane owns anything that can mutate money, customers, production config, or public state.

Workers do not receive secrets and do not perform production mutations. Workers generate artifacts such as:

```json
{
  "task_type": "sourcing_scoring",
  "worker": "gpu_reasoning_worker",
  "production_effect": "none",
  "approval_required": false,
  "artifact_type": "proposal"
}
```

## Approval Lifecycle

```text
candidate signal
  -> proposal artifact
  -> policy evaluation
  -> approval request
  -> operator approve / deny
  -> execution on control plane
  -> audit event
```

## Payment Lifecycle

Stripe state changes must be webhook-first:

```text
proposal
  -> test listing
  -> checkout session
  -> webhook verified
  -> paid/sold state update
  -> fulfillment/reporting
```

Never mark a sale complete from a client redirect alone.

## NemoClaw Boundary

NemoClaw/OpenShell is the hardening layer for agent execution:

- host-managed provider credentials
- sandbox receives inference proxy path, not raw provider keys
- policy-scoped network and filesystem
- no Stripe secrets in sandbox
- no production mutation without operator approval

## Worker Specialization

In practice, you will route tasks to specialized worker hosts, each with a single responsibility:

| Worker Type | Role | Example Task | Constraints |
|---|---|---|---|
| Model execution | NVIDIA/Nemotron inference, OCR, research | `sourcing_scoring`, `pricing_research`, `ocr_text_extraction` | No Stripe secrets, no inventory mutations |
| Validation | Schema checks, guardrail enforcement | `proposal_validation`, policy reviews | Read-only access, no state changes |
| Monitoring | Health reporting, ops metrics | `ops_reporter`, alert summaries | Observability only, no decisions |
| Research | Browser, market intelligence, docs | `research_browse`, `sponsor_docs_review` | No transactions, no sensitive data |
| CV/QA | Image preprocessing, perspective correction | `cv_preprocess`, visual validation | Auxiliary; lower event rate |

**Deployment Pattern:**

1. Control plane receives business signal
2. Control plane routes to the appropriate worker class (model execution, validation, monitoring, research, or CV/QA)
3. Worker generates proposal artifact with `production_effect: none`
4. Control plane evaluates + seeks approval
5. Control plane executes on itself (Stripe, inventory, state mutations)
6. Audit artifacts written to both planes

**Transport:**

- LAN-first SSH with unattended keys for batch execution
- Tailscale fallback for remote/offline scenarios
- Worker output streamed as JSON artifacts to control plane

**Isolation:**

Each worker host is independently managed and receives only the minimum context needed for its task. This separation of duties makes the system auditable and maintainable even as task complexity grows.
