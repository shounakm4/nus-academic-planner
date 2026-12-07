# Validation

Checked on 7 December 2026.

## Automated checks

Run `npm ci && npm test` with Node 20.19+ (or current LTS). These are optional development dependencies; they are not loaded by `index.html`.

24 DOM and calculation checks pass using jsdom:

- Empty first launch, unset degree and generic storage key.
- Embedded presets match the JSON copies and pass config validation.
- Setup rejects incomplete input and accepts completed/planned modules.
- Module editor adds final results and rejects invalid edits without changing existing data.
- Unit-weighted GPA, failed grades, S/U and credit-only exclusions.
- BAIS requirements, including a core module not also counting as UE.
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

## Safari checks

Manually checked in Safari through a local HTTP preview:

- First-launch setup and entering planned modules.
- Adding a module through the UI.
- A B+ prediction produces GPA 4.00.
- BAIS Requirements renders its groups and planned modules.
- Importing `examples/my-plan.example.json` through the native file picker and confirmation produces current GPA **4.50** and predicted GPA **4.33**.
- Captured `planner-demo.png` from that fictional example, with no personal grades or plan.

## Coverage limits

Headless Chrome could not launch within the execution sandbox; escalation was unavailable. The user requested Safari for browser checks. The supported browser interface also disallowed `file://` navigation, so manual Safari checks used a local preview server. The app itself requires no server: static inspection confirms inline CSS/scripts/presets, no external dependencies and networking confined to Timetable; a direct-file DOM boot is covered above. Actual Safari `file://` storage persistence and full Chrome/Firefox browser flows were not exercised here. No claim of a completed headless-browser run is made.

The automated suite observes runtime errors. Safari's developer console was not independently audited.

## Privacy and source preservation

The original source was read only; its SHA-256 was checked unchanged after the work. Source files and scratch extraction were kept outside this repository.

Scanned publishable text for the original name outside LICENSE, exchange destination, personal storage key, personal notes/plan placeholders, and all 12 original module/actual-grade associations. None remained. Generic academic module codes, including internship prerequisite records, remain where they are part of the example degree configuration. Demo grades belong only to fictional DEMO codes.

The MIT copyright line is the requested author attribution. Git commit authorship uses GitHub's no-reply address.
