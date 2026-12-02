# Runner and integration decisions

Status: open; technology selection deferred until actual test inventory and PO approval.

Compare Python unit/API runners and browser automation candidates against existing FastAPI and HTML/JS architecture, dependency compatibility, deterministic fixtures, local/CI cost, reporting, maintenance and isolation. Do not transplant donor React/TypeScript tooling. Record alternatives, evidence, chosen package boundary, versions, rejected options and approval before installation.

Require explicit allowlisted disposable environment, verified application marker and isolated database/storage before mutation; fail closed for production, personal data or unknown configuration. Use assigned temporary ports, synthetic identities and audio, no production tokens. Start with low concurrency, bounded model workloads and teardown of only owned fixtures. Verify disk/resource availability before launch. CI requires separate approved job, bounded timeout, redacted reports and retention. No automatic changes to existing scripts or services. No execution GO implied.

## Runner acceptance constraints
Fail closed before execution unless approved target URL, environment marker and isolated data are verified; no fallback to persistent service. Verify free port, workspace/cache/report paths and capacity. Use deterministic synthetic fixtures, per-test teardown and low concurrency until isolation proven. Temporary role-specific auth state stays outside Git. Prefer native machine-readable and human-readable reports; trace/screenshot retention and video need scoped privacy decisions. Separate opt-in CI job with pinned dependencies and ephemeral environment is a candidate, not an enabled pipeline. Preserve existing checks; inventory unsafe paths, hardcoded URLs and duplicate coverage before adaptation. No runner installation or execution authorized.
