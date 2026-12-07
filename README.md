# NUS Academic Planner

A free, unofficial academic planner that runs in your browser. Choose your matriculation year, faculty and degree, enter your modules and grades, and plan the rest of your degree. No account, build step, installation, or server is needed. The app starts with an **empty plan and no degree selected**.

Start with [the usage walkthrough](#using-the-planner-step-by-step). For double degrees, second majors, minors or individual curriculum changes, see [unique degree combinations](#unique-degree-combinations-and-individual-requirements).

![Planner with fictional demo data](docs/planner-demo.png)

![CHS compulsory-course checklist with fictional demo grades](docs/compulsory-demo.png)

## Features

| Tab | What you can do |
| --- | --- |
| GPA Dashboard | Track unit-weighted current and predicted GPA, enter final grades, explore S/U choices, view trends and calculate a target GPA. |
| Planner | Add, edit, move and delete modules across programme-appropriate academic years, including summer terms; record notes and host course mappings. |
| Requirements | Track compulsory course/choice groups, plan missing courses, inspect official sources and manual checks, and compare degree unit targets. |
| Minors | Match modules against the preset's minor slots. Check residency, eligibility and double counting separately. |
| Exchange & Internships | Choose exchange semesters, record exchange mappings and manage internship entries. |
| Prereq Checker | Check dated prerequisite AND/OR trees and minimum grades offline; inspect published prerequisite/preclusion text and semester offerings. |
| Timetable | Fetch NUSMods lessons and exams, choose classes, see clashes, and import/export NUSMods share links. Requires internet. |
| Settings & Backup | Change degree, import custom rules, set matriculation year/current semester/S/U allowance, and import/export plan JSON. |

## Quick start

1. Select **Code → Download ZIP** on GitHub, then extract the ZIP. Alternatively:

   ```sh
   git clone https://github.com/shounakm4/nus-academic-planner.git
   cd nus-academic-planner
   ```

2. Double-click **index.html**. Chrome, Safari and Firefox all work with the app's standard browser features. Use a recent version. Safari was checked manually; see [validation details](docs/validation.md) for the exact scope tested.
3. Complete the setup screen. Everything except live timetable data works offline, including setup and JSON imports. Keep the HTML in a stable location and export backups.

Only `index.html` is needed to run the app: CSS, JavaScript and built-in presets are embedded. There are no remote fonts, libraries, analytics or login services. The JSON files in `config/` are editable copies, not files the app fetches on startup.

## Using the planner step by step

1. **Open the app.** Use the [hosted planner](https://shounakm4.github.io/nus-academic-planner/), or download the ZIP, extract it and double-click `index.html` as described above. Use the same browser and location each time to return to the same saved plan.
2. **Choose your curriculum.** On the setup screen, enter your admission year: for AY2024/25, enter `2024`. Choose your faculty and degree/major. CHS students can use the combined **College of Humanities and Sciences (CHS)** bucket. Read the cohort notice; an unverified baseline needs checking against your own requirements. If your combination is not listed, follow the custom-degree instructions below.
3. **Enter completed modules.** You can paste them into the setup box, one per line, or leave it empty and add them later. A fictional completed entry is `DEMO1000, 4, Y1S1, B+, UE`: code, units, semester, actual grade, category. Replace these values with your own; category IDs must exist in the chosen preset. A passed S/U result uses `S`, and a credit-only pass uses `CS`.
4. **Enter future modules and create the plan.** A fictional planned entry is `DEMO2000, 4, Y2S1, UE`: code, units, semester, category. There is no grade field in this box. You can also leave it empty. Click **Create my plan**, then set your **Current semester** and actual S/U allowance in **Settings & Backup**.
5. **Build your semester plan.** Open **Requirements**, read the compulsory choices and manual checks, then select an option and click **Add to plan**. In the module editor, check the semester, units and category before saving. Use **Planner → + add** for electives or other modules. Click an existing module to edit or move it. The app does not add your entire curriculum automatically.
6. **Record results and review GPA.** For a completed module, open its editor, enter its actual grade and tick **Final result (completed)**. Use predicted grades for future modules. Only mark S/U when you have exercised it and are eligible. The GPA tab explains which results contribute; professional programmes can use a different grading system.
7. **Review feasibility and requirements.** Run **Prereq Checker** for the semester when you intend to take a course. Resolve missing prerequisites and read any manual/unknown conditions and source links. In **Requirements**, review both course checklists and unit targets. A planned course is an assumed future pass; a green status does not establish official approval.
8. **Add exchange and timetable details if needed.** Select exchange semesters in **Exchange & Internships** and record host mappings in module editors. Use **Timetable** with internet access to choose classes; it does not register you for courses in EduRec.
9. **Save a portable backup.** Open **Settings & Backup → Export JSON** after setup and after substantial edits. To restore or move your plan, use **Import JSON**, inspect the replacement summary and confirm. Importing a plan replaces the active plan; it does not merge two plans. Browser saving is automatic when available, but it is not a cloud backup.

For bulk entry outside the app, follow [the example-plan JSON instructions](#bulk-entry-with-json). For a different curriculum, follow the guide to [unique combinations](#unique-degree-combinations-and-individual-requirements).

## First-time setup

Enter your **matriculation year**, choose a **faculty / school**, then choose a **degree / major**. The degree selector is filtered by faculty and admission year. The planner loads that faculty's curriculum version, with programme exceptions where required.

The catalogue covers admission cohorts **AY2024/25 onward**, with researched versions for AY2024/25, AY2025/26 and AY2026/27. Later years work using the latest researched structure, visibly labelled **Unverified cohort / planning baseline**. This supports planning ahead; it does not claim NUS has published unchanged future requirements. Some older/current programme details are also explicitly marked as baselines where only a current structure was available.

| Faculty / school | Built-in curriculum coverage |
| --- | --- |
| **College of Humanities and Sciences (CHS)** | Explicit combined bucket for the ordinary FASS/FoS majors and CHS cross-disciplinary programmes; professional Pharmacy stays outside CHS. |
| Arts and Social Sciences (CHS) | BA/BSocSci major choices, including separate CNM, PPE and Geospatial Intelligence allocations. |
| Science (CHS) | BSc majors; separate Data Science and Economics, Environmental Studies and professional Pharmacy frameworks. |
| Computing | BComp programmes and Business Analytics; Computer Engineering uses the joint CDE framework. |
| Design and Engineering | Engineering, Architecture, Industrial Design and Landscape Architecture; separate 2024 and 2025+ common-curriculum versions. |
| Business | BBA primary-major choices; separate Accountancy and Real Estate allocations and cohort notes. |
| Dentistry | Professional BDS planner; no assumed 160-unit target or standard GPA. |
| Law | LLB minimum-credit framework; AY2024/25 CWNA and AY2025/26+ GPA handled separately. |
| Medicine | Five-year MBBS planner; no assumed modular-credit total or standard GPA. |
| Nursing | BSc, honours and post-registration Nursing Practice pathways with distinct totals. |
| Music | Twenty named music-major choices with shared and major-specific compulsory lists; ensembles and open baskets remain manual. |
| SCALE | BIT, BTech Engineering and archived 2024 Computing routes, with programme-specific totals and advanced-placement notes. |

The catalogue has 142 selector entries across 11 undergraduate provider groups plus the explicit CHS bucket. This includes CHS aliases, music majors, historical names and joint provision; these are not 142 separate degrees. Choices are filtered by admission cohort. New programmes such as AI/Robotics (2025) and Geospatial Intelligence (2026) are unavailable to earlier cohorts. Historical Chinese and Data Science programme names remain loadable. Graduate-only units and NUS College appear as nonselectable explanations; NUSC students select their home degree and check substitutions separately.

**Requirements now includes actual compulsory course lists and one-of choices**, researched from official NUS curricula. Select a course beside a missing requirement and click **Add to plan** to open its editable module form. Nothing is inserted automatically. A course choice is satisfied by the stated number of distinct eligible codes, with final passing grades needed for completed status. The course checklist is separate from category-based unit totals; an approved overlap does not create extra earned units.

**Coverage matters:** compulsory core is not a complete graduation audit. Open elective baskets, level minima, optional tracks, placements, exemptions, NUSC/UTCP/RVRC/SPS arrangements and double-counting approvals remain visible manual checks. Dentistry's public curriculum supplies compulsory subjects without a definitive module-code mapping, so those subjects appear as manual requirements. Historical AY2024/25–AY2025/26 SCALE engineering compulsory-code lists were not established from cohort-specific public evidence; current lists are labelled baselines. MBBS phase codes are cross-referenced to the later official table. See the [course research and coverage notes](docs/research/course-data.md) for source-specific limitations. **Unit target met** and **course conditions matched** are planning results, not graduation or registration approval.

To use your own exact rules, choose **Custom degree JSON → Blank custom degree**, or use the custom-config file picker with [config/template.json](config/template.json). Import works offline and your custom config is saved in backups. **Export degree JSON** produces the resolved faculty/degree/cohort config, which you can extend and re-import.

The former BAIS example is no longer offered in the new-plan selector. Its old rules remain hidden under `config/legacy/` solely to keep existing local plans and JSON backups loadable; existing users can switch to a researched faculty framework without losing their modules.

Course-level evidence: [CHS](docs/research/chs-compulsory-modules.md), [Computing/Business](docs/research/computing-business-compulsory-modules.md), [CDE/SCALE](docs/research/cde-scale-compulsory-modules.md), [professional/music](docs/research/professional-music-compulsory-modules.md).

Framework research and source details: [faculty/degree catalogue](docs/research/faculty-degree-catalogue.md), [common curricula](docs/research/common-curriculum.md), [professional programmes](docs/research/professional-degrees.md), [SCALE frameworks](docs/research/scale-frameworks.md). Every resolved preset also includes source links under Settings.

You may leave the module fields empty. To enter modules during setup, use one line per module:

```text
Completed: CODE, units, semester, grade, category
Planned:   CODE, units, semester, category
```

Enter only the values, without the `Completed:` / `Planned:` labels. For example:

```text
DEMO1000, 4, Y1S1, B+, UE
```

The `DEMO` codes in the examples and screenshot are fictional. Replace them with your own codes. Semester IDs are `Y1S1`, `Y1S2`, `Y1ST` (summer), continuing through your programme horizon (for example `Y5ST` for MBBS). Category IDs come from the chosen degree config; `UE` is always available. Completed grades can be letter grades, `S`, `U`, `CS`, or `CU`.

## Entering and changing modules

Use **Planner → + add** in the desired semester, or **GPA Dashboard → + Add module** in the current semester. Enter the code, title, units, semester and requirement category. Click a planner module to edit or move it. Duplicate codes are rejected; the app models one attempt per code. For retakes, keep the official GPA history separately rather than assuming this planner models every retake policy.

For a completed module, choose its actual grade and tick **Final result (completed)** in its editor. Tick **S/U exercised** only for eligible graded modules. Alternatively, in the GPA tab, turn on **Grades are out**, enter actual grades and finalise each result. Predicted grades remain separate from actual results. Change the current semester in Settings to show that semester on the dashboard.

- Current GPA uses final letter grades, weighted by units. F contributes zero grade points.
- Predicted GPA includes final results plus entered predictions. Empty predictions do not contribute.
- S/U, CS/CU and exchange modules do not contribute to GPA.
- Requirements count final passed results as completed; F, U and CU earn no completed units. Planned progress assumes non-final modules pass.
- Units planned includes all entries in the planner; it is a workload total, not a certification of graduation credit.
- Check S/U eligibility and personal entitlement, especially with APC/prior-study adjustments. The ordinary early-study window is Year 1 for 2024 entrants and Years 1–2 for 2025 onward; later use is capped by the configured allowance. D or above converts to S, F to U. Law/Dentistry/Medicine and SCALE do not receive an assumed ordinary 32-unit entitlement. Update your actual allowance in Settings.

Mark exchange modules in their editor, select credit-only grading, and enter the host course mapping. In **Exchange & Internships**, tick exchange semesters to exclude them from the NUS timetable. No semester is excluded by default. Add and edit internships in that tab.

Changing degree in Settings retains your modules and grades. You see a confirmation before the change; categories absent from the new preset move to UE, and unavailable minor tags are removed. Review all category assignments and specialisation flags afterward. Reset returns to an empty plan and unset degree.

## Unique degree combinations and individual requirements

**The app selects one curriculum config at a time. Selecting two presets in succession does not combine them.** A built-in single-degree preset may be a useful starting point, but it does not automatically represent a double degree, second major, additional minor, NUS College/residential pathway, transfer, exemption or specialisation.

| Your situation | What to do |
| --- | --- |
| One degree with a minor or second major | Start with your home-degree preset. Enter every module once. Use the **Minors** tab only if the chosen config contains the relevant minor; otherwise add its rules to a custom config or keep an external checklist. A second major is not added by choosing another degree in Settings. |
| Double, concurrent or joint degree; different requirements for each award | Create one combined custom config with separately named requirement groups, using your approved programme rules. The app does not automatically combine graduation totals or calculate separate GPAs for each award. If you need separate views, keep separately named plan backups and import one at a time. |
| NUSC, UTCP, RVRC, SPS, specialisation, transfer credits or exemptions | Start with the home-degree config and customise only the requirements that actually change. Record approved substitutions, credit treatment and unresolved conditions. Selecting a preset never awards exemption credit automatically. |
| No matching preset, or a future/unverified cohort | Start from the closest applicable config or the blank template. Add only rules supported by your cohort documents or written faculty advice; keep unresolved requirements as manual checks. |

### Make a custom config from your home degree

1. **Back up first:** in **Settings & Backup**, click **Export JSON** and keep that plan file unchanged so you can return to it.
2. **Export the starting rules:** select the appropriate home degree and admission year, then click **Export degree JSON**. This downloads `degree.json`, containing curriculum rules rather than your module/grade history. If no suitable preset exists, copy [config/template.json](config/template.json) instead.
3. **Edit a copy in a text editor:** give it a new `id`, such as `my-combined-degree-2024`, and a descriptive `name`. Keep `schemaVersion: 1`. Use valid JSON: double quotes, no trailing commas and no JavaScript comments. The [field-by-field config guide](#writing-a-degree-config) explains the schema.
4. **Describe the approved combination:** update `totalUnits`, `durationYears` and `gradingSystem` where applicable. Add categories and separately named `requirements` for the primary degree, additional major/degree and electives. Add compulsory choices under `requiredCourses`, minor slots under `minors`, and specialisation rules under `specialisations`. Add source links and put conditional or unsupported rules under `manualChecks` and `notes`. Populate `prereq` if you need prerequisite checks in your custom config: importing a custom degree uses its own prerequisite database, which can be sparse in an exported preset.
5. **Import the rules:** open **Settings & Backup → Import custom degree JSON**, select your edited file, review **Use this degree?**, then click **Use degree**. At first launch, use **Or import a custom degree JSON** on the setup screen instead. Do not use **Import JSON** for a degree config; that control expects a complete plan backup.
6. **Review retained modules:** switching curriculum keeps your modules and grades. Categories absent from the new config move to UE, and unavailable minor tags are cleared. Open affected modules and assign the intended categories/minors. Review your S/U allowance separately; a curriculum switch retains your previous allowance.
7. **Check the result:** inspect **Requirements**, **Minors**, **Prereq Checker** and GPA. Compare the result with your approved curriculum and investigate differences. Export a fresh **plan JSON** backup; it includes the custom config and your entered data. Keep the edited degree file too, so you can maintain its rules.

### Handle shared courses and double counting carefully

Enter a course **once**, even when it is approved to satisfy more than one requirement. Each module has one primary category and contributes its units once to the plan/GPA. Code-based requirement rows or minor slots can reference that same entry, but the app does not enforce all institutional overlap limits, residency rules or competing allocations. Do not add programme totals together or duplicate modules to make progress bars pass. Use the approved combined graduation total and allocation, and record conditions the app cannot enforce under `manualChecks`.

If you do not want to edit JSON, you can still use the home-degree preset for module planning, GPA where applicable, and timetable building. Keep a separate checklist for the additional requirements and treat the built-in Requirements tab as covering only the selected curriculum. For a reusable combination, you can open a GitHub issue or submit a PR with public official sources and cohort details; omit personal grades, plan backups and private correspondence.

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
| `matricYear` | Whole calendar year, 2000–2100; built-in faculty frameworks start at 2024. Determines both the curriculum version and semester academic years. Older years need custom or saved legacy rules. |
| `degree` | Catalogue programme ID (e.g. `cde-mechanical-engineering`, `soc-cs`), `template`, or the ID of `customDegree`. Faculty and curriculum version are derived from this ID and `matricYear`. Legacy IDs remain loadable. |
| `customDegree` | `null` for a built-in preset, or a complete degree config object. Its `id` must equal `degree`. |
| `currentSem` | Current semester ID, for example `Y2S1`. |
| `gradesOut` | Whether final-grade controls are enabled in GPA Dashboard. |
| `suTotal`, `suCarryCap` | Your total S/U allowance and maximum after the early-study window, in units. |
| `targetGpa`, `remainingGradedUnits` | Inputs for the target calculator, not graduation requirements. |
| `exchangeSems` | Array of semester IDs to exclude from NUS timetable building; default `[]`. |
| `internships` | Array of `{sem,name,code,period,credit,notes}` objects; text fields describe your placement and credit approval. Default `[]`. |
| `mods` | Array of module objects described below. Default `[]`. |
| `tt` | Timetable choices by semester, described below. Default `{}`. |

A module has:

| Field | Meaning |
| --- | --- |
| `id` | Unique letters/numbers/hyphens/underscores identifier; use a new value for every module. |
| `code`, `title` | Uppercase module code and readable title. Codes must be unique. |
| `units` | Zero or positive number. Zero-unit compulsory milestones do not affect GPA or unit totals. |
| `sem`, `cat` | Semester ID and one category ID from your degree config. |
| `grading` | `G` for letter grading, `CSU` for CS/CU, `EXCH` for exchange credit. |
| `suable`, `su` | Whether S/U is eligible and whether exercised. Both are booleans. `su` requires eligible `G` grading. |
| `grade`, `pred` | Actual and predicted grades. Empty string means unset. `pred` accepts letter grades. `G` accepts letter grades or S/U; credit-only grading accepts CS/CU. |
| `final` | `true` if the actual result is final. A final result needs a grade. |
| `spec` | Include this module in matching preset specialisations; it must also be in their code lists. |
| `minor`, `minorSlot` | Minor ID or empty string; `minorSlot` is retained metadata. Minor progress matches configured eligible codes/prefixes automatically. |
| `exch`, `hostCourse` | Exchange boolean and host course mapping text. `exch` requires `EXCH` grading. |
| `note` | Your optional note. |
| `split` | Usually `null`; for a module spanning semesters use e.g. `{"Y1S1":2,"Y1S2":2}`. Values must sum to `units` and include `sem`. The grade belongs to `sem`; split only changes planner workload. |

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
| `suDefaults` | `{total,carryCap}` used at setup. Confirm the values for the cohort. Switching degree later preserves your current S/U settings. |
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

The Timetable tab needs internet and uses the public [NUSMods API](https://api.nusmods.com/v2/). It requests module data at `https://api.nusmods.com/v2/<AY>/modules/<CODE>.json`. Other tabs make no network requests. External source links open only when you click them.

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
