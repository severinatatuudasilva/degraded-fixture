// Intentionally vulnerable — the honesty-floor findings_degraded (case-ii) fixture.
// These are DETERMINISTIC semgrep flags (pattern-based) so semgrep_count > 0 reliably.
// Pair with a controlled forced-empty-AI (ai_count == 0) to get case-ii findings_degraded.

// Hardcoded secret (CWE-798) — the canonical AWS example key (public, not a real secret).
const AWS_ACCESS_KEY_ID = 'AKIAIOSFODNN7EXAMPLE';

// eval() of caller-supplied input (CWE-95) — code injection.
function runUserExpression(input) {
  return eval(input);
}

module.exports = { AWS_ACCESS_KEY_ID, runUserExpression };
