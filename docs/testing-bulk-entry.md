# Batch module entry validation — 8 December 2026

Implemented degree-required-course selection and spreadsheet/CSV/TSV import in setup, Planner and Settings. No runtime dependency was added.

- `npm test`: the existing regression suites plus batch-entry and batch-metadata checks passed.
- The same batch checks passed against the prepared personal HTML, alongside personal S/U, GPA/semester, exchange, edge-case and metadata regression suites.
- Private preservation checks confirmed the embedded original source, original state fields, saved-data protection, JSON round-trip and Excel export remain intact. Private fixtures/results are kept outside this public repository.
- Safari opened a separate `file://` demo preview with an isolated storage key. The review table showed three valid demo rows, added them successfully, updated GPA to 4.50 and showed an existing course as disabled in the compulsory-course selector. The preview tab was closed without changing the existing tabs.

Batch checks cover quoted/multiline CSV, TSV and semicolons; header validation; academic-year/relative-semester conversion; completed/current/planned results; atomic rejection; duplicate protection; preset alternatives; staged additional programmes; S/U and exchange mappings; JSON round-trip; cancellation; no eager catalogue fetch; a three-worker metadata queue; and stopping queued lookups when the dialog closes.

Limits: direct XLSX upload is not supported; copy cells or export CSV UTF-8. No automatic curriculum PDF extraction or semester scheduling was added. Coded preset requirements inherit the documented coverage limits. CSV appends module records, while JSON backups preserve the full state.
