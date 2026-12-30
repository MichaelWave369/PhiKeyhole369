# Construct R2 capability discovery (review only)

`catalog/construct-r2.json` declares one synthetic proposal capability for PhiMadaPrime's existing Construct R1 importer. The exact UTF-8 bytes are the interoperability artifact (SHA-256 `71d8bea91e82b21473b6216dbaff3cf286fdec6547adb32bf31271692c7c6c89`). This is a public, static descriptive catalog, not an identity, approval record, trust root, signed registry, authentication service, or delegated grant. Its single capability is deliberately absent from the broker's executable/demo allowlist. No endpoint, token, grant, ledger, or broker implementation changes.

Consumers must pin the expected bytes independently from an accepted source revision, reject unknown catalogs, and keep execution blocked regardless of a matching pin. A digest verifies content agreement, not ownership, freshness, provenance of an individual input, or permission. The owner may review the candidate in GitHub; that is not live operational authorization. Catalog revisions require separate consumer review; no automatic updates. This is a limited bridge toward PhiTrust, not an implementation of the full Universal registry.

Run `node --test tests/construct-catalog.test.mjs` (also included in npm test).
