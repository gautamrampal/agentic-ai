# Stack profiles

The menu the tech lead chooses from at stage 4. These are stacks that actually
deploy to the target infrastructure and that the team already operates. Going
outside this file is allowed, but it needs a written reason and the human's
agreement — the cost of an unfamiliar stack is not the code, it is a year of
operating something nobody has operated before.

**Edit this file for your own reality.** It is the highest-value file in the kit
to keep current, because it is the one that stops an agent from choosing
something clever that cannot be deployed on a Tuesday night.

---

## Target infrastructure (as configured)

- Ubuntu 24.04 VPS, single box
- Apache as the front door, virtual hosts and reverse proxy
- PM2 for Node process management
- MariaDB / MySQL
- PHP-FPM available (LAMP stack present)
- Certbot for TLS, Fail2ban, phpMyAdmin
- Deployment: bare-git `post-receive` hooks, GitHub Actions for CI
- Docker planned but not yet the default path — treat containers as a decision
  that needs its own ADR, not as the baseline

Consequences the lead must respect:

- One box means noisy-neighbour risk between apps. A memory-hungry runtime is a
  real constraint, not a footnote.
- Anything needing a managed service that is not on this box (queues, object
  storage, search) becomes an ADR with a cost and an operational owner.
- Rollback is `git` plus a PM2 restart or an Apache config revert. If a stack
  cannot roll back that way, say so in the ADR.

---

## Profile A — Node + Express, server-rendered

**Use when:** CRUD-shaped internal tools, admin panels, dashboards, small
customer-facing apps. The default for new work.

- Runtime: Node 20+ LTS, CommonJS or ESM (pick one in the ADR, don't mix)
- Framework: Express
- Views: EJS or Nunjucks, server-rendered, progressive enhancement only
- Data: MariaDB via `mysql2`, parameterised queries, migrations as numbered SQL
- Sessions: cookie sessions; a DB-backed store once there is more than one process
- Process: PM2 with an ecosystem file, behind an Apache reverse proxy
- Tests: Playwright end-to-end, plus `node:test` for pure logic
- Strengths: fastest path to deployed, one language, trivial rollback
- Watch for: PM2 cluster mode plus in-memory sessions is a bug waiting to happen

## Profile B — Node + Express API with a separate front end

**Use when:** the PRD genuinely requires a rich client — real-time updates,
offline, heavy client-side state — and not merely because it sounds modern.

- API: Express, JSON, versioned routes, token or cookie auth stated in the ADR
- Client: built assets served by Apache as static files, no SSR runtime
- Cost: two deploy paths, two test strategies, CORS. Justify it in the ADR
  against Profile A, explicitly

## Profile C — PHP + Laravel

**Use when:** the client's team maintains PHP, or the work extends an existing
Laravel codebase, or the feature set maps cleanly onto the framework's grain
(auth scaffolding, queues, Eloquent, Blade).

- PHP-FPM under Apache, MariaDB, Laravel's own migration and queue tooling
- Tests: Pest or PHPUnit, plus Playwright or Dusk for end-to-end
- Strengths: batteries included, the fastest route for admin-heavy apps
- Watch for: queue workers need a supervisor story on this box; decide it in the
  ADR, not after launch

## Profile D — PHP + CodeIgniter

**Use when:** maintaining or extending an existing CodeIgniter application.
Not a choice for new work.

## Profile E — Java + Struts2 / Hibernate (legacy maintenance)

**Use when:** the SOW is maintenance or extension of an existing Struts
application. Never for greenfield.

- Treat every change as surgical. Match the existing patterns even where they
  are dated; consistency beats improvement in a codebase nobody is rewriting
- Tests: characterisation tests around the code you touch before you touch it
- Deployment follows whatever the existing application already does — document
  it in the ADR rather than modernising it inside a maintenance engagement

## Profile F — Static or near-static

**Use when:** brochure sites, documentation, landing pages, calculators with no
persistence.

- Plain HTML/CSS/JS or a static generator, served directly by Apache
- No database, no runtime, no process manager. Rollback is a git checkout
- Resist adding a framework because a form appeared. A form is a mail script

---

## Choosing between them

Ask in this order:

1. Is there an existing codebase? → Profile C/D/E, matching it.
2. Does the PRD need persistence and auth? No → Profile F.
3. Does a non-functional requirement genuinely force a rich client — real-time,
   offline, heavy client state? Yes → Profile B, with the reasoning in the ADR.
4. Otherwise → Profile A.

If the answer is Profile A and you are reaching for something else, write down
what Profile A would fail at. If you cannot name it in one sentence, choose
Profile A.
