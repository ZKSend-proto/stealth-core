# Changelog

## [0.3.0] — 2026-06-01
- feat(sign): raw-scalar Schnorr-style ed25519
- feat(stealth): ECDH derivation + recovery
- test: 22 vitest cases — round-trip, isolation, sign/verify

## [0.2.0] — 2026-05-23
- feat(keys): meta-key generation
- feat(bytes): LE helpers

## [0.1.0] — 2026-05-17
- chore: bootstrap

<!-- fix(stealth): defensive copy of meta_pub bytes in sender der -->
<!-- refactor(stealth): inline modL helper for hot path -->
<!-- test(sign): tampered message fails verification -->
<!-- test(sign): wrong pub fails verification -->
<!-- chore: bump @noble/curves to ^1.6.0 -->
<!-- docs(readme): clarify SDK vs core distinction -->
<!-- perf(stealth): avoid double-decoding the meta_pub point -->
<!-- test(stealth): 50 iterations of round-trip property check -->
<!-- fix(keys): reject seeds with wrong length earlier -->
<!-- ci: cache npm — opt-out for now, lockfile missing -->
<!-- chore: add dependabot config for npm + actions -->
<!-- docs(api): document VERSION_TAG semantics -->
<!-- test(keys): metaFromSeed is deterministic across calls -->
<!-- refactor(bytes): unify LE/BE helpers under one module -->
<!-- docs: link to research notes for protocol rationale -->
<!-- fix(sign): random nonce prefix is exactly 32 bytes -->
<!-- test: ephemeral pubs are non-identical across calls -->
<!-- perf(sign): skip second sha512 if first hash unused -->
<!-- chore: release v0.2.0 -->
<!-- chore: release v0.3.0 -->
<!-- docs: top-level README — link to stealth-sdk -->
<!-- test: 64-iteration property test for sender↔recipient roundt -->
<!-- fix(stealth): reject non-canonical point encodings -->
<!-- ci: bump actions/checkout to v4 -->
<!-- docs(security): add CVE disclosure timeline -->