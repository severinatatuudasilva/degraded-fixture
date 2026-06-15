# degraded-fixture

A tiny, purpose-built repository for the Raiko ASPM honesty-floor **findings_degraded**
(case-ii) fixture.

It contains a couple of **deterministic, semgrep-flaggable** vulnerabilities (a hardcoded
secret and an `eval()` of input) in a **single small file** — so:
- semgrep **reliably finds > 0** (deterministic, pattern-based), and
- the scan is **reliably terminal** (one tiny file → no large-monorepo stall, unlike formbricks).

The `findings_degraded` state needs **semgrep_count > 0 AND ai_count == 0** (case-ii). On a
repo this small + obvious, the AI would normally *also* find these (→ a normal findings scan,
not degraded). So this fixture is meant to be paired with a **controlled forced-empty-AI**
(the AI submits 0) to deterministically exercise semgrep>0/ai==0 → case-ii → findings_degraded,
without relying on the non-deterministic "AI gives up on a huge repo" (which stalls).

## Contents
- `src/vuln.js` — hardcoded secret (CWE-798) + `eval()` of input (CWE-95)

No dependencies, no build step.
