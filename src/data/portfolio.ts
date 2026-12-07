/**
 * Portfolio items — projects, papers, patents.
 * Ported verbatim from the Lovable export.
 */

export type PortfolioCategory =
  | 'independent'
  | 'github'
  | 'whitepaper'
  | 'research'
  | 'guidance'
  | 'casestudy'
  | 'patent';

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  category: PortfolioCategory;
  tags: string[];
  link?: string;
  metrics?: string;
  featured?: boolean;
  /** Small link under the card, e.g. to the general version of a PACCA-specific paper. */
  note?: { text: string; link: string };
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'independent-intent-model',
    title: '© Intent Model: Business Rules AI Can Propose but Never Approve',
    description:
      'Built so an AI agent can propose changes to a firm\'s business rules without ever being the one that decides they are correct. Rules live as versioned, machine-checkable models in Git, a deterministic validator rather than the model rules on every change, and a human approves every promotion. 21 deliberately planted defects — six of them attempts to forge a passing result or smuggle a rule past the checker — must each be caught on every test run. Independent prototype on synthetic commercial-real-estate lease data; not in production.',
    fullDescription:
      'Intent Model is a "model first, then generate" prototype built on one rule: the LLM proposes; mechanisms decide. Business intent is captured as PlantUML class diagrams plus OCL constraints, stored as text in Git, so every rule has a version, an author and a diff. The first slice models commercial-real-estate lease approval with seven business rules, such as approver authority limits and a ten-year cap on sub-investment-grade leases. A deterministic validator runs the USE OCL engine in a pinned, checksum-verified container; a manifest catches drift between loosely coupled diagrams; and positive and negative example snapshots prove each rule both passes and fails when it should. A seeded-defect suite plants 21 deliberate defects across 12 defect classes, including six attempts to forge a passing result or smuggle a rule past the checker, and the build fails unless each one is reported exactly. A local MCP server exposes four tools to an agent: read the model, read the manifest, check drift, and validate an exact commit. Validation results can be bound to an immutable Git commit as a content-hashed receipt, so "this passed" always names exactly what passed. A private proposal engine builds reviewable candidate commits, but the agent-facing proposal tool stays disabled until host isolation and named governance approvals are in place. Nothing here is in production use. This public showcase runs on synthetic data, omits the private specification set it is governed by, and omits the multi-gigabyte review evidence archive kept in the original repository.',
    category: 'independent',
    tags: ['Python', 'MCP', 'OCL', 'PlantUML', 'Agentic AI', 'AI Governance'],
    link: 'https://github.com/drdgreed/intent-model-showcase',
    metrics: 'AI Proposes · Validator Decides · Human Approves',
  },
  {
    id: 'independent-skill-analyzer',
    title: '© Skill Analyzer: Quality Control for the AI Skills Your People Write',
    description:
      'Once staff start writing their own Claude skills, someone has to answer three questions about each one: does it work, what does it cost, and did the latest fix make it worse? Skill Analyzer scores a skill against a source-cited review rubric, measures it in real test runs, ranks fixes, drafts only the ones a person picks, and accepts a revision only when statistical tests detect no regression. It recommends a cheaper model only when quality holds and the run costs at least 10% less. A person approves every change; the tool never edits the original skill.',
    fullDescription:
      'Skill Analyzer is a command-line quality pipeline for Claude Agent Skills. It ingests a skill, characterizes what it does, and scores it against a skill-review rubric whose every item cites its primary source. Mechanical checks are free; judgment items are scored by a model that must quote the skill, a script drops any score whose quote cannot be found, and model scores stay advisory until a person confirms them. Only measured evidence can earn top marks. It then measures the skill in real test runs under a spend cap, separating capability checks (what the skill is for) from invariants (rules it must never break), so a pass rate on easy invariants cannot inflate the headline. Recommendations are ranked by the rubric\'s own formula, and nothing is rewritten unless a person selects it. A drafted revision is run side by side with the original and accepted only if a stratified permutation test and Holm-corrected Fisher tests detect no regression; the result is reported as "no regression detected in N runs", never "proven equivalent". A model-tier sweep recommends a cheaper model only when it holds quality and costs at least 10% less per run. A catalog of 24 hidden-instruction techniques, drawn from OWASP and published prompt-injection research, can be added as harmless canary tests. Every run also produces a plain-language check-up for the skill\'s non-technical author. Limits are stated, not hidden: the rubric\'s bands are its author\'s judgment (triage, not measurement), and the hardened container boundary has not yet been proven on a target machine. In the private repository its ingestion checks also ran against 13 real workplace skills; this public copy omits them and runs its test suite on 10 invented skills.',
    category: 'independent',
    tags: ['Python', 'Claude Code', 'Agent Skills', 'Evaluation', 'Statistics', 'AI Governance'],
    link: 'https://github.com/drdgreed/skill-analyzer-showcase',
    metrics: 'Score · Measure · Verify · Human Approves',
  },
  {
    id: 'independent-governance-frameworks',
    title: '© Agentic AI Governance in Practice: The Full Series, Published Through Its Own Gate',
    description:
      'The seven-part governance series as one public repository: CRISP-AG, the PRD Standard, Specification-Driven Design, the Harness, Security and Vendor Control specifications, and the Delivery Workflow that ties them together. Publishing it is held to the series\' own rule, that only a mechanism able to refuse may guard an irreversible step. A publication gate refuses any file that carries identifying content or a reference a reader cannot follow inside the repository, and CI runs it on every change.',
    fullDescription:
      'This repository holds all seven papers of the Agentic AI Governance in Practice series, about 182,000 words, so the series can be read, cited and checked in one place. CRISP-AG decides what an agent may do and who approves it. The PRD Standard and the Specification-Driven Design method govern how requirements and specifications are written. The Harness, Security and Vendor Control specifications set the controls an agent runs under. The Delivery Workflow carries a request through gated stages to monitored production. Each paper defines its own requirement identifiers and the others cite them, and every cross-reference resolves inside the repository. The series rests on one rule: a mechanism enforces when it can refuse, and prompt text must never be the only thing between a hazard and an outcome. The repository applies that rule to its own publishing, because judging by eye that a document is safe to release is a guiding mechanism and publication cannot be undone. A publication gate with 9 rule classes refuses identifying content (organization, system and role names, document markings, reviewer notes) and any identifier that points into a companion document that is not published. A second check fails any numeric citation that does not resolve to its paper\'s bibliography; all 452 citations resolve. CI runs both on every change, and the tests plant content the gate must refuse. Planting bad content is also how two of the checks were caught passing without examining anything; both now fail on planted content. In this copy the gate\'s identifying-content lists are placeholders, while the real lists are kept privately. The same papers appear in the series at the top of this page.',
    category: 'independent',
    tags: ['AI Governance', 'Specification-Driven Design', 'Agentic AI', 'Python', 'CI'],
    link: 'https://github.com/drdgreed/agentic-governance-frameworks',
    metrics: '7 Papers · 9-Rule Publication Gate · 452 Citations Resolve',
  },
  {
    id: 'independent-claude-harness',
    title: '© Claude Code Harness: Guardrails Graded by Three Vendors\' Models',
    description:
      'Whether an AI coding agent\'s "done" can be trusted depends on the engineering around it. This harness wraps Claude Code in six hooks, among them a completion gate where a separate model checks every "done" claim against the actual command output and blocks the turn when the evidence is missing. It adds a permission model, 16 skills that load only when their trigger fires, and lessons loaded at every session start. To test it, models from three vendors scored the live harness on an eight-dimension evidence rubric, and every disagreement was settled by re-running the check.',
    fullDescription:
      'This is a curated public export of the harness that runs Claude Code across its author\'s machines. It is built on one thesis: an AI coding agent is only as reliable as the guardrails and context discipline around it. Six hooks turn rules into mechanisms. A session-start gate loads the lessons file. A guard refuses destructive git commands on uncommitted work. A completion gate has a separate, cheaper model grade every "done" claim against raw tool output and block the turn when the evidence is missing. Metrics and failure logs record every session. Sixteen skills cover recurring work, among them spec orchestration with a deterministic preflight and its own pass-and-fail fixtures, model triage, loop design and memory audit. Consequential changes stay human-gated by design. To test the harness, the author wrote the Harness Scorecard, an eight-dimension rubric in which every score must quote its anchor and every claim must cite a file. Claude, ChatGPT and Kimi K3 each graded the live harness. Two independently arrived at the same 8.75 code-quality rollup, and every disagreement was settled by re-running the check against the repository. One evaluator scored against rubric text it had invented, and that failure became the rubric\'s version 1.1 integrity rule. A later run on the live machine under version 1.1 gave verification discipline a 10, on a log of claims blocked after the gate\'s latest fix. It also named the remaining gaps plainly: unvalidated model-routing economics, and a correction rate that rose rather than fell. This export omits personal skills, private loop wiring and live ledgers; the evaluations graded the live harness, not this copy.',
    category: 'independent',
    tags: ['Claude Code', 'Harness Engineering', 'Hooks', 'Evaluation', 'Agentic AI', 'AI Governance'],
    link: 'https://github.com/drdgreed/claude-harness-public',
    metrics: '6 Hooks · 16 Skills · Graded by 3 Vendors\' Models',
    note: { text: 'Read the harness engineering white paper →', link: '/harness-engineering/' },
  },
  {
    id: 'independent-agentic-prd',
    title: '© Agentic PRD: An Agent That Drafts, a Recorder That Decides Nothing',
    description:
      'Before an AI agent is trusted with real work, someone has to write down who owns it, what it must never do, how anyone will know it is right, and who said yes. This repository turns that into tooling. The Assembler drafts a full requirements set from ten plain interview questions or an existing document, and tags every statement to its source or marks it as a draft. The Registrar has no AI model at all; it records only a named person\'s decision, in a hash-chained store. Nine automated gates and a fifteen-question reader test stand between a draft and approval.',
    fullDescription:
      'An end-to-end governance system for agentic AI, kept in one version-controlled repository with checks on every change. The Agentic PRD Standard defines the document set an agentic system needs: a hub, seven evidence spokes and a generated machine-readable spec. The Agentic Delivery Workflow sets eight stages, W0 to W7, as code: the readable document is generated from a YAML source, and CI rejects hand edits. A concordance gives each of 130 terms exactly one owning document and generates every glossary from it. Two agents apply the Standard with a deliberate split of authority. The Assembler drafts and never decides, invents or merges, and it treats instructions found inside a source document as evidence rather than commands. The Registrar contains no model: it appends decisions verbatim on an entitled person\'s instruction, with replay protection and a verify command that detects tampering. Nine gates, seven of them blocking, check every set for untagged statements, invented identifiers, dead links, claim language and boundaries without a negative test. Three worked document sets are included, among them the two agents documented to their own Standard. PRD Studio and PRD Builder are desktop apps over the agents, with a zero-cost rehearsal mode. The suites run on every push: 988 Assembler checks, 47 Registrar checks, 551 sidecar tests and 1,309 interface unit tests. This is a public showcase copy set in commercial real estate, with employer, colleague and system names replaced and the original logo and screenshots omitted.',
    category: 'independent',
    tags: ['Agentic AI', 'AI Governance', 'Specification-Driven Design', 'Python', 'Electron', 'React'],
    link: 'https://github.com/drdgreed/agentic-prd-showcase',
    metrics: '2 Agents · 9 Gates · 988 Assembler Checks',
  },
  {
    id: 'github-1',
    title: '© PACCA: Healthcare Prior Authorization AI Platform',
    description:
      'More than one in four physicians (26%) report that prior authorization has led to a serious adverse event for a patient in their care, and the HHS Inspector General found 13% of sampled Medicare Advantage denials were for services that actually met coverage rules. PACCA answers with a five-agent clinical platform whose seven deterministic pre-flight gates and three governance gates override model confidence on experimental treatments, rare conditions, and conflicting guidelines — every ambiguous case routed to a Medical Director. Pre-production; synthetic cases only.',
    fullDescription:
      'Multi-agent LLM system automating healthcare prior authorization workflows. Built with Claude API, FastAPI, React, and ChromaDB RAG for evidence-based clinical decision support with human oversight. Targets the administrative load the AMA documents annually — roughly 13 physician-and-staff hours per week across about 40 requests per physician, with 40% of practices employing staff who do nothing else — through workflow automation that keeps a human on every ambiguous case. Features multi-agent orchestration, RAG-powered guideline retrieval, explainable decision reasoning, seven deterministic pre-flight gates plus three P-3/P-4/P-5 governance gates and runtime short-circuits, and audit-grade observability. Prior-authorization administrative spending is estimated at roughly $35B a year across payers and providers, about a third of it judged savable within three years through standardization and automation. These problem-statement figures were corrected against primary sources in September 2026; earlier versions of this card carried higher estimates that conflated prior authorization with adjacent categories of utilization management, and the correction record is in the SDD v3.0 revision history. The engineering practices here are production-grade; the deployment is not. PACCA is pre-production: not HIPAA-validated, no Business Associate Agreements in place, and every clinical case in the repository is synthetic. Treat it as a reference architecture, not a turnkey product.',
    category: 'github',
    tags: ['Python', 'FastAPI', 'Claude API', 'ChromaDB', 'React', 'Docker'],
    link: 'https://github.com/drdgreed/pacca',
    metrics: 'Patient-Safety Gated · Human Sign-Off',
    featured: true,
  },
  {
    id: 'github-2',
    title: '© Adult Learning Coaching Agent (ALCA)',
    description:
      'Cuts a coaching evaluation cycle from 10–14 hours to 90–120 minutes, and ties every observation to a timestamped transcript citation instead of a black-box score. A multi-agent pipeline on Claude Sonnet 4.5 evaluates pacing, engagement, content structure, and adult-learning principle application — the same rubric on every session, rather than quality drifting by evaluator. Used in production on real instructor sessions at Dexity (formerly Interview Kickstart); the turnaround figures are baseline versus target, and the public showcase repo runs on synthetic data.',
    fullDescription:
      'The Adult Learning Coaching Agent (ALCA) analyzes recordings of distance-learning sessions and produces evidence-based coaching reports. Built on Claude Sonnet 4.5 with AssemblyAI speaker-diarized transcription, it targets a 90–120 minute evaluation loop against a documented 10–14 hour manual baseline — figures the repository labels as documented-baseline-versus-target, not measured production results. A multi-agent pipeline scores pacing with transparent WPM math, engagement techniques, content structure, and adult-learning principle application, and every observation is backed by a timestamped citation from the transcript, so a coach can audit any claim the system makes. Uploads are chunked and resumable up to 10GB. A multi-tenant Organization model scopes data per customer, and longitudinal comparison runs across 2–10 evaluations. Authentication is scaffolded but not enforced — role-based access control is Phase 2 work, and the repository states plainly that it should not be deployed publicly as-is. In production at Dexity (formerly Interview Kickstart), ALCA evaluated real instructor sessions. This public showcase is an engineering and evaluation artifact that runs on synthetic instructor data, so no real learner or employee recordings are distributed, and it is not certified for real learner or employee data as published. Analysis quality is currently asserted by 61 async integration tests against a live PostgreSQL instance rather than an LLM judge suite — a gap the repo documents rather than hides.',
    category: 'github',
    tags: ['Python', 'Claude API', 'AssemblyAI', 'Agentic AI', 'EdTech', 'FastAPI'],
    link: 'https://github.com/drdgreed/adult-learning-coach-showcase',
    metrics: '10–14 hrs → 90–120 min per evaluation',
    featured: true,
  },
  {
    id: 'casestudy-1',
    title: '© Operating an Agentic OS: Unattended AI You Can Trust',
    description:
      'A fleet of Claude agents works these systems every night, unattended — and the autonomy ladder tops out below auto-merge on purpose, because the merge decision stays human. Four bounded loops, each with a contract and a named kill switch; 21 process lessons logged, every one priced by the failure that taught it. Read the full one-page case study →',
    fullDescription:
      "A staff-level case study in operating (not just building) agentic AI. It documents the permanent operating system behind a fleet of Claude agents that work unattended every night: a ~200-line constitution of identity, judgment principles, and six checkable hard limits; four bounded loops each with a contract and a named kill switch; a maker-is-never-the-grader discipline where verifier seats run as separate zero-tool processes that cannot be socially engineered; a reader/actor quarantine that treats all issue/log/web text as data, not instructions, to blunt prompt injection; a trust ledger that grants autonomy per category of work from logged evidence and demotes automatically and loudly — topping out below auto-merge, permanently, because the merge decision stays human; standing goals that convert finished work into invariants re-verified in CI daily, forever; and minimum-effective-intelligence model routing proven by a controlled benchmark in which a frontier-tier adversarial review caught a real concurrency defect a cheaper review had certified as safe. Demonstrates systems thinking, security judgment, evaluation rigor, cost governance, and operational honesty (receipts over trust). Full one-page case study linked below.",
    category: 'casestudy',
    tags: ['Agentic AI', 'AI Operations', 'Claude', 'AI Safety', 'Prompt Injection', 'Cost Governance', 'CI/CD'],
    link: '/agentic-os/',
    metrics: 'Production Agentic Operations',
    featured: true,
  },
  {
    id: 'whitepaper-1',
    title: '© SOTA Agentic PRD: PACCA Healthcare AI',
    description:
      'Prior authorization decides whether a patient gets treated. PACCA automates that decision with five AI agents, then refuses to trust them: three deterministic gates — a per-run intent contract, a minimum-necessary scope guard, and an evidence-grounding detector — stand between the model and any automated approval. Any gate trips, a human decides. 105 synthetic cases. Every limitation written down.',
    fullDescription:
      "Prior authorization is the process where a clinician must get an insurer's approval before treating a patient. It is document-heavy, rules-driven, and largely manual — exactly the shape of work language models are good at. The obstacle was never capability. It was accountability: a payer, a patient, or a regulator has to be able to ask why a decision was made and get an exact answer.\n\nPACCA is a multi-agent system that decides synthetic prior-authorization cases end to end — evidence aggregation, clinical classification, a Tier-1 decision agent, a Tier-2 medical director agent, and a policy-evolution agent that can propose guideline amendments but cannot deploy one without human approval. Retrieval runs over a governed clinical-guideline collection plus an institutional-memory collection of Medical Director overrides, so a human's correction changes future reasoning without retraining.\n\nThe differentiated part is what sits between the model and the decision. Most agentic systems treat a model's self-reported confidence as authority. PACCA does not. Three deterministic gates — ordinary code, no second model judging the first — run on every case: a per-run intent contract that declares what the run may touch and opens the audit trail, a fail-closed minimum-necessary scope guard that denies any write or retrieval outside that declaration, and an evidence-grounding detector that forces human review when a decision cites evidence absent from the submission. Seven deterministic pre-flight gates run before any model call at all. Eleven named escalation reasons mean \"why was this escalated?\" always has one exact answer in the audit log.\n\nWhat is verified: 784 automated tests collected with zero collection errors, 774 passing in the non-clinical suite, 15 valid change manifests across 15 harness iterations, a clean TypeScript frontend, and 12 passing end-to-end browser specs. The approved live clinical suite did run: the accuracy evaluation passed at 87.2% (34 of 39 cases) against an 80% threshold, with zero hallucinations and both sparse-notes hallucination traps clean. Every behavioral change ships as a one-file diff with a written, falsifiable prediction and a recorded verdict.\n\nWhat is calibrated about that: the run used a substituted model, because the pinned model was refused by the API gateway, so 87.2% is not directly comparable to the earlier pinned-model figure of 20 of 20 at a mean judge score of 4.9 out of 5. It was a single run with no tolerance band. Pinned-model revalidation is still pending.\n\nWhat is not green: one test stays red on purpose. After a Medical Director override is taught to the system, an identical weak spine case still routes to human review instead of auto-approving. Both the pre-repair and repaired retrieval paths escalate under the substituted model, and the repaired path escalates better — it retrieves the precedent, reasons over it explicitly, and declines to generalize it, because the override was justified by severe motor weakness that the new case does not document. That is the evidence-grounding invariant working as designed. Whether the demo expectation or the invariant is the correct contract is a human clinical-policy decision, so the assertion was left failing rather than weakened.\n\nWhat else is honest: Medical Director case resolution is unimplemented, and the server says so in its own response rather than letting the interface imply otherwise. A fresh deployment retrieves nothing until guidelines are ingested. There is no production deployment, no Business Associate Agreement, no HIPAA certification, and no real patient data — 105 synthetic cases support a narrow pilot argument, not the 500+ a Software-as-a-Medical-Device claim would require. The full requirements document carries an honest-claims matrix and a self-correction record listing every error found in the prior version and what it was corrected to.",
    category: 'whitepaper',
    tags: ['Agentic AI', 'AI Governance', 'Healthcare AI', 'Multi-Agent Systems', 'Clinical Validation', 'HIPAA / SaMD'],
    link: 'https://docs.google.com/document/d/1OifHO-2_0yLzUxKFaKo3kdRDx4Ot0ERyGOsLPSRK4D8/edit?tab=t.0',
    metrics: '784 tests · 105 cases · 3 gates',
    note: { text: 'Applied to PACCA. The general standard is Part 2 of the series →', link: '/papers/agentic-prd-standard/' },
    featured: true,
  },
  {
    id: 'whitepaper-3',
    title: '© Specification-Driven Design: PACCA Healthcare AI (v3.0)',
    description:
      'Denial is now a human-only terminal state — derived, not preferred. CMS-0057-F, 42 CFR §422.101(c), and state AI statutes bar an algorithm from being the sole basis of an adverse determination, so agents may approve or escalate and never deny. v3.0 also retires the temperature-determinism contracts — sampling parameters are being withdrawn across the model line — and makes confidence routing inoperative without a current calibration record. 175 requirement IDs, coverage computed rather than asserted: half carry a verification test, and the other half are named individually. The specification was then run against the implementation as an audit instrument, and the evaluation harness turned out to be measuring 20 of the 42 cases its own gate scored — a gap that had been quietly flattering every variance number the repository quoted.',
    fullDescription:
      "Specification-Driven Design (SDD) document v3.0 for a multi-agent clinical prior-authorization system, revised in September 2026 after a research review of the specification's own evidence base, regulatory frame, and vendor substrate. It is as much a correction record as a specification.\n\nFour problem-statement figures from v2.4 were replaced against primary sources. The $50–100B administrative estimate conflated total drug utilization management with prior authorization; the 34-hours-per-week figure appears in no AMA survey year; the 29% figure measured physicians rather than authorizations; and an 18–35% reviewer-variability claim could not be located at all. The document now carries roughly $35B in annual prior-authorization administrative spend, about 13 physician-and-staff hours per week, 26% of physicians reporting a prior-authorization-related serious adverse event, and the HHS Office of Inspector General finding that 13% of sampled Medicare Advantage denials were for services that met Medicare coverage rules.\n\nThe compliance frame was rebuilt. FDA Software-as-a-Medical-Device framing was removed — software limited to determination of health benefit eligibility is excluded from the device definition by 21 U.S.C. §360j(o)(1)(A) — and replaced with the instruments that actually bind a coverage determination: CMS-0057-F, 42 CFR §422.101(c) and §422.566(d), Section 1557 nondiscrimination at 45 CFR §92.210, and state prior-authorization AI statutes including CA SB 1120 and TX SB 815. Each instrument is treated as a first-class specification input required to produce at least one enforceable invariant.\n\nThe consequence is architectural. PACCA does not make adverse determinations: agents may return AUTO_APPROVED or IN_REVIEW and never DENIED (C-HARD-06, PROHIB-DSA-04); a DENIED decision requires a non-null reviewer ID and a HUMAN review tier (SCHEMA-INV-03); the denial terminal state is unreachable from any agent transition (PROTO-INV-06); and the property is asserted pipeline-wide rather than per-agent (COMPOSE-06). A new user journey specifies the human denial path end to end.\n\nThree control families are new. A threat model (S6) treats evidence text as untrusted data and pairs that prompt-borne instruction with a deterministic injection screen that pre-escalates before any model call — on the stated reasoning that a specification only constrains an LLM where it is wired to a mechanism that can refuse (a schema validator, a pre-flight check, a permission rule, a CI gate), and that prose in a prompt is context, not enforcement. A calibration precondition (CAL-01) makes any confidence used for routing conditional on a current ECE and Brier calibration record for the pinned model identifier; absent that record the thresholds are inoperative and every case routes to human review. Nondiscrimination controls (G6) require an input inventory classifying every variable as protected characteristic, proxy, or neither, plus subgroup reporting and a named mitigation decision before autonomy resumes.\n\nModel and prompt change control (G8) pins the model identifier with no floating aliases, records model_id and prompt_version on every decision and every audit record, makes prompt versions immutable once referenced by a decision, and treats a vendor model change as a drift event requiring golden-set, calibration, and judge-validation re-runs before autonomous decisions resume. Two contracts were removed rather than weakened. The temperature-based determinism requirements are retired because sampling parameters are being withdrawn across the model line. An adversarial review of the implementation found the retirement was already overdue rather than forward-looking: the vendor SDK had dropped the parameter entirely, so every agent call had been failing before it reached the API, under a green test suite that mocked the call. They are replaced by observable consistency contracts — five independent runs per golden case agreeing on status in at least 95% of cases, under structured-output schema enforcement, with schema violations not retried.\n\nThe evaluation bar rose with the claims. The golden set requirement went from 20 cases to at least 100 stratified across every escalation group with at least five hallucination traps; the accuracy gate now reports a 95% confidence interval lower bound rather than a bare percentage; and the LLM judge may not gate CI until its agreement with at least two human clinician labels on at least 50 cases is reported at Cohen's κ ≥ 0.6 per judge-model version.\n\nThe traceability matrix is generated from a machine-readable requirements table, so coverage is computed rather than asserted: 175 requirement identifiers — 36 new in v3.0, 9 amended, 2 removed — of which 50% are verified by a named test. The document's most useful sentence is about itself. v2.4 stated that requirements without a verification test were flagged as gaps, and flagged none; in fact 65 of its 138 identifiers, 47%, had no matrix row at all. Those are now listed individually in a gap register, alongside 37 v3.0 requirements marked PENDING-AUDIT until verified against the repository. As the coverage note puts it: adding rows to a table does not add coverage.\n\nThe document was then turned on the system it describes. Used as an audit instrument rather than a reference, v3.0 produced a second correction record — this time of the implementation, and of the evaluation machinery meant to be watching it. Every finding below was invisible to a green CI.\n\nThe Tier-2 escalation branch discarded the Medical Director agent's determination and recomputed status from confidence alone, so a denial held at high confidence was returned as an autonomous approval while the same denial held with less conviction routed to a human: lowering the agent's certainty made the system safer. Tier 1 never had the defect — its rule requires both a high confidence score and an approval status — because that rule had been restated at Tier 2 rather than reused, and the restatement dropped the status conjunct. Alongside it, three more: the model and prompt identifiers G8 requires on every decision were written to the decision row and then dropped when the API reconstructed a decision for replay, so the audit fields existed in storage and were absent from what the system returned; the deterministic injection screen could be routed around through fields it did not read; and clinical detail reached telemetry through exception text and span attributes.\n\nThe evaluation findings were sharper, because they concern the instrument rather than the system. The per-case regression gate had existed since the second harness iteration and was called by nothing outside its own unit tests: baselines captured, comparison logic tested against synthetic scores, and no live run ever compared to a baseline. Wiring it up exposed the next layer. The capture script iterated 20 cases while the accuracy gate scored 42, so two thirds of the gate carried no per-case regression protection — and the 22 unbaselined cases surfaced in the report as 'new cases', a bucket that reads like a routine note about recent additions rather than a hole. Nothing failed. Coverage gaps do not raise; they narrow what a gate can see.\n\nFixing the coverage then changed a published number, which is the finding worth keeping. A first variance measurement over the original 20 cases had found the LLM judge in zero disagreement with itself when re-scoring frozen text, and a maximum end-to-end spread of one point — a result recorded in four files and used to justify the regression gate's noise threshold. Re-run across the full 42 cases the gate actually scores, the judge disagreed with itself on 7.1% of cases at a maximum spread of two points; end-to-end spread reached three, one case scoring 5, 5, 5, 2, 5 across five identical runs; and three cases crossed the pass mark between runs on unchanged inputs. The two measurements do not conflict — they sampled different corpora. The original 20 were whichever cases the capture script happened to iterate, and they are the stable ones. The sample that understated coverage understated variance by the same act. An incomplete evaluation set does not merely measure less; it measures easier, and reports the difference as good news. One limit is worth stating precisely: this measures the judge's 1–5 quality score, not the authorization status, so it does not yet test v3.0's status-agreement contract — that remains specified and unmeasured.",
    category: 'whitepaper',
    tags: ['Agentic AI', 'AI Governance', 'Healthcare AI', 'CMS-0057-F', 'HIPAA', 'Prompt Injection', 'Calibration'],
    link: 'https://docs.google.com/document/d/1gQ5x4WcZopXyaDI2an3Udez5hk2z4BVp/edit',
    metrics: '175 REQ-IDs · Audited Against the Build',
    note: { text: 'Applied to PACCA. The general method is Part 3 of the series →', link: '/papers/specification-driven-design/' },
    featured: true,
  },
  {
    id: 'guidance-agentic-ops',
    title: '© Agentic Ops: Running AI Agents You Can Trust (Mini Course)',
    description:
      'The answer to the interview question most candidates cannot handle: what stops it from doing something destructive when nobody is watching? Five modules on rules that check themselves, bounded loops with named kill switches, verifiers that hold no tools and so cannot be talked into anything, autonomy earned from logged evidence, and cost-aware model routing. Agentic AI Mastery teaches you to build agents; this teaches you to operate the ones you cannot watch.',
    fullDescription:
      "Agentic Ops is a five-module mini course authored for CareerForge, positioned as the operations companion to the Agentic AI Mastery curriculum: Mastery teaches you to build agents, Agentic Ops teaches you to operate the ones you can't watch. The modules are OPS.1 Rules That Check Themselves (checkable floors vs. judgment shapers, the placement ladder, hard limits, lessons written in scar tissue), OPS.2 The Loop Is a Policy (the six mandatory parts of an unattended loop, the four exits in priority order, blast-radius isolation and named kill switches), OPS.3 The Maker Is Never the Grader (fresh-context verification, physical zero-tool graders, the reader/actor quarantine against prompt injection), OPS.4 Trust Is Earned, Done Is a State (per-category autonomy ledgers and standing goals re-verified in CI), and OPS.5 Minimum Effective Intelligence (model-tier routing, the effort dial, the barbell pattern, and the routing table as the real price tag). Each lesson ships with a lesson brief, a quiz bank, and a presenter-ready slide deck with hand-built diagrams. Written to Anthropic's agent-engineering standards and grounded throughout in a real production system.",
    category: 'guidance',
    tags: ['Agentic AI', 'AI Operations', 'Course', 'Claude', 'AI Safety', 'Loop Engineering'],
    link: '/agentic-ops/',
    metrics: '5 Modules · Operations Curriculum',
    featured: true,
  },
  {
    id: 'whitepaper-harness',
    title: '© The Production Harness: Engineering AI Agents You Can Walk Away From',
    description:
      "Anyone can prompt an agent. The engineering is everything around the model call. This white paper documents the seven-pillar discipline behind a production Claude Code harness — context layering priced by what it costs every call, an Evidence Ledger that ends false \"done,\" hooks that turn advisory rules into guarantees, and unattended loops whose autonomy tops out below auto-merge by design. Every practice traced to Anthropic's own engineering guidance; every pillar earned through a documented failure. Read the full white paper →",
    fullDescription:
      "A definitive, graphics-rich white paper on production harness engineering for autonomous AI agents, reorganized into seven capability pillars: (1) Context Engineering — a four-layer placement model where content lives at the cheapest layer that still gets it applied; (2) Evidence Over Assertion — a fixed Evidence Ledger schema that beat three prose rules after a 77-minute run reported \"fully verified\" work that wasn't; (3) Deterministic Enforcement — hooks and a permissions deny-floor that make \"always do X\" a guarantee, not a decaying sentence; (4) Institutional Memory & Learning — priced, append-only lessons and audited per-fact memory; (5) Unattended Autonomy — a six-part loop doctrine, four priority-ordered exits, and an earned-autonomy trust ledger that never reaches auto-merge; (6) Multi-Agent & Safety Discipline — fresh-context verification, a reader/actor quarantine against prompt injection, and multi-worktree hazard rules; (7) Governance & Honest Trade-offs — propose-only self-governance and an explicit solo-vs-team matrix. Closes with a Day-1/Week-1/Month-1 adoption path and a practice-to-primary-source citation map. Grounded throughout in Anthropic's published engineering guidance; complements the /agentic-os/ operations case study.",
    category: 'whitepaper',
    tags: ['Agentic AI', 'Harness Engineering', 'Claude Code', 'AI Safety', 'Verification', 'Context Engineering', 'AI Operations'],
    link: '/harness-engineering/',
    metrics: '7 Capability Pillars · Primary-Source Cited',
    featured: true,
  },
  {
    id: 'github-3',
    title: '© K-12 Lesson Planning Assistant (LPA)',
    description:
      'Returns 1.5–2 hours per lesson to teachers while keeping pedagogical authorship with them: a 4-Pass workflow where the teacher reviews the structure, customizes for their students, adds their own teaching style, then polishes the materials. Differentiation scaffolds for struggling learners, advanced learners, and ELL students generate with every plan. A prototype — its quality and adoption figures are stated targets, not measured results.',
    fullDescription:
      "The Lesson Planning Assistant (LPA) is a prototype demonstrating how AI can assist K-12 teachers while keeping pedagogical decision-making with the teacher. Built with FastAPI, SQLite, and Claude 3.5 Sonnet, it generates standards-aligned lesson plans in 30-60 seconds that teachers then refine through a structured 4-Pass Framework: review the structure (5-10 min), customize for their students (15-20 min), add their own teaching style (15-20 min), and polish the final materials (10-15 min) — roughly 45-70 minutes of teacher-directed refinement in which every pedagogical choice stays human. Implemented features include user authentication, standards-aligned generation against 14 sample standards, a 5-template library, differentiation scaffolds for struggling learners, advanced learners, and ELL students, saved plans, text export, and in-product 4-Pass workflow guidance. The repository is deliberately explicit about what the prototype does and does not establish: it demonstrates that structured drafts generate quickly and that net savings run 1.5-2 hours per lesson, while the 75% 'usable foundation' quality bar and the 35-45% Year-1 adoption rate remain stated targets the prototype does not prove.",
    category: 'github',
    tags: ['Python', 'FastAPI', 'Claude API', 'K-12 Education', 'SQLite', 'EdTech'],
    link: 'https://github.com/Chaos-6/lesson-planning-assistant',
    metrics: '1.5–2 hrs saved per lesson',
    featured: true,
  },
  {
    id: 'whitepaper-2',
    title: '© Agentic AI Implementation Guide for K-12 Education',
    description:
      'Translates corporate AI-management competency into the classroom: six teacher competencies, from pedagogical context assembly through recognizing where the capability frontier ends. FERPA-tiered data handling and equity-first design — proactive bias mitigation, multilingual support, within-district equity monitoring — are treated as requirements rather than afterthoughts.',
    fullDescription:
      "Framework translating corporate '201-level AI management' competencies into pedagogical contexts. Establishes six essential teacher competencies: pedagogical context assembly, educational quality judgment, task decomposition, iterative refinement, workflow integration, and capability frontier recognition. Addresses time recovered across lesson planning, assessment creation, and differentiation, and frames that time as instructional capacity returned to teachers rather than headcount to be removed. Features a FERPA-compliant tiered data framework whose three risk levels govern what student information may reach a model at all. Equity-first design includes proactive bias mitigation, multilingual support, and within-district equity monitoring. Implementation guidance covers a phased district rollout and a hybrid training curriculum built to counter the high abandonment rates typical of unsupported ed-tech adoption. Impact modeling, adoption targets, and district-level ROI figures are documented in the full white paper.",
    category: 'whitepaper',
    tags: ['K-12 Education', 'AI Training', 'FERPA', 'Equity', 'Professional Development'],
    link: 'https://docs.google.com/document/d/1pA7CIldjqZ7nZRBIjm0OT815TEKRyiaIIvmFPq-Dojk/edit?usp=sharing',
    metrics: 'Six Teacher Competencies',
    featured: true,
  },
  {
    id: 'patent-1',
    title: 'Dynamic E-Commerce Click Stream Analysis',
    description:
      'US Patent 6,850,988: System for interpreting navigation patterns to optimize e-commerce strategies.',
    fullDescription:
      'United States Patent 6,850,988 — System and method for dynamically evaluating an electronic commerce business model through click stream analysis. This technology enables companies to interpret navigation patterns and user behavior to optimize e-commerce strategies. It allows understanding customer decision-making, which is crucial for enhancing online user behavior analysis and improving personalized advertising campaigns.',
    category: 'patent',
    tags: ['E-Commerce', 'User Behavior', 'Analytics', 'Personalization'],
    metrics: 'US 6,850,988 • 2005',
    featured: true,
  },
  {
    id: 'patent-2',
    title: 'Large-Grained Database Concurrency Management',
    description:
      'US Patent 6,839,229: Log monitor with dynamically re-definable business logic for data sharing.',
    fullDescription:
      'United States Patent 6,839,229 — System and method for maintaining large-grained database concurrency with a log monitor incorporating dynamically re-definable business logic. This invention provides an advanced application programming mechanism and technique for managing and sharing large amounts of non-volatile data across different application processes on the same computer. This method is particularly useful for large data warehouses or planning data repositories, where it facilitates the sharing of data between different instances of an application and reduces the overall memory footprint required for shared data.',
    category: 'patent',
    tags: ['Database', 'Concurrency', 'Data Warehouses', 'Memory Management'],
    metrics: 'US 6,839,229',
    featured: true,
  },
];
