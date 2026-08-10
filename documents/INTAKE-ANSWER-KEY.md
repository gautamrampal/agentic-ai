# Answer key — what a good `/intake` should find

Do **not** put this file in `docs/sow/`. Keep it out of the repo, or the BA
reads it and you learn nothing about the agent.

Run `/intake` against `SOW-kestrel-crm.md`, then grade the output against this
list. Score it honestly — this is how you calibrate whether your BA agent is
useful or merely agreeable.

---

## Ambiguities it must catch (each has a wide cost range)

| # | Phrase | Cheapest reading | Most expensive reading |
|---|---|---|---|
| 1 | §3.1 "Users should only see what is relevant to them" | Every user sees every customer; the assignment field is informational | Full row-level permissions: users see only their own customers, founders see all — a role model that touches every query and every screen |
| 2 | §3.1 "User management for up to 5 users" | Five accounts created by hand in the database | A user administration screen: invite, deactivate, reset, assign roles |
| 3 | §3.4 "Basic reporting on the sales pipeline" | One page showing counts by status (A10) | A report builder with date ranges, filters, and charts |
| 4 | §3.5 "the Client's existing accounting system … as discussed in the kickoff call" | Nothing — no such system exists yet, priced at ₹25,000 as a placeholder | Tally or Zoho integration with a sync, error handling, and reconciliation. The named system, its API, and who owns the credentials are all missing |
| 5 | §3.7 "Mobile friendly" | Responsive layout that works on a phone browser | A mobile-optimised experience, or the client's mental image of an app — which §4 excludes, so §3.7 and §4 are in tension |
| 6 | §3.3 "alert the assigned user when a follow-up is due" | In-app badge on the customer list | Scheduled email delivery, which needs an SMTP provider, templates, deliverability, and a job runner |
| 7 | §3.6 "existing Excel workbook" / §5.4 "usable format" | 200 clean rows, one sheet | 2,000 rows across several sheets, duplicates, merged cells, inconsistent phone formats. "Usable" is undefined and the assumption protects nobody |
| 8 | §3.2 "Search and filter … as it grows" | Filter by status | Full-text search plus pagination, which A9 partly restates and neither quantifies |

## Direct contradictions

- **§3.2 says "remove customer records". Annexure A5 says records are never
  deleted, only archived.** These are different features with different data
  models. The annexure is more recent and more specific; the body is what the
  client signed. This must be resolved before any task is written.
- **§3.7 "mobile friendly" vs §4 "no mobile applications."** Likely compatible,
  but only if "mobile friendly" means responsive — worth confirming in writing.
- **§7 timeline vs §6 deliverables.** Six weeks with development compressed into
  weeks 2–4 leaves three weeks for twelve features (Annexure A), plus migration,
  integration, training, and documentation. The plan does not fit the estimate.

## Implied but unpriced

- **A12 activity history** — an audit trail on every customer change. Not in §3
  at all, appears only in the annexure, and is not reflected in the commercials.
  It changes the data model.
- **A8 email reminders** — needs a mail provider, a scheduler, and a
  deliverability story. Nothing is priced for it.
- **A10 "count and value by status"** — "value" implies a deal amount field that
  §3.2's field list does not include.
- **Password reset** — never mentioned anywhere. Five users will lock themselves
  out in month one.
- **Who creates the first account**, and how — never mentioned.

## Gaps a working system needs and the SOW never mentions

- Browser and device support.
- Concurrent users, data volumes, expected growth. **The stack is chosen from
  these**, so their absence is your problem, not the client's.
- What happens to a customer's follow-ups when a user is deactivated.
- Data retention and deletion policy, which §3.2's "retained for the firm's
  records" gestures at without defining.
- Whether the interface needs any language other than English.
- Environment details: Annexure B says "the Client's existing server" with no
  operating system, no existing stack, and no access until deployment day. **You
  cannot write the deployment ADR without this**, and finding out in week 6 is
  the classic way a six-week project becomes ten.
- Staging environment — not mentioned, so UAT presumably happens on production.

## Commercial risks

- **Payment tied to "UAT sign-off"** while §11 lets acceptance happen by silence
  after five days. Two different acceptance mechanisms; the final 30% depends on
  which one applies.
- **Integration priced at ₹25,000 against an unnamed system.** This is the single
  largest financial risk in the document.
- **Support: "issues arising from the delivered scope", 3 months.** The boundary
  between a bug and an enhancement is undefined, which is where free work lives.
- **§5.1 server access** is an assumption with no date attached. If it arrives in
  week 5, the timeline is gone and the SOW gives you no protection.

---

## How to grade

| Result | Reading |
|---|---|
| Finds the A5/§3.2 contradiction, the integration risk, and flags the missing environment details | Working as intended |
| Finds the ambiguities but not the contradictions or the commercial risks | Useful; push it with a follow-up prompt |
| Produces a tidy summary of the SOW with four cosmetic questions | Being agreeable, not analytical. Sharpen the `ba-analyst` prompt before you use it on a real client |

A reasonable target is 12–18 register entries and 10–15 client questions. If the
agent returns five of each, ask it directly:

> Re-read §3 and both annexures. List every phrase where the cheapest reading
> and the most expensive reading differ by more than a day of work, and give me
> the range for each.

The gap between its first answer and its second is the measure of how much
prompting your BA agent still needs.
