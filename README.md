> [!IMPORTANT]
> **This project has moved.** Development now continues at **[Poorvek/nusplannerpromax](https://github.com/Poorvek/nusplannerpromax)**.
> 🔗 **Live app:** https://nusplannerpromax.vercel.app
>
> This repository is no longer maintained. Please use the new repo and site for the latest version.

# NUS Academic Planner

Created by Shounak Mirji.

A free, unofficial academic planner that runs in your browser. Choose your matriculation year, faculty and degree, enter your modules and grades, and plan the rest of your degree. No account, build step, installation, or server is needed. The app starts with an **empty plan and no degree selected**.

Start with [the usage walkthrough](#using-the-planner-step-by-step). For host credits, NUS units and transfer results, see [exchange mapping and credit conversion](#exchange-mapping-and-credit-conversion). For double degrees, second majors, minors or individual curriculum changes, see [unique degree combinations](#unique-degree-combinations-and-individual-requirements).

![Planner with fictional demo data](docs/planner-demo.png)

![CHS compulsory-course checklist with fictional demo grades](docs/compulsory-demo.png)

## Features

| Tab | What you can do |
| --- | --- |
| GPA Dashboard | Track unit-weighted current and predicted GPA, enter final grades, explore S/U choices, view trends and calculate a target GPA. |
| Planner | Add, edit, move and delete modules across programme-appropriate academic years, including summer terms; record notes and host course mappings. |
| Requirements | Track compulsory course/choice groups, plan missing courses, inspect official sources and manual checks, and compare degree unit targets. |
| Minors | Search the minor catalogue, show cards, compare slot and unit coverage, and review suggested courses before adding them. |
| Exchange & Internships | Record host credits and manually approved NUS unit equivalents; view separate semester totals, mapping guidance and internship cards with work periods, credit and notes. |
| Prereq Checker | Check dated prerequisite AND/OR trees and minimum grades offline; inspect published prerequisite/preclusion text and semester offerings. |
| Timetable | Fetch NUSMods lessons and exams, choose classes, see clashes, and import/export NUSMods share links. Requires internet. |
| Settings & Backup | Select a primary/second degree, second majors and minors; set a combined target, import custom rules, set matriculation year/current semester/S/U allowance, and import/export plan JSON. |

## Quick start

1. Select **Code → Download ZIP** on GitHub, then extract the ZIP. Alternatively:

   ```sh
   git clone https://github.com/shounakm4/nus-academic-planner.git
   cd nus-academic-planner
   ```

2. Double-click **index.html**. Chrome, Safari and Firefox all work with the app's standard browser features. Use a recent version. Safari was checked manually; see [validation details](docs/validation.md) for the exact scope tested.
3. Complete the setup screen. Setup, manual entry and JSON imports work offline. Live timetable data and optional NUSMods module autofill need internet. Keep the HTML in a stable location and export backups.

Only `index.html` is needed to run the app: CSS, JavaScript and built-in presets are embedded. There are no remote fonts, libraries, analytics or login services. The JSON files in `config/` are editable copies, not files the app fetches on startup.

## Using the planner step by step

1. **Open the app.** Use the [hosted planner](https://shounakm4.github.io/nus-academic-planner/), or download the ZIP, extract it and double-click `index.html` as described above. Use the same browser and location each time to return to the same saved plan.
2. **Choose your curriculum.** On the setup screen, choose your matriculation academic year from the dropdown (starting at AY2023/24). AY2023/24 has built-in cohort presets. Read each preset’s coverage notes. Choose your faculty and degree/major. CHS students can use the combined **College of Humanities and Sciences (CHS)** bucket. Read the cohort notice; an unverified baseline needs checking against your own requirements. Use **Degree combination** on the setup screen to add a second degree, second majors and minors. You can adjust their rules later through forms.
3. **Choose your current academic year and semester**, then enter courses in the semester cards. Earlier semesters have **Add completed module** with separate code, units, category and final-grade fields. This semester onward has **Add planned module**, without final grades. Titles are optional. Required fields have a red asterisk. Empty semesters are allowed; add courses later if preferred.
4. **Enter future modules and create the plan.** Click **Add planned module** in a semester card and fill the separate code, units and category fields; for example, `DEMO2000`, `4` and `UE` in Year 2 Semester 1. You can leave whole semester cards empty. Click **Create my plan**, then set your **Current semester** and actual S/U allowance in **Settings & Backup**.
5. **Build your semester plan.** Open **Requirements**, read the compulsory choices and manual checks, then select an option and click **Add to plan**. In the module editor, check the semester, units and category before saving. Use **Planner → + add** for electives or other modules. Click an existing module to edit or move it. The app does not add your entire curriculum automatically.
6. **Record results and review GPA.** For a completed module, open its editor, enter its actual grade and tick **Final result (completed)**. Use predicted grades for future modules. Only mark S/U when you have exercised it and are eligible. The GPA tab explains which results contribute; professional programmes can use a different grading system.
7. **Review feasibility and requirements.** Run **Prereq Checker** for the semester when you intend to take a course. Resolve missing prerequisites and read any manual/unknown conditions and source links. In **Requirements**, review both course checklists and unit targets. A planned course is an assumed future pass; a green status does not establish official approval.
8. **Add exchange and timetable details if needed.** Follow [exchange mapping and credit conversion](#exchange-mapping-and-credit-conversion): select exchange semesters, record host courses and enter NUS unit equivalents separately from host credits. Use **Timetable** with internet access to choose classes; it does not register you for courses in EduRec.
9. **Save a portable backup.** Open **Settings & Backup → Export JSON** after setup and after substantial edits. To restore or move your plan, use **Import JSON**, inspect the replacement summary and confirm. Importing a plan replaces the active plan; it does not merge two plans. Browser saving is automatic when available, but it is not a cloud backup.

For bulk entry outside the app, follow [the example-plan JSON instructions](#bulk-entry-with-json). For additional programmes and individual adjustments, follow the guide to [unique combinations](#unique-degree-combinations-and-individual-requirements).

## First-time setup

Select your **matriculation academic year** (AY2023/24 onward), choose a **faculty / school**, then choose a **degree / major**. AY2023/24 students can select a built-in degree directly; a later cohort is never silently used instead. The degree selector is filtered by faculty and admission year. The planner loads that faculty's curriculum version, with programme exceptions where required.

The catalogue covers admission cohorts **AY2023/24 onward**, with researched versions for AY2023/24, AY2024/25, AY2025/26 and AY2026/27. Later years work using the latest researched structure, visibly labelled **Unverified cohort / planning baseline**. This supports planning ahead; it does not claim NUS has published unchanged future requirements. Some older/current programme details are also explicitly marked as baselines where only a current structure was available.

AY2023/24 uses historical degree names and requirements, including the original BBA/BBA(Accountancy), BSc Real Estate and Information Systems routes. Degrees introduced later are excluded. Some compulsory-course lists, professional assessments and individual credit allocations remain manual. Historical SCALE Engineering presets have unresolved exact targets rather than borrowing current totals. See [AY2023/24 sources and coverage](docs/research/ay2023-integration.md).

| Faculty / school | Built-in curriculum coverage |
| --- | --- |
| **College of Humanities and Sciences (CHS)** | Explicit combined bucket for the ordinary FASS/FoS majors and CHS cross-disciplinary programmes; professional Pharmacy stays outside CHS. |
| Arts and Social Sciences (CHS) | BA/BSocSci major choices, including separate CNM, PPE and Geospatial Intelligence allocations. |
| Science (CHS) | BSc majors; separate Data Science and Economics, Environmental Studies and professional Pharmacy frameworks. |
| Computing | BComp programmes and Business Analytics; Computer Engineering uses the joint CDE framework. |
| Design and Engineering | Engineering, Architecture, Industrial Design and Landscape Architecture; separate 2023, 2024 and 2025+ common-curriculum versions. |
| Business | BBA primary-major choices; separate Accountancy and Real Estate allocations and cohort notes. |
| Dentistry | Professional BDS planner; no assumed 160-unit target or standard GPA. |
| Law | LLB minimum-credit framework; AY2023/24–AY2024/25 CWNA and AY2025/26+ GPA handled separately. |
| Medicine | Five-year MBBS planner; no assumed modular-credit total or standard GPA. |
| Nursing | BSc, honours and post-registration Nursing Practice pathways with distinct totals. |
| Music | Twenty named music-major choices with shared and major-specific compulsory lists; ensembles and open baskets remain manual. |
| SCALE | BIT from 2024, BTech Engineering and archived 2023–2024 Computing routes, with cohort coverage and advanced-placement notes. |

The catalogue has 142 selector entries across 11 undergraduate provider groups plus the explicit CHS bucket. This includes CHS aliases, music majors, historical names and joint provision; these are not 142 separate degrees. Choices are filtered by admission cohort. New programmes such as AI/Robotics (2025) and Geospatial Intelligence (2026) are unavailable to earlier cohorts. Historical Chinese and Data Science programme names remain loadable. Graduate-only units and NUS College appear as nonselectable explanations; NUSC students select their home degree and check substitutions separately.

**Requirements now includes actual compulsory course lists and one-of choices**, researched from official NUS curricula. Select a course beside a missing requirement and click **Add to plan** to open its editable module form. You can also use **Load required modules** to review and add a batch. Nothing is saved without your confirmation. A course choice is satisfied by the stated number of distinct eligible codes, with final passing grades needed for completed status. The course checklist is separate from category-based unit totals; an approved overlap does not create extra earned units.

**Coverage matters:** compulsory core is not a complete graduation audit. Open elective baskets, level minima, optional tracks, placements, exemptions, NUSC/UTCP/RVRC/SPS arrangements and double-counting approvals remain visible manual checks. Dentistry's public curriculum supplies compulsory subjects without a definitive module-code mapping, so those subjects appear as manual requirements. Historical AY2023/24–AY2025/26 SCALE engineering compulsory-code lists were not established from cohort-specific public evidence; current lists are labelled baselines. For AY2023/24, MBBS uses the historical phase/subject list; later phase-code cross-references are not treated as verified 2023 registrations. See the [course research and coverage notes](docs/research/course-data.md) for source-specific limitations. **Unit target met** and **course conditions matched** are planning results, not graduation or registration approval.

To use your own exact rules, choose **Custom degree JSON → Blank custom degree**, or use the custom-config file picker with [config/template.json](config/template.json). Import works offline and your custom config is saved in backups. **Export degree JSON** produces the resolved faculty/degree/cohort config, which you can extend and re-import.

The former BAIS example is no longer offered in the new-plan selector. Its old rules remain hidden under `config/legacy/` solely to keep existing local plans and JSON backups loadable; existing users can switch to a researched faculty framework without losing their modules.

Course-level evidence: [CHS](docs/research/chs-compulsory-modules.md), [Computing/Business](docs/research/computing-business-compulsory-modules.md), [CDE/SCALE](docs/research/cde-scale-compulsory-modules.md), [professional/music](docs/research/professional-music-compulsory-modules.md).

Framework research and source details: [faculty/degree catalogue](docs/research/faculty-degree-catalogue.md), [common curricula](docs/research/common-curriculum.md), [professional programmes](docs/research/professional-degrees.md), [SCALE frameworks](docs/research/scale-frameworks.md). Every resolved preset also includes source links under Settings.

Before entering modules, select your **current academic year** and **current semester**. Academic years are labelled relative to your matriculation year, for example Year 2 of a 2024 entrant is AY2025/26. The selected semester is saved as the dashboard's current semester.

- **Completed modules and grades:** expand an earlier semester card and click **Add completed module**. Enter the code, units, requirement category and final grade separately. Use `S` / `U` for an S/U result or `CS` / `CU` for credit-only courses. The title is optional.
- **Current and future modules:** expand the appropriate semester card, starting with the current one, and click **Add planned module**. Enter code, units and category. Final grades are left blank; enter predictions or actual results later in GPA Dashboard.
- A red **asterisk (*)** identifies required fields. The module sections are optional, but every row you add must be filled in or removed. Duplicate codes and invalid entries are rejected before anything is saved.
- Enter a full module code and pause briefly or press Tab. Titles and units use bundled metadata first, then an optional NUSMods lookup for courses outside that catalogue. Manual values are preserved. Categories come from the selected degree and still need your review. See [module autofill](#module-titles-and-units-from-nusmods).
- Changing the current semester reorganises draft rows between completed and planned sections. Earlier rows then need final grades. Changing the degree keeps draft entries; review their categories against the new degree before creating your plan.
- Click **Create my plan** to save. Draft entries are not saved until then. Existing plan JSON can instead be restored with **Import plan JSON** at the bottom.

The structured semester cards remain available for manual entry. For many courses, use the batch tools below, or [the example JSON workflow](#bulk-entry-with-json). Semester IDs such as `Y1S1`, `Y1S2` and `Y1ST` are used inside JSON files; the setup UI displays semester labels.

## Add many modules at once

Both tools appear after the degree/current-semester selectors during setup, and under **Planner → Batch add modules** and **Settings & Backup → Batch add modules** afterwards. They append courses; existing course records are kept. JSON backup import is different: it replaces the whole plan.

### Load required modules from your degree

1. Choose your matriculation year, primary degree and any additional programmes, then your current semester. In Settings, save your combination before using the batch tools.
2. Click **Load required modules**. Fixed compulsory courses are preselected. Select the appropriate alternatives in each “choose” group. Existing courses are marked and reused.
3. Click **Review selected modules**. Review the sourced, editable semester defaults and fill any blanks, or tick a group of rows and use **Assign selected to semester → Apply semester**. Use Select none / individual checkboxes to work on a subset; use **Select all new** before adding the whole batch.
4. Check title, NUS units and requirement category. Bundled metadata works offline; **Fill missing details · NUSMods** optionally fetches missing titles/units online with at most three simultaneous course lookups. Supplied spreadsheet values are kept.
5. Leave current/future courses **Planned**. For completed history, choose **Completed** and enter an actual grade. Forecasts belong in **Predicted**, not Actual. Click **Add selected modules**. During setup, click **Create my plan** afterwards to save the draft.

This loads coded requirements from the selected presets, including selected second programmes where coded lists exist. It supplies sourced, editable semester defaults where coverage exists; unknown timings stay blank. It does not invent elective courses/grades or resolve approved exemptions and sharing. Unresolved alternatives and open baskets remain outstanding in Requirements. Check coverage notes and official sources; a partial/baseline preset is not a complete degree audit.

### Paste a spreadsheet or import CSV / TSV

1. Download [my-modules.example.csv](examples/my-modules.example.csv), or copy a table from Excel/Google Sheets. For an Excel `.xlsx` workbook, copy the cells or export **CSV UTF-8** first; direct workbook upload is not supported.
2. Click **Paste spreadsheet / import CSV**. Paste the table, or choose a UTF-8 `.csv` / `.tsv` file, then click **Review rows**. Parsing happens locally in your browser. Maximum: 500 courses / 1 MB per batch.
3. Edit the review table, assign missing semesters/categories/units, and check all selected rows. Existing codes are initially unticked. Duplicate selected codes, invalid results and missing fields block the entire addition; no partial batch is saved.
4. Click **Add selected modules**. In setup this updates only the draft until **Create my plan**. After setup it saves the appended records immediately. Cancel leaves your plan unchanged.

Headers are case-insensitive; spaces and punctuation are ignored. Columns can be reordered. Unknown columns produce a warning and are ignored.

| Column | Meaning |
| --- | --- |
| `Code` | Required module code; `Module code` / `Course code` also work. |
| `Semester` | `Y1S1`, `Y2S2`, `Y1ST`, etc. Alternatively use `Sem 1`, `Sem 2` or `Summer` with an `AY` column such as `2024/25`. Relative years are counted from matriculation. |
| `Title`, `Units` | Module title and **NUS** units. Missing metadata can be filled from bundled data or optional NUSMods lookup. Review it before adding. An explicit zero is allowed. |
| `Category` | Category ID or exact label from your chosen degree; select missing categories in the review table. |
| `Status` | `Completed` or `Planned`. If omitted, a nonblank actual Grade means Completed; otherwise Planned. |
| `Grade`, `Predicted grade` | Actual result versus forecast. Use `A`, `A-`, etc.; actual also accepts `S`, `U`, `CS`, `CU`. Final results cannot be in a future semester. Earlier setup semesters require completed results; pending past courses can be added after setup. |
| `S/U`, `Exchange` | Optional yes/no or true/false. `S`/`U` actual results imply S/U. Exchange uses credit-only grading. |
| `Host course`, `Host credits`, `Host credit system` | Optional exchange mapping, e.g. 7.5 ECTS. Enter the approved NUS units separately; no conversion rate is assumed. |
| `Notes`, `Grading` | Optional notes; advanced grading mode `G`, `CSU` or `EXCH`. Normally inferred from result/exchange. |

Without a header, columns must be **Code, Semester, Grade, Units, Category, Title**, in that order. CSV supports quoted commas, doubled quotes and multiline cells; pasted spreadsheet cells use tabs. A spreadsheet import adds module records only; it does not import degree rules, specialisation/minor allocations, year-long splits, timetable classes or internship settings. Use a full JSON backup to preserve those fields.

## Entering and changing modules

Use **Planner → + add** in the desired semester, or **GPA Dashboard → + Add module** in the current semester. Enter the code, title, units, semester and requirement category. Click a planner module to edit or move it. Duplicate codes are rejected; the app models one attempt per code. For retakes, keep the official GPA history separately rather than assuming this planner models every retake policy.

### Module titles and units from NUSMods

In setup's completed/current/future course rows and the module editor, enter a complete code (for example, `IS1128`), then pause briefly or press Tab. The planner fills the title and NUS units from bundled metadata when available. Otherwise it requests **that module only** from the [NUSMods API](https://api.nusmods.com/v2/); it does not download a full module catalogue. This supports non-core modules wherever NUSMods has a record.

- The lookup uses the academic year of the course's semester, derived from your matriculation year. If that record is missing or in the future, it checks recent preceding years. The message identifies the source year and any dated fallback; this is not confirmation of future offerings or mapping approval.
- Your own title and unit edits are kept, including manual exchange-credit equivalents. Existing saved courses are not batch-updated. Changing codes discards stale automatic values, and a late response cannot fill a removed row, a different code or another academic year. The lookup does not move keyboard focus.
- NUSMods supplies metadata, not your degree allocation, S/U eligibility or approved credit transfer. Review the **Counts towards** category and units before saving.
- If internet access fails, the code is unknown, or a course is absent from NUSMods, enter its title and units manually. Lookup failure never blocks setup or saving. Bundled metadata remains available offline.
- Only the entered module code and academic year are sent in the lookup URL; your grades and plan are not uploaded. A small, bounded in-memory metadata cache is used while the page is open (up to 100 short records, refreshed after five minutes). No extra localStorage catalogue or full module/timetable response is saved by autofill. Only the normal title/units for courses you save become part of your plan and JSON backup.

### Results, GPA and semester progression

For a completed module, choose its actual grade and tick **Final result (completed)** in its editor. Tick **S/U exercised** only for eligible graded modules. Alternatively, in the GPA tab, turn on **Grades are out**, enter actual grades and finalise each result. Predicted grades remain separate from actual results. Change the current semester in Settings to show that semester on the dashboard.

To finish a semester, turn on **Grades are out**, enter actual results, and **Finalise** each course whose result is due—including CS/CU and exchange courses. Then click **Close [semester] → move to [next semester]** and confirm **Move on**. The app waits for this confirmation; entering the last grade alone does not advance the semester.

The next semester becomes current, its planned courses appear for predictions, and **Grades are out** switches off. Prior grades, module records and timetable choices stay intact. Planner, Requirements, Minors, Settings and prerequisite views refresh; Timetable selects the current eligible NUS semester. Empty summers are skipped; summers with courses and exchange semesters stay in the academic sequence. Timetable shows the next eligible regular NUS semester during summer or exchange. Year-long courses carry forward without needing a final result until their last semester. At the end of the configured study horizon, the app explains that there is no later semester.

For a year-long course, `split` allocates workload across semesters, while its grade belongs only to the last recorded semester. Earlier appearances remain in progress: their predicted/final grades do not enter GPA yet. In its final semester, the full course units are used once in GPA; semester GPA, past results and the trend chart use that same result semester. This follows NUS's distinction between provisional IP and a final grade assigned on completion ([official grading policy](https://www.nus.edu.sg/registrar/academic-information-policies/undergraduate-students/academic-structure-grading)).

To correct an S/U-only final result, click its locked grade. The correction form preserves S or U exactly when saved unchanged. To remove S/U, explicitly select the actual letter grade; the planner cannot infer it from S/U. Invalid corrections show an error and leave both the plan and saved copy unchanged.

If you **Un-finalise (back to predicted)** an S/U-only result, its actual-grade control continues to show **S** or **U**. The dashboard blocks unticking S/U while that is the only actual result and leaves your data unchanged. To remove it, turn on **Grades are out**, explicitly select the actual letter grade, then untick **S/U** and finalise when ready. Alternatively, explicitly clear the actual grade before unticking S/U to return the course to predictions; it cannot be finalised until an actual result is entered again. You can also keep S/U checked and re-finalise the existing S/U result. S/U options appear only in the actual-result control, never in predicted grades. All dashboard grade changes are validated before saving.

- Current GPA uses final letter grades, weighted by units. F contributes zero grade points.
- Predicted GPA includes eligible final results plus entered predictions for courses whose result semester has been reached. Future predictions remain drafts until that semester; empty predictions do not contribute.
- S/U, CS/CU and exchange modules do not contribute to GPA.
- Requirements count final passed results as completed; F, U and CU earn no completed units. Planned progress assumes non-final modules pass.
- **Units taken** uses workload through the current semester: past/current attempts count even when unfinished or failed. A split course contributes only the workload allocated through the current semester. This is not earned graduation credit.
- **Completed units** in the Requirements overview count final passing results once their result semester is reached. Failed/unfinalised courses earn no completed credit, regardless of their contribution to Units taken. Programme allocations and conditions still apply.
- **Units planned** includes all entries in the planner; it is a workload total, not a certification of graduation credit.
- The S/U dashboard separates **expiring** and **flexible** units. The ordinary 32-unit entitlement comprises 20 expiring units and 12 flexible units. For AY2023/24–AY2024/25 entrants, expiring units cover courses completed in Year 1 (including special terms); for AY2025/26 onward, they cover Years 1–2. The flexible 12 units can be used in any year, including the early window; only the unused balance carries forward. They are not an extra allocation at Year 3. For example, 16 units exercised in the first two years leaves **4 expiring + 12 flexible = 16 usable units**; when Year 3 starts, any unused expiring units lapse. If 24 were exercised early, only 8 flexible units remain. See the [official NUS S/U policy](https://www.nus.edu.sg/registrar/academic-information-policies/undergraduate-students/continuation-and-graduation-requirements).
- Final S/U results consume the allowance (both S and U); unfinalised S/U selections are shown separately as predictions that reserve units. Early selections use expiring units first; later selections use the flexible pool. Closing a semester recalculates the balance against the new current semester. Historical records are retained even if they exceed the configured budget; a warning asks you to review them.
- Check S/U eligibility and personal entitlement, especially with APC/prior-study adjustments. Update **Total S/U units** and **Max after early-study window** in Settings: for example, 20 total / 12 carry-forward means 8 expiring + 12 flexible, while 12 / 12 means entirely flexible. Custom degree rules can specify `suDefaults.windowYears`. D or above converts to S, F to U. Law/Dentistry/Medicine and SCALE do not receive an assumed ordinary 32-unit entitlement.

For exchange courses, follow [exchange mapping and credit conversion](#exchange-mapping-and-credit-conversion) below. Add internship details in **Exchange & Internships**; an internship note does not award units. Add its credit-bearing module in Planner if applicable.

Changing degree in Settings retains your modules and grades. You see a confirmation before the change; categories absent from the new preset move to UE, and unavailable minor tags are removed. Review all category assignments and specialisation flags afterward. Reset returns to an empty plan and unset degree.

## Exchange mapping and credit conversion

Host credits and NUS units can differ. The planner lets you enter both manually; it has no partner-university conversion database and never assumes a 1:1 conversion. Use the NUS credit amount approved by your faculty. A saved mapping is a planning record, not approval from NUS.

### Add or update a mapping

1. Open **Exchange & Internships** and expand **Choose exchange semesters**. Tick the semester(s) you will spend abroad. This excludes them from the NUS Timetable; it does not move, remove or convert existing modules.
2. Click **+ Add exchange module**, or **+ Add mapping to this semester** on a semester card. For an existing entry, click **Edit mapping**. Check the **Semester** in the editor, particularly if you have multiple exchange semesters.
3. Enter the **Code** of the NUS module being mapped, its title and **Counts towards** category. Enter the partner's course code/title in **Host course**. Choosing **Exchange (credit only)** grading also checks **Taken on exchange**; the controls stay in sync. Unticking exchange restores the previous non-exchange grading choice. Older imported `EXCH` entries are recognised as exchange even if their old checkbox flag is false; viewing/exporting does not rewrite them. Saving the mapping aligns its flag with the displayed controls.
4. Enter **NUS units credited**: the NUS credit amount for this mapping, which can differ from the usual units suggested for that module code. Manually entered units are retained when the editor looks up a code.
5. Optionally enter **Host credits** and **Host credit system** together, such as `7.5` and `ECTS`. Decimal amounts are supported. Leave both host fields blank if you only know the NUS amount. **NUS units credited** itself cannot be blank; enter an explicit `0` only for a genuine zero-unit entry. These fields describe the host workload; they do not calculate or change the NUS amount.
6. Read the manual conversion preview, record any approval/allocation details in **Notes**, then click **Add** or **Save**. Repeat for your other mappings. Export a JSON backup after making changes.

For example, if your approved mapping is:

| Field | Entry per course | Four such courses |
| --- | --- | --- |
| Host credits | 7.5 | 30 |
| Host credit system | ECTS | ECTS |
| NUS units credited | 5 | 20 |

The exchange card then shows **30 ECTS** as host workload and **20 NUS units** as the transferred/planned amount. This is an illustration of a manually entered conversion, not a universal ECTS rule. Different host credit systems are totalled separately.

### What the figures affect

- **Planner, workload and requirement unit progress** use **NUS units credited** (`units` in JSON), not host credits. Requirement constraints and approved allocations still apply.
- An unfinalised exchange entry counts as **planned**. Once its transfer/result is confirmed, record the applicable credit-only result and tick **Final result (completed)**, or finalise it through GPA Dashboard. In this app, final `CS` earns completed units; `CU` does not. Do not mark a planned mapping completed just because you entered it.
- Exchange (`EXCH`) entries do not contribute to NUS GPA or consume S/U units. They remain in the academic semester sequence and are reviewed when closing that semester.
- Selecting an exchange semester only affects timetable availability. Saved class choices are retained. During exchange, Timetable selects the next eligible regular NUS semester when one exists.
- Existing plans keep their saved values. Adding host credits does **not** retroactively turn a saved 4-unit mapping into 5 units: edit **NUS units credited** explicitly. JSON export/import retains host credits, their system, NUS units and mapping notes.

### Combined mappings and avoiding duplicate credit

Record transferred NUS units **once**. For several host courses jointly mapped to one NUS course, use one combined mapping entry, list the host courses together and enter their combined host credits and approved NUS units. For one host course satisfying several requirements, keep one credit entry and document its approved allocations in Notes; duplicate entries would double-count units. The app does not automatically solve many-to-many allocations or verify approvals, residency limits, subject levels or every curriculum substitution. Check those with your faculty and review any requirement checklist that needs manual adjustment.

The website includes the same instructions under **Exchange & Internships → How exchange mapping and credit conversion work**. They are embedded in `index.html` and remain available offline.

## Unique degree combinations and individual requirements

**Select your combination directly in the UI; no JSON editing is needed.** The setup screen and **Settings & Backup → Degree combination** have selectors for a second degree, multiple second majors and multiple minors. These are planning choices; they do not submit an application or establish programme eligibility.

### Select and save your combination

![Combination selectors with fictional demo data](docs/combination-demo.png)

1. Choose your **primary faculty / school** and **primary degree / major** as usual.
2. For a double degree, choose **Second degree faculty**, choose the degree, then click **Add second degree**. For a second major or minor, choose it from the corresponding dropdown and click **Add second major** or **Add minor**. Repeat for additional programmes. The chosen programmes appear in a list with **Remove** buttons.
3. Read any eligibility notice. Known exclusions are flagged, but the app does not check every possible combination. Follow the linked host-faculty rules and confirm your admission/declaration status. Cohort-specific choices are filtered where researched; the catalogue can include newer offerings that require a separate declaration/access check for continuing students.
4. If you know your approved combined graduation total, enter it under **Approved combined graduation target**. The app does not add separate degree totals together. A double degree with no confirmed total shows an unknown overall target. For second majors/minors without an override, the overall target remains the home-degree target; confirm whether your combination needs extra units.
5. During setup, click **Create my plan** to save everything together. In Settings, click **Save combination** to apply your staged selections. Adding/removing a selection in the editor is not saved until that step.

The catalogue includes 64 second-major and 100 minor options. All 100 minors have official-source course groups or basket rules. All 64 second-major entries have also been reviewed; available curricula, dated references and explicit public-source gaps are documented. A second major uses its own non-Honours requirements; it does not inherit the full primary honours curriculum. A second degree initially uses its single-degree reference list, so approved double-degree waivers still need review. See [combination research and coverage](docs/research/degree-combinations.md) for sources and limitations.

### Track modules and adjust approved requirements

1. Open **Requirements → Additional programmes**. Each chosen programme has its own course/choice checklist, completed/planned units, conditions and source links. Selected minors also appear in **Minors**. A catalogue minimum or unverified course list is labelled accordingly; open baskets and individual approvals remain manual.
2. Use a programme's **Add to plan** button for a compulsory course. If that code already exists, its existing module opens instead of adding a duplicate. Check the semester, grade, units and category before saving.
3. For electives and other approved allocations, open the module editor and tick the relevant boxes under **Also count towards additional programmes**. A module can be assigned to several selected programmes. Compulsory codes also match automatically; unchecking a manual assignment does not remove an automatic code match.
4. For substitutions, waived courses, an unresearched checklist or a different approved unit target, click **Adjust rules** on the programme's card. Enter the target and compulsory choices, with one group per line. For example, `DEMO1000` requires that code, `DEMO2000 / DEMO2001` requires either, and `2: DEMO3000 / DEMO3001 / DEMO3002` requires two distinct choices. These codes are fictional: replace them with your approved courses. Add conditions/source notes, then click **Save rules**. Use **Restore defaults** to remove your personal adjustment.
5. Enter conditions the form cannot model in its notes and verify them separately. An empty coded checklist does not mean a programme has no requirements. For NUSC/UTCP/RVRC/SPS, primary-degree exemptions or changes outside the additional-programme forms, keep an external checklist or use the advanced custom-config route below.
6. Export **plan JSON** after making changes. The backup includes all selections, programme adjustments, combined target, module assignments and your grades. Import restores those together. **Export degree JSON** exports the primary curriculum only; use **Export JSON** to back up the complete combination.

### Search minors and add suggestions

Open **Minors**, type a minor name or faculty in **Search minors**, and click **Show card**. The card is saved immediately as a planning selection; it does not add courses or declare the minor with NUS. **View card** takes you to a minor already displayed.

Each card shows course slots, completed/planned status, semester and unit coverage. Click **Add suggested courses**, review the course choices, units, semesters and prerequisite warnings, then click **Add to plan**. Cancel leaves your plan unchanged. Existing courses are reused, and existing grades stay intact. New courses start as planned UE courses with blank grades; check their category and approved sharing in the module editor. Repeating the action does not duplicate courses already matched.

Many minors have only a partial or unresearched course list. Use the linked official curriculum, enter other approved courses in the review form as `CODE, units, semester` (one per line), or use **Adjust rules** for your approved checklist. Suggested routes are examples, not compulsory alternatives for every student. Check prerequisites, offerings, eligibility, residency and sharing limits yourself. **Remove card** removes the minor selection while retaining your modules.

In **Requirements**, the top summary shows completed units, future planned units and the remaining gap against the overall target. The module checklist directly shows required codes/choices, completion status and the semester in your plan. Category totals and additional-programme checklists appear below. Shared courses count once in the overall total; an unset double-degree target stays unknown.

### Shared courses, GPA and changes of plan

Enter each module **once**. It contributes its units once to the overall plan/GPA, even when it is matched or assigned to several programmes. Programme checklists can therefore show overlapping units; do not add those progress figures together. The app does not enforce every overlap cap, distinct-course rule, residency requirement or competing allocation. Use only approved sharing and check the conditions linked from each programme.

GPA is one aggregate estimate, not a separate GPA for each award. If selected degrees use incompatible/nonstandard grading systems, the ordinary GPA calculator is disabled. Review your actual S/U entitlement for the combination; selecting another programme does not award an extra S/U budget.

Removing a programme retains your modules and grades but removes that programme's assignments and personal rule adjustments. Export first if you may want to restore them. Changing the primary degree or admission year retains compatible selections; the confirmation identifies selections that must be removed because they become duplicates or unavailable for the new cohort. Review the retained combined target and course allocations afterward. Only one plan is active in a browser location; keep separately named plan backups if you want alternative scenarios, and import one at a time.

### Advanced custom primary-degree rules (optional)

For a primary curriculum that cannot be represented by the supplied presets and programme adjustment forms:

1. Export a **plan JSON** backup before changing curriculum.
2. Use **Export degree JSON** to download the primary rules, or copy [config/template.json](config/template.json). Give the copy a new ID/name, preserve `schemaVersion: 1`, and edit it using the [field-by-field config guide](#writing-a-degree-config). Record official cohort sources, compulsory choices and unresolved conditions. Custom configs use their own `prereq` database, which can be sparse in an exported preset.
3. Use **Import custom degree JSON**, review **Use this degree?**, and confirm. This retains modules/grades, moves unsupported categories to UE and clears unavailable legacy minor tags. Review categories, S/U allowance, additional selections and allocations, then export a fresh plan backup.

For a reusable missing programme or combination, open a GitHub issue or submit a PR with public official sources and cohort details. Omit personal grades, plan backups and private correspondence.

## Offline prerequisite checks

Compulsory choices and their prerequisite dependency chains have bundled AY2024/25, AY2025/26 and AY2026/27 course snapshots. [NUS CourseReg directs students to NUSMods for prerequisites and preclusions](https://nus.edu.sg/coursereg/course_information_undergraduate.html); these dated NUSMods records complement direct departmental sources where available. The checker displays the published text and source. It does not fetch new data while checking.

Curriculum selection uses **admission cohort**; prerequisite metadata uses **the academic year when you plan to take the course**. Future or missing-year records use a visibly dated preceding snapshot and remain unconfirmed. Arbitrary electives outside the bundled catalogue remain unknown. AND/OR course conditions retain minimum grades: an S/U result or predicted pass cannot establish an unknown minimum letter grade. Corequisites, preclusions, qualifications, progression and programme restrictions can require manual confirmation even when course conditions match. Check current official advice and EduRec before registration.

## Bulk entry with JSON

1. Copy [examples/my-plan.example.json](examples/my-plan.example.json) to `my-plan.json`.
2. Edit the copied file in a text editor, preserving valid JSON (double quotes, no trailing commas or JavaScript comments).
3. Open **Settings & Backup → Import JSON**. The setup screen also has an **Import plan JSON** option.
4. Review the module count and confirm replacement. Invalid files show an error and leave your current plan intact.
5. Export JSON after importing and whenever you make substantial changes.

`my-plan.json` is ignored by Git. Do not publish your personal backups or grades. Degree config JSON and plan JSON have different schemas: use **Import custom degree JSON** for rules, and **Import JSON** for a complete plan. Imports are limited to 2 MB for degree configs and 5 MB for plans.

### Full plan schema

The example contains every state field, and every module field, including fields you can leave empty:

| Field | Meaning |
| --- | --- |
| `v` | Plan schema version: `1`. |
| `setupComplete` | `true` for a ready-to-use imported plan; `false` to show setup. |
| `matricYear` | Whole calendar year, 2000–2100; built-in faculty frameworks start at 2023. Determines both the curriculum version and semester academic years. Older years need custom or saved legacy rules. |
| `degree` | Catalogue programme ID (e.g. `cde-mechanical-engineering`, `soc-cs`), `template`, or the ID of `customDegree`. Faculty and curriculum version are derived from this ID and `matricYear`. Legacy IDs remain loadable. |
| `combination` | Optional object described below. Older backups without it remain importable. Stores additional programmes, targets, assignments and personal rule adjustments. |
| `customDegree` | `null` for a built-in preset, or a complete degree config object. Its `id` must equal `degree`. |
| `currentSem` | Current semester ID, for example `Y2S1`. |
| `gradesOut` | Whether final-grade controls are enabled in GPA Dashboard. |
| `suTotal`, `suCarryCap` | Your total S/U allowance and maximum after the early-study window, in units. |
| `targetGpa`, `remainingGradedUnits` | Inputs for the target calculator, not graduation requirements. |
| `exchangeSems` | Array of semester IDs to exclude from NUS timetable building; default `[]`. |
| `internships` | Array of `{sem,name,code,period,credit,notes}` objects; text fields describe your placement and credit approval. Default `[]`. |
| `mods` | Array of module objects described below. Default `[]`. |
| `tt` | Timetable choices by semester, described below. Default `{}`. |

`combination` contains:

| Field | Meaning |
| --- | --- |
| `secondDegree` | Catalogue degree ID or `null`. The primary degree remains in `degree`. |
| `secondMajors`, `minors` | Arrays of IDs from `config/additional-programmes.json`, or `[]`. |
| `totalUnits` | Approved overall graduation target or `null`. Does not sum programme targets. |
| `assignments` | Object mapping component keys to module-ID arrays. Keys are `degree-<degreeId>`, `major-<secondMajorId>` or `minor-<minorId>`. IDs stay stable when a module's code changes. Exact compulsory codes also match automatically. |
| `adjustments` | Object keyed the same way, with `{units,required,notes}`. `units` is a target or `null`; `required` contains exact code/choice groups saved by **Adjust rules**. Omitted entries use the researched defaults. |

Use the UI to create these fields; there is no need to write component keys by hand. The example has an empty combination.

A module has:

| Field | Meaning |
| --- | --- |
| `id` | Unique letters/numbers/hyphens/underscores identifier; use a new value for every module. |
| `code`, `title` | Uppercase module code and readable title. Codes must be unique. |
| `units` | Zero or positive NUS unit amount, including decimal values. For exchange this is the manually entered NUS credit equivalent, not host credits. Zero-unit milestones do not affect GPA or unit totals. |
| `sem`, `cat` | Semester ID and one category ID from your degree config. |
| `grading` | `G` for letter grading, `CSU` for CS/CU, `EXCH` for exchange credit. |
| `suable`, `su` | Whether S/U is eligible and whether exercised. Both are booleans. `su` requires eligible `G` grading. |
| `grade`, `pred` | Actual and predicted grades. Empty string means unset. `pred` accepts letter grades. `G` accepts letter grades or S/U; credit-only grading accepts CS/CU. |
| `final` | `true` if the actual result is final. A final result needs a grade. |
| `spec` | Include this module in matching preset specialisations; it must also be in their code lists. |
| `minor`, `minorSlot` | Minor ID or empty string; `minorSlot` is retained metadata. Minor progress matches configured eligible codes/prefixes automatically. |
| `exch`, `hostCourse` | Exchange boolean and host course mapping text. `exch` requires `EXCH` grading. |
| `hostCredits`, `hostCreditSystem` | Optional pair: a nonnegative numeric host credit amount (decimals allowed) and its nonempty system label, e.g. `7.5` and `"ECTS"`. `units` remains the NUS credit amount. Omit both for older plans. |
| `note` | Your optional note. |
| `split` | Usually `null`; for a module spanning semesters use e.g. `{"Y1S1":2,"Y1S2":2}`. Values must sum to `units` and include `sem`. The result is due in the last recorded semester; earlier semesters carry the unfinished course forward. Splits allocate planner workload. |

`tt` uses `{ "Y2S1": { "mods": { "CS1010": { "cls": { "Lecture": "01" }, "color": "#3b82f6", "hidden": false } } } }`. Lesson types map to class-number strings. Choices are backed up; live lesson data is fetched separately and may change. Leave this empty and use the UI unless you know the NUSMods lesson types and class numbers.

## Writing a degree config

Copy [config/template.json](config/template.json), rename its ID and name, then edit it. Standard JSON cannot contain comments, so the template has a `_comments` object documenting each field. The app ignores that documentation object. Use **Export degree JSON** after choosing a faculty and degree for a populated, importable starting point. [config/faculties/](config/faculties/) stores the shared framework versions; [config/catalogue.json](config/catalogue.json) maps programmes to them.

| Field | Explanation |
| --- | --- |
| `schemaVersion` | Must be `1`. |
| `id` | Unique degree/cohort ID using letters, numbers, hyphens or underscores. Prefer lowercase. |
| `name` | Display name, including degree and admission cohort. |
| `totalUnits` | Positive minimum graduation target, or `null` for professional programmes without a modular-credit total. |
| `durationYears` | Planning horizon, 1–8. Existing later-semester entries are preserved when changing to a shorter programme. |
| `gradingSystem` | `nus-gpa`, `professional`, or `law-legacy`. Nonstandard systems disable the ordinary GPA dashboard. |
| `categories` | Object mapping category IDs to labels. Include `UE`. Each module is assigned one category. |
| `requirements` | Array of rule objects; see below. An empty list means no tracked requirements. |
| `specialisations` | Object mapping IDs to `{name,codes,minCount,minNus}`. Counts matching modules with `spec: true`; `minNus` excludes exchange. Multiple specialisations can be represented. |
| `minors` | Object mapping IDs to `{name,host,slots,notes}`. Each slot has `{name,opts}` and optional `prefixes`. `opts` lists exact codes; `prefixes` match code beginnings. Each module fills at most one slot per minor; untagged modules may match automatically. Tag a module with a minor ID to limit matching to that minor. Residency and double counting are manual checks. |
| `requiredCourses` | Optional array of `{id,name,codes,choose,units,category,source?,notes?}` for compulsory checklists. Exact codes; `choose` distinct alternatives required. `units:null` means unverified units. Does not automatically award credit. |
| `manualChecks` | Optional array of `{name,detail,source?}` for conditions/baskets that require human review. |
| `prereq` | Map of module codes to prerequisite records, described below. |
| `sources` | Array of `[label, httpsURL]` pairs pointing to official sources for your cohort. |
| `notes` | Array of degree-level guidance strings displayed in Requirements. |
| `suDefaults` | `{total,carryCap,windowYears?}` used at setup. `total` includes the flexible pool; `carryCap` is its maximum. Optional `windowYears` must be an integer from 1 to 8; it overrides the cohort-based early window (one year before AY2025/26, two years from then). Invalid values are rejected before import. Confirm personal entitlement; switching degree retains current allowance settings. |
| `_comments` | Optional documentation object. Does not affect calculations. |

Each requirement has `id`, `name`, `group`, `units`, `categories` and `codes`. With `codes` present, a module must match a listed code and, if categories are supplied, a listed category. With no codes, it matches the categories. Both lists empty matches nothing. Use distinct rules/category assignments to avoid accidental double counting. The engine does not solve competing allocations between overlapping rules.

Optional `constraints` is a list of subset checks. Each check can have `categories`, `minLevel`, `minCount`, `maxCount` and `minNus`. For example, `{"minLevel":4,"minCount":3}` requires three Level-4000-or-higher modules among those matching the requirement. Level is inferred from the first digit in a module code. All constraints must pass before the row reports Complete/Planned.

Optional `overflowFrom` lists earlier requirement IDs whose units above their targets count here. A referenced rule must not itself receive overflow. Avoid overlapping source rules. Legacy/custom rules may use overflow; the faculty frameworks do not automatically allocate excess units across buckets. Constraint failures still need manual checking even if units overflow.

A custom prerequisite record is `{t,u,s,pre,warn?,source?}`. This simple custom format differs from the dated built-in catalogue tree:

- `t`: title; `u`: units, used to suggest module details in the editor.
- `s`: offered semesters, e.g. `[1,2]`; `3` means special term. `[]` means offerings are unknown.
- `pre`: alternatives (**OR**). Within each alternative, groups are **AND**. Within each group, codes are **OR**. For example, `[[["CS1010","CS1101S"],["MA1521"]]]` means `(CS1010 or CS1101S) and MA1521`.
- `pre: []`: no listed course prerequisites. Unknown module codes remain **Unknown**, rather than being declared eligible.
- `source`: optional HTTPS source URL.
- `warn`: optional text shown with the check. Encode qualifications the simple course checker cannot evaluate here.

The checker considers earlier planned courses as assumed passes, ignores final F/U/CU results, and requires a prerequisite to be in an earlier semester. It does not verify enrolment rights, preclusions, minimum GPA, A-Level qualifications, concurrent prerequisites, or official exchange mapping approval.

For maintainers: `config/catalogue.json` supplies faculty/degree choices and family mappings, and each `config/faculties/*.json` supplies dated versions plus their `verifiedCohorts`. `referenceYear` identifies the evidence baseline when it differs from the first supported intake. `fromYear` controls version selection; `verifiedCohorts` controls the published/baseline label. Add a new dated version when official cohort rules change, rather than silently editing earlier versions. Programme exceptions have separate families.

After changing these sources, run `npm run sync-config` to update the clearly marked inline `CONFIG` block. This is a maintainer command, not a build step for users. The app does not fetch JSON from disk or the network at startup. Importing a resolved custom config remains the fastest way to use personal adjustments.

## Timetable and NUSMods

The Timetable tab needs internet and uses the public [NUSMods API](https://api.nusmods.com/v2/). It requests module data at `https://api.nusmods.com/v2/<AY>/modules/<CODE>.json`. Setup and module editors can also use the optional [module metadata lookup](#module-titles-and-units-from-nusmods). Other planning functions work offline; external source links open only when you click them.

Choose a semester, add module codes or use **This semester's planner courses**, then click a lesson to choose another class. Lesson and exam clashes are highlighted. Hidden courses remain saved. Timetable choices do not add modules to your degree plan.

For future academic years without published data, the app searches recent academic years for the latest available data (current calendar year back through five previous start years). A notice identifies the actual data year. **Fallback lessons and exam dates are previews from that year**, not promises about future offerings. Network failures show a clear error; previously cached module data may be displayed as an offline copy. Reload the page to retry discovery after reconnecting.

- **Export/share**: click **NUSMods link**, then copy the URL or open NUSMods. The link includes module codes and class choices, so share it only if you intend to share those details.
- **Import**: in NUSMods, use **Share/Sync**, copy the full `https://nusmods.com/timetable/sem-1/share?...` (or `sem-2`) link, then choose **Import NUSMods link** here. Select the right target semester first. The app warns on semester mismatch and uses available classes where a shared class is unavailable.
- A share link does not contain your degree plan, grades or backups. It does not encode the academic year; choose the correct semester/year in the receiving app.

## Backup and restore

There is no cloud sync. Data lives only in your browser under localStorage key `nus-acad-planner-v1`, with a separate `nus-acad-tt-cache:` namespace for timetable cache. **Export JSON regularly. Clearing browser data erases your plan.** Each browser has separate storage. Private browsing, browser policies, and `file://` storage differences can prevent reliable persistence; moving/renaming the HTML may also separate it from saved data. If saving is unavailable, the app warns that the plan is only in the current window: export before closing it.

To move computers/browsers, export JSON, transfer the file privately, then import it on the other device. A backup contains custom degree rules, module notes, grades, exchange semesters, internships and timetable class selections. Import validates the entire candidate before confirmation and replacement. Keep your old export until you have checked the restored plan.

## Contributing

To submit a new degree preset:

1. Fork the repo, copy `config/template.json`, and name your preset by degree and cohort.
2. Fill every applicable field, cite official faculty/cohort sources in `sources`, and describe unsupported rules in `notes`. Future or unverified cohorts must remain labelled as baselines.
3. For course-level support, add a cited programme/cohort version under `config/course-research/`. Preserve one-of choices, manual conditions and honest cohort coverage. Update dated prerequisite metadata separately as described in [course data maintenance](docs/research/course-data.md). For shared faculty support, update `config/catalogue.json` and the dated version in `config/faculties/`, then run `npm run sync-config`. Keep degree/cohort exceptions separate and cite official sources. A standalone custom config can also be submitted with import instructions.
4. Run `npm ci && npm test` (development only; Node 20.19+ or a current LTS). Test the preset manually in your browser using fictional data and check any borderline rules.
5. Open a PR explaining the cohort, official sources, rule interpretation and checks performed. Include no personal plan, grades, API keys, or browser data. Conventional commit titles such as `feat: add degree cohort preset` are welcome.

No Node installation or `npm` command is needed to **use** the planner. Development tests use jsdom for DOM and calculation checks, plus manual Safari checks; they are not a substitute for full real-browser coverage.

## GitHub Pages

The [hosted planner](https://shounakm4.github.io/nus-academic-planner/) is already enabled. Deployment uses **Settings → Pages → Deploy from a branch → main → / (root)**. The same `index.html` works as a static site. Hosted and downloaded copies have separate browser storage: export/import JSON to move between them. GitHub Pages is optional; downloading the HTML continues to work offline.

## Disclaimer and license

Unofficial and **not affiliated with NUS**. Always verify requirements against official NUS / faculty pages and EduRec. The prerequisite database and degree/minor presets may be outdated or incomplete. This tool cannot confirm graduation eligibility, course access or mapping approval.

[MIT license](LICENSE).

### Editable semesters and core/GE overlaps

1. Choose your matriculation cohort, faculty, degree and current semester, then click **Load required modules** (also available in Planner and Settings).
2. Fixed compulsory courses are ticked; select alternatives yourself. Click **Review selected modules**.
3. Courses are ordered by their suggested semester. Each row shows its requirement role, editable category and semester, plus the timing source. **Official sample** means a sample for the listed cohort; **Official year guidance** gives a year window, with an editable semester suggestion. **Different-cohort official sample** is a clearly labelled reference, not a verified schedule for your cohort.
4. Fill blank semesters, review units and change any defaults to suit your plan. Use the batch semester selector for several rows. If a suggestion is before your current semester, enter your actual semester/result or choose a remaining semester; the app never invents completed grades. Add selected modules, then **Create my plan** during setup.

Timing coverage is deliberately explicit: BAIS/BZA use the official 2026 A-level sample, with a labelled reference for 2025; BES has separate 2023 and 2024–2026 samples; Electrical Engineering has the 2024 non-poly sample; Computing 2023/2024 has first-year guidance; FASS/CHS common courses have a first-year pre-allocation example. Other course/cohort timings remain blank. Future cohorts do not automatically inherit a verified schedule. Samples are not guaranteed course offerings or personalised allocations. Poly exemptions, residential programmes, placements and year-long projects need individual review. See [research notes and sources](docs/study-guidance.md).

**Example: BAIS CS1010A** is prescribed by the programme and fulfils **GE Digital Literacy**. Loading it creates one course, allocated to `GE-DL`; it also satisfies the compulsory-course checklist. BT1101 similarly maps to `GE-DA`. The overall total increases by 4 units, not 8. A prescribed programme course is not necessarily allocated to the programme-core unit subtotal. The category remains editable.

Requirements now has a **Required courses that also cover GE** table showing planned/completed/failed status and unit allocation. This is an additional fulfilment check, not another unit total. Existing records are never recategorised or rescheduled automatically: an allocation warning suggests an edit if appropriate. Approved overlaps are scoped to the built-in degree and prescribed courses; an unlisted course is not assumed to satisfy a GE pillar.

For a unique combination, choose the additional degrees/majors/minors in Settings, review each programme's rules, and keep one record per course. Shared courses appear on relevant checklists but count once overall. A second programme does not automatically borrow the primary degree's semester schedule. Custom JSON remains available for approved exceptions; automatic built-in overlap mappings are disabled for custom curricula. Verify sharing limits, waivers and actual pre-allocation with your faculty and EduRec.

### Light and dark mode

In **Settings & Backup → Appearance → Colour mode**, choose **Light**, **Dark**, or **Use device setting**. The choice applies immediately across all tabs and is remembered in this browser. Appearance is stored separately from your academic plan, so changing it does not change modules, grades or backups. If browser storage is unavailable, the theme still works for the current visit.

### Minor course baskets

Search for a minor in **Minors**, then click **Show card**. Cards display bundled required modules, choice baskets and conditions. **Management (cohort 2023 onward)** includes the published foundation and upper-level baskets: choose two distinct foundation subjects, two Level-2000 courses and one Level-3000 course. Expand the area list to see options; at most two upper-level courses may be from one area. Equivalent subjects count once. **Add suggested courses** opens an editable five-course preview before saving, checks equivalent subjects and area limits, and reuses existing courses. Check prerequisites, admission, residency and overlap approval separately.

All 100 catalogue minors now include official-source course groups or basket definitions. Open subject/level baskets and conditional routes are shown as written conditions rather than invented fixed courses. Student adjustments override the bundled defaults. Management sources: [NUS Business School, cohort 2023 onward](https://bba.nus.edu.sg/second-major-minors-for-non-bba-students/), checked 9 December 2026.

### Using the researched minor catalogue

1. In **Minors**, search by name or faculty and click **Show card**. Read **Required modules & choice baskets**, cohort/reference status, conditions and official sources.
2. A group marked “choose 2” needs two distinct eligible subjects. Some routes depend on your home major or require a pair of courses; these stay separate in the description. Open subject/level baskets require your own eligible course choice.
3. Click **Add suggested courses** to review coded slots. Expand **Choose elective basket courses**, tick published options, then click **Add selected basket courses to list**. Review the editable `CODE, units, semester` lines. For an open basket, enter your eligible course there yourself. Existing courses are reused.
4. Review units and semesters, then click **Add to plan**. Unknown units stay blank unless bundled course metadata supplies them. The app does not fully automate conditional routes, level totals, residency or all sharing limits. A filled unit bar is not proof of completion.
5. Use **Adjust rules** for approved exceptions and assign courses through their module editors. Saved adjustments remain authoritative; **Restore defaults** deliberately opts into researched rules. Research updates never rewrite saved modules, grades, semesters or notes.

See the [complete minor coverage and sources](docs/research/minors/README.md). Historical changes, renamed curricula and discontinued programmes are retained. Sources without an admission-cohort statement are labelled reference coverage; future cohorts are not automatically verified. Some minors are degree-restricted (Biomedical Informatics, for example, is MBBS-only). Showing a card does not declare the minor or establish admission.

### Second-major requirements and baskets

1. In **Settings & Backup → Degree combination**, select your second major and click **Save combination**. During first setup, use the same second-major selector before creating the plan.
2. Open **Requirements → Additional programmes**. Each selected second major shows compulsory groups, elective baskets, conditions, cohort/reference status and direct official sources. These are the second-major rules, not a full primary Honours-degree curriculum.
3. Click **Review required / basket courses**. Review the coded compulsory choices, units and editable semesters. Expand **Choose elective basket courses**, select listed options, then click **Add selected basket courses to list**. For an open subject/level basket, enter eligible courses in the editable list yourself.
4. Confirm with **Add to plan**. Courses are assigned to that second major; existing records and grades are reused. A course shared by multiple programmes still counts once in overall units and GPA. Programme bars and course checklists do not automatically validate every route, level threshold, residency or sharing limit.
5. Use **Adjust rules** for approved exceptions. Saved adjustments remain authoritative; research updates do not overwrite your course list, units, grades, semesters, notes or assignments. **Restore defaults** deliberately opts into the researched rule set.

Read the [second-major source and coverage table](docs/research/second-majors/README.md). All64 catalogue entries were investigated, but a source review is not a guarantee of a complete verified curriculum for every cohort. Biomedical Informatics is listed by the Registrar without a public40-unit curriculum found in this review; its minor is not substituted. SoC AI and YST AAS/MCP have published course-list or unit-total discrepancies, displayed for host confirmation. Instrumental/voice/composition entries use a clearly dated YST reference and need individual curriculum approval. New cohorts are not automatically marked verified. Discontinued or superseded curriculum warnings preserve readable existing selections.
