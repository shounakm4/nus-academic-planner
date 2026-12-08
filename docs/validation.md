# Validation

Initial publication checked on 7 December 2026; documentation and regression coverage updated on 8 December 2026.

## Recent updates (8 December 2026)

The current test command includes the setup, AY2023/24, planning-view, experience-card, semester-rollover, S/U allowance and exchange-credit suites in addition to the original core/catalogue checks. The full suite passed after the manual exchange-credit feature was added. For the subsequent documentation-only guide update, the existing experience-view and exchange-credit suites were rerun; no additional calculation behavior changed.

Exchange-credit checks cover separate decimal host credits and NUS units, four 7.5 ECTS / 5 NUS-unit mappings totalling 30 ECTS / 20 NUS units, planner semester totals, credit-only GPA/S/U exclusions, immutable rendering/cancellation, preservation of manual unit values during catalogue lookup, older entries, input errors, mixed credit systems and actual exported-blob/import-confirmation round trips. The same exchange checks pass against the separately maintained personal build; no personal data is included in this repository.

Safari has since been used to open a local HTML directly via `file://` and inspect the expiring/flexible S/U cards and separate host/NUS credit fields. The latest expandable exchange guide was checked through DOM rendering; it was not independently rechecked in Safari. These checks do not certify storage persistence across every browser or a complete real-browser import/export flow.

## Final-audit fixes (8 December 2026)

The six findings from the final edge-case audit are addressed in both builds. `tests/edge-cases.cjs` adds targeted checks for unchanged S/U-only corrections, explicit letter-grade selection before removing S/U, validation without state/storage mutation, unfinalising, the personal workload definition of Units taken, separate earned-credit coverage, completion-semester GPA/history/trends, year-long prerequisites and S/U timing, exchange-control synchronisation, immutable legacy EXCH imports, blank versus explicit zero units, valid/invalid custom S/U windows and legacy JSON round trips. The personal run additionally checks Excel's corrected GPA and result-semester attribution.

The full public suite was rerun, along with personal preservation and semester/S/U/exchange/edge-case suites. Existing assertions were updated where the requested Units taken definition or completion-semester timing changed the expected result. The original personal module records, grades, notes, embedded reference and unknown data fields remain protected.

Safari's direct-file check used fictional modules and a separate test storage key. A final U result remained selected as U in the correction dialog and remained U after an unchanged Save. No personal browser plan was edited by that check. The final-semester treatment follows the Registrar's IP/completion guidance linked from the README; no claim is made that these tests cover every faculty-specific exception.

## S/U un-finalise follow-up (8 December 2026)

`tests/su-flow.cjs` exercises the complete flow for both S and U in public and personal builds: un-finalise, preserve the visible actual result, reject unticking S/U-only data with byte-identical saved storage, explicitly choose B/F and remove S/U, re-finalise and recalculate GPA/credit, export/import the resulting JSON, and reload through the normal loader. It separately tests explicitly clearing an actual result before unticking, later grade predictions, blocked blank finalisation, retaining/re-finalising S/U, invalid grade candidates and preservation of unrelated/unknown fields. Predictions do not offer S/U grades. These checks use isolated fictional plans, not live personal browser storage.

The actual-result selector now displays retained S/U grades, and every dashboard grade mutation validates a cloned candidate before replacing the plan or saving. A failed attempt restores the checkbox and shows instructions; no original grade is inferred. Existing plan data is not migrated or rewritten by opening the updated HTML. Safari also exercised the fictional S flow end to end: un-finalise, see S retained, reject unsafe unticking, explicitly select B, untick S/U, finalise and observe GPA 3.50. That browser check used a separate demo storage key and left existing tabs unchanged.

## On-demand module metadata (8 December 2026)

`tests/module-autofill.cjs` covers non-core metadata in setup and the module editor, normal saved fields without API payloads, no additional localStorage cache, preserved manual titles/units and exchange equivalents, stale code/AY replies, removed rows/closed modals, focus retention, debouncing, lowercase codes, bounded historical/future fallback, request deduplication, unknown/malformed/error responses, timeouts and the 100-record memory limit. Both public and personal builds use the same source helper. Failure still permits manual setup and saving; metadata does not supply degree categories or approve mappings.

A direct NUSMods request for AY2025/26 IS1128 returned `IT, Management and Organisation`, 4 units, with wildcard CORS support. This verifies the particular record used in the reported example, not universal availability for every code/year. Safari then opened a separate direct-file setup preview for a 2024 entrant in Year 2 Semester 1: entering IS1128 filled the title and 4 units and displayed NUSMods AY2025/26 as the source. The preview used a separate key and did not save or edit any personal browser plan. The app stores only selected short metadata records in memory; the returned timetable/description payload is discarded by autofill.

## Automated checks

Run `npm ci && npm test` with Node 20.19+ (or current LTS). These are optional development dependencies; they are not loaded by `index.html`.

24 core DOM/calculation checks, 16 faculty/cohort checks, 14 course/prerequisite checks and 19 combination checks pass using jsdom:

- Empty first launch, unset degree and generic storage key.
- Embedded presets match the JSON copies and pass config validation.
- Setup rejects incomplete input and accepts completed/planned modules.
- Module editor adds final results and rejects invalid edits without changing existing data.
- Unit-weighted GPA, failed grades, S/U and credit-only exclusions.
- Computing faculty requirements, including a core module not also counting as UE.
- Rendering of every offline tab.
- JSON serialization and actual exported-blob → import-confirmation round trip.
- Invalid/malformed backups preserve the active plan.
- A custom degree with a different graduation target.
- Configurable exchange exclusions, including every regular semester marked as exchange.
- Offline timetable errors, mocked future-AY fallback, NUSMods class share-link export/import and rejection of unrelated hosts.
- Full example plan validation.
- Direct `file://` document boot with unavailable localStorage.
- No uncaught runtime errors in the automated flows.

Network behavior tests use deterministic mock responses. A separate live request to the NUSMods 2026–2027 CS1010 endpoint returned HTTP 200. Mocked tests do not certify future offerings or API availability.

## Faculty/cohort extension

The faculty suite validates and renders **526 degree/cohort combinations** across2024,2025,2026 and a future baseline. It checks:

- All11 undergraduate provider groups plus the combined CHS bucket and source JSON/embedded-config consistency.
- Faculty filtering, degree introductions/renames and baseline warnings.
- CDE2024 common60 versus2025+ common40, CHS XDP exceptions, Business Accountancy/Real Estate, Pharmacy and joint CEG.
- MBBS five-year horizon and professional/non-GPA treatment; Law2024 CWNA versus2025+GPA.
- Distinct Nursing120/160/80 and SCALE120/160/161/162 targets.
- Confirmation before degree/year changes, retaining module grades and handling incompatible categories.
- Compatibility with old BAIS backups and imported custom configs.
- Zero-unit milestones and the researched S/U conversion/window policies.

## Course-level extension

The added course suite checks:

- Every selector/cohort resolves a course list or explicit research gap; CHS aliases match their home-major lists.
- Programme-prescribed CHS pillars replace generic choices.
- Alternative choices, passing/failed results, and one-course planning buttons.
- Pharmacy cohort changes, Law zero-unit milestones and Dentistry subject-only gaps.
- Nested AND/OR prerequisite trees, semester ordering and minimum-grade thresholds.
- Qualification alternatives omitted from a course tree remain manual, rather than falsely rejecting an eligible A-level route.
- Unconfirmed/S/U grades remain manual where a letter-grade threshold cannot be established.
- Snapshot selection follows planned academic year; future and unknown data stay cautious.
- Direct departmental source links, custom-degree export/import round trips and unsafe URL rejection.
- No runtime errors or live data fetches in these offline flows.

## Degree-combination extension

A separate catalogue sweep validated and rendered 652 available additional-programme/cohort selections across 2024, 2025, 2026 and 2030, and checked that embedded catalogue/UI sources match their editable copies.

The combination suite checks setup and saved Settings selections, duplicate/CHS aliases, admission-year filters, known eligibility notices, form-based rule adjustments, passing-course choices, stable module assignments, and retention of modules/grades when programmes change. It verifies that shared modules count once in overall units/GPA, that separate programme totals are not added into an invented graduation target, and that Planner/header use the approved combined target. Incompatible degree grading systems disable the ordinary aggregate GPA; longer programme horizons remain available.

Old backups without combination data still load. The actual exported plan blob is re-imported through the confirmation flow and restores selections, adjusted rules, assignments and targets. Invalid combination data is rejected before replacement. All offline tabs render without console errors.

## Safari checks

Manually checked in Safari through a local HTTP preview:

- New setup: matriculation2024 → CDE → Mechanical Engineering. Degree menu excludes the2025 Robotics intake.
- Entering two fictional completed modules and one planned module yields GPA4.50 and12 planned units.
- Requirements loads the2024 CDE60 common /60 major /40UE framework.
- Settings → matriculation2028 presents a confirmation with an explicit unverified2026 baseline notice.
- After confirmation, all three modules/grades remain and the framework changes to40 common /80 major /40UE.
- Updated `planner-demo.png` captures the2024 CDE requirements with fictional DEMO codes.

The course extension was also opened in Safari: CHS bucket → Statistics → confirmation → Requirements displayed16 course/choice groups with sources and eligibility notes. Fictional DEMO modules/grades remained intact. `compulsory-demo.png` records that view.

The combination extension was checked in Safari using the existing fictional DEMO plan: added BBA Accountancy as a second-degree reference, Economics as a second major and Computer Science as a minor, then saved. GPA4.50,8completedunits and12plannedunits were retained; the unknown combined graduation total stayed explicit. The selected minor appeared in Minors. A fictional alternative-course rule was saved through Adjust rules, then Restore defaults returned the researched checklist. Reload preserved selections. `combination-demo.png` captures the final selectors with fictional grades; this demo selection does not assert programme admission or approval.

Earlier Safari checks also exercised module addition, predicted grading and example-file import. See the first published commit for that snapshot; the current tests retain export/import coverage.

## Coverage limits

At initial publication, headless Chrome could not launch within the execution sandbox and manual Safari checks used a local preview server. Later checks opened the HTML directly in Safari via `file://`, as described above. The app requires no server: CSS, scripts and presets are inline, with networking limited to Timetable and optional module autofill unless an external source/help link is clicked. Actual Safari storage persistence across restarts and full Chrome/Firefox browser flows remain unverified. No claim of a completed headless-browser run is made.

The automated suite observes runtime errors. Safari's developer console was not independently audited.

## Privacy and source preservation

The original source was read only; its SHA-256 was checked unchanged after the work. Source files and scratch extraction were kept outside this repository.

Scanned publishable text for the original name outside LICENSE, exchange destination, personal storage key, personal notes/plan placeholders, and all 12 original module/actual-grade associations. None remained. Generic academic module codes, including internship prerequisite records, remain where they are part of the saved legacy degree configuration. Demo grades belong only to fictional DEMO codes.

The MIT copyright line is the requested author attribution. Git commit authorship uses GitHub's no-reply address.
