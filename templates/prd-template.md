# PRD — <project>

> Written by `ba-analyst` from the SOW, the intake, and `docs/DECISIONS.md`.
> Contains **no technology choices** — those are the tech lead's, at stage 4.
> Do not hand-edit; re-run `/prd` so the source of truth stays upstream.

## 1. Problem

Two or three sentences. Who is stuck, on what, today.

## 2. Users and roles

| Role | Can | Cannot |
|---|---|---|

## 3. In scope

Capabilities, in the user's language.

## 4. Out of scope

The SOW's exclusions verbatim, plus what the intake surfaced. This section
prevents more work than section 3 creates.

## 5. Functional requirements

| ID | Requirement | SOW ref | Priority |
|---|---|---|---|
| FR-1 | The system must … | §2.1 | must / should |

One sentence each, checkable by a tester who has not read the SOW.

## 6. Non-functional requirements

| ID | Requirement | Number |
|---|---|---|
| NFR-1 | Concurrent users at peak | |
| NFR-2 | Rows in the largest table by year one | |
| NFR-3 | Acceptable response time for the heaviest page | |
| NFR-4 | Browsers and devices supported | |
| NFR-5 | Data retention and backup expectation | |
| NFR-6 | Accessibility standard, if any | |
| NFR-7 | Languages | |

The stack is chosen from this section. Vague entries here cost real money later.

## 7. Data model

Entities, fields, types, and the rules that constrain them: required, unique,
enumerated, owned by whom, deleted how.

## 8. Screens and flows

One subsection per screen: purpose, contents, where each action leads. Include
the empty state and the error state.

## 9. Unhappy paths

| Situation | Expected behaviour |
|---|---|
| Duplicate on a unique field | |
| Record belongs to another user | |
| Session expired mid-edit | |
| Required field blank | |
| Third-party call fails | |

## 10. Traceability

| SOW promise | Requirement(s) | Or: why not covered |
|---|---|---|

## 11. Open questions

| # | Question | Blocking? |
|---|---|---|

## 12. Release acceptance

The three or four things that must be demonstrably true before this ships.
