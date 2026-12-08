# Study guidance research — 9 December 2026

The offline data lives in `config/study-guidance.json`. It supplies suggestions only when a new course is loaded; it never migrates saved module data. Every semester/category is editable. Unknown timings remain unset. The loader deduplicates courses across selected programmes.

## Official evidence and scope

- [Computing BAIS/BZA briefing, 2026](https://www.comp.nus.edu.sg/wp-content/uploads/2026/07/Academic-Day-Briefing-2026-BAISBZA-DISA.pdf): slides 29 and 39 visually checked. A-level samples, not mandatory sequences. Mathematics alternatives can swap. Used as explicitly labelled reference timing for 2025 where the same course is prescribed, not as proof of the 2025 schedule. No automatic internship/FYP selection.
- [Computing 2024 FAQ](https://www.comp.nus.edu.sg/wp-content/uploads/2024/07/SOC-UG-FAQs-2024.pdf), section 6.2, and [2023 FAQ](https://www.comp.nus.edu.sg/wp-content/uploads/2023/10/SOC_UG_FAQs_230710.pdf): first-year guidance, not an exact semester allocation. Suggested first semester is labelled accordingly.
- [BES study-plan index](https://envstudies.nus.edu.sg/programme/study-plan/) links separate 2021–2023 and 2024-onwards samples. GE2103 is Y1S2 in the former and Y2S1 in the latter. Individual field-course alternatives do not inherit ENV3102's summer timing. PDF text was checked; the source host blocked local PDF rendering.
- [EE 2024 non-poly sample](https://cde.nus.edu.sg/ece/wp-content/uploads/sites/3/2025/06/Recom-Schedule_AY2425-Non-Poly-Intake_revised_4June2025.pdf): scoped only to 2024 EE. Year-long capstones and alternative attachment schedules remain manual. Source text checked; local rendering was blocked. This does not establish schedules for other engineering degrees.
- [FASS/CHS pre-allocation](https://fass.nus.edu.sg/current-students/academic-matters/chs-common-curriculum/): four integrated courses in Year 1, split by ID parity. The loader's split is an editable example for FASS majors only. NUSC/UTCP/RVRC/XDP exceptions require review; no student ID is collected.

## Course roles versus units

[BAIS AY2025/26 curriculum](https://www.comp.nus.edu.sg/cug/per-cohort/bais/bais-25-26/) places CS1010A under Digital Literacy and BT1101 under Data Literacy, separate from the 80-unit programme subtotal. Both are still required courses. [CS AY2024/25](https://www.comp.nus.edu.sg/cug/per-cohort/cs/cs-24-25/) likewise prescribes CS1101S, ES2660 and a Data Literacy choice in the common curriculum.

The [Registrar's approved GE courses](https://www.nus.edu.sg/registrar/academic-information-policies/undergraduate-students/general-education/list-of-courses-approved-under-the-ge-pillars) supports overlapping GE/programme fulfilment, subject to faculty/cohort conditions. The implementation deliberately maps a limited, explicit set of prescribed courses, not every potentially eligible substitution. In particular, permission for a programming variant to fulfil GE does not automatically make it a replacement for a programme's compulsory course.

Category allocation and checklist fulfilment are distinct. New rows get a valid category; the required-course checklist matches course codes. Existing records retain their category and can show an allocation warning. The overlap checklist never contributes another set of units to totals. Failed final results do not fulfil it; unfinished courses show Planned. Custom configurations opt out of these built-in mappings.

## Adding coverage

Add an entry with `programmes` (canonical IDs), explicit `cohorts`, `semesters` (code to Y1S1/Y1S2/Y1ST etc.), `source`, `kind` (`sample`, `year-window`, or `reference`) and `note`. Use a cohort-specific official NUS source; document pre-allocation variants and exemption conditions. Do not extend the cohort list solely because a future year is selectable. `overlaps` use `families`, explicit `codes`, `pillar`, `category` and official `source`; the selected curriculum must also prescribe the code. Run `npm run sync-config` and `npm test`.
