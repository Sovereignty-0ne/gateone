# GateOne CI Evidence — Organization Repository

**Reviewed main HEAD:** `5d39c6255e3124fac2dbb006bafd13f549824afd`

## Base-branch test boundary

The existing `Python Tests` workflow installed `.[dev]`, not `.[dev,pqc]`. The GateOne receipt and Genesis runtime tests used `pytest.importorskip("oqs")`; therefore the green Python Tests run could omit ML-DSA-87 signature tests. The separate `Genesis ML-DSA Runtime Integration` workflow performs an explicit OQS keygen/sign/verify probe, but it was path-filtered to pull requests and manual dispatch and had no main push trigger.

No ML-DSA runtime PASS is inferred from the base Python Tests workflow.

## Remediation branch

**Branch:** `codex/fix-node-ci-workflow`

Changes:
- Replace OQS `importorskip` calls with mandatory `import oqs` in authorization receipt, Genesis runtime, and Genesis submodule contract tests.
- Install `.[dev,pqc]` in the full Python test workflow.
- Add an explicit ML-DSA-87 key-generation/signature/verification probe.
- Run the critical GateOne/Genesis PQC tests with JUnit output and fail on any skip, failure, error, or zero test count.
- Add a main/branch push trigger to the dedicated Genesis PQC workflow.
- Add equivalent ML-DSA-87 validation to the ARM64 runner; use Python 3.13.18 and the pinned PQC extra.

## Execution status

The prior PR checks (Conformance #180, Node.js CI #147, Python Tests #167) completed successfully before these PQC changes. The new workflow runs must complete on the updated branch before PQC PASS is recorded.