# Semester rollover verification

Checked8December2026 in isolated public and personal planner fixtures; the real browser plan was not advanced or graded.

The core rollover already displayed next-semester planned modules and enabled predictions after explicit Close/Moveon confirmation. Regression probes found that credit-only results did not block closure, Timetable retained an old selection, and PrereqChecker defaulted toY4S2. These are fixed in both versions.

`tests/semester-rollover.cjs` exercises the actual grade controls, finalisation dialogs and rollover confirmation. It checks pending CS/CU and exchange results, cancellation, next-semester prediction inputs, GPA recomputation, exact module/grade/note preservation, Planner/current markers, requirements/minor refresh, prerequisite default, Settings, timetable selection and saved timetable preservation, reload, populated/empty summer, exchange, year-long results and the final configured semester. The same tests run against the personal build with `ROLLOVER_HTML` and `ROLLOVER_PERSONAL=1`.

Rollover is explicit, not based on the calendar or an automatic jump on the last finalisation. This allows results and S/U review before moving. Year-long courses are not prematurely finalised. Saved modules are displayed under the new current-semester context; their recorded semester fields are not shifted or rewritten.

The personal version intentionally retains its original taken-unit convention and calculation adapter. Its header/requirement labels distinguish taken units including the current semester; this change preserves those calculations while checking that the new semester is propagated. GPA still uses final grades and predictions as before. The separate17-check personal suite verifies embedded data, legacy saved states, backups and exports.
