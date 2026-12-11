// Part II. Managing AI Workers — Chapter 9: Work That Runs Without You
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["05_work_that_runs_without_you"] = {
  "sectionId": "05_work_that_runs_without_you",
  "chapterId": 25,
  "chapterTitle": "Managing AI Workers",
  "title": "Work That Runs Without You",
  "totalQuestions": 20,
  "questions": [
    {
      "id": 1,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "032_managing-ai-workers_work-that-runs-without-you_fit-the-workflow.txt",
      "bloom_level": "Evaluate",
      "concept": "Gate 1: Preferring Native Deterministic Tools Over AI Workers",
      "question": "An accounting coordinator proposes creating a weekly automated AI job to sum vendor payouts by tax classification and export year-end totals. However, the company's existing accounting platform already calculates and exports that grouped vendor tax summary natively with one click. Why should the first pre-automation gate reject handing this job to an AI Worker?",
      "options": {
        "A": "Deterministic tools built for exact sums avoid unnecessary AI cost and arithmetic error",
        "B": "AI Workers cannot aggregate numerical vendor columns across fiscal quarters without custom scripts",
        "C": "Recurring calendar triggers require unstructured text inputs rather than structured database columns",
        "D": "Tax summary exports belong strictly inside interactive chat threads rather than scheduled runs"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Gate 1 asks whether an ordinary deterministic tool already handles the task—sums, lookups, sorts, and standard reports belong in the software built for them, since an AI Worker adds token cost and error risk to exact arithmetic.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.1 Three gates before any recurring work (Gate 1)",
        "source_file": "032_managing-ai-workers_work-that-runs-without-you_fit-the-workflow.txt",
        "core_concept": "Do not hand sums, lookups, sorts, or standard reports to an AI Worker when an existing deterministic tool already prints them."
      },
      "why_incorrect": {
        "B": "Overstates a capability gap—workers can run code for sums, yet adding AI where a native report exists wastes cost and introduces failure risk.",
        "C": "Invents an input-format restriction rather than applying Gate 1's native-tool test.",
        "D": "Misplaces a deterministic export into chat rather than leaving it in the native accounting report tool."
      },
      "full_justification": "Option A is correct (A: 14w | B: 13w | C: 13w | D: 14w) because deterministic tools built for exact sums avoid added AI cost and error risk. Options B, C, and D invent capability limits or misassign the task to chat.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 2,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "032_managing-ai-workers_work-that-runs-without-you_fit-the-workflow.txt",
      "bloom_level": "Apply",
      "concept": "Gates 2 & 3 Plus Fixed Scheduled Spec vs. Tool-Loop Agent",
      "question": "Every Tuesday, an imports clerk extracts customs fields from scanned regional-carrier bills whose layouts vary by port, branching to different lookup steps when tariff codes are missing. The task repeats weekly, creates strong time savings, and has a clear 45-second verification rule (\"every line item has a matched SKU and tariff code\"). How should it be built?",
      "options": {
        "A": "Keep the work in ad-hoc chats because inconsistent layouts fail Gate 2 consistency",
        "B": "Build a tool-using agent loop because branching steps depend on messy scanned inputs",
        "C": "Deploy a fixed single-prompt schedule because a weekly cadence eliminates branching workflow decisions",
        "D": "Assign Gate 3 checks to the accounting system since tariff lookups require deterministic math"
      },
      "correct": "B",
      "explanation": "Option B succeeds because once a job passes Gate 1 (no native tool handles messy carrier scans), Gate 2 (frequent, worth building, consistent core task/output shape), and Gate 3 (written inputs, output shape, and under-one-minute check), you choose the simplest approach that works: fixed steps use a scheduled fixed brief, whereas messy inputs and branching exceptions justify an agent working in a loop with tools.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.1 Three gates before any recurring work (Fixed path vs. Agent)",
        "source_file": "032_managing-ai-workers_work-that-runs-without-you_fit-the-workflow.txt",
        "core_concept": "Use a scheduled fixed brief for predictable paths, and reserve tool-loop agents for messy inputs, exceptions, or finding-dependent steps."
      },
      "why_incorrect": {
        "A": "Confuses varied document layout with failing Gate 2, missing that messy inputs are the exact trigger for an agent loop.",
        "C": "Forces branching exceptions into a rigid fixed prompt that breaks when customs fields vary.",
        "D": "Conflates Gate 3 human verification design with offloading messy extraction to accounting software."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 14w | D: 14w) because passing the three gates with messy layouts and finding-dependent steps warrants a tool-using agent loop. Options A, C, and D abandon automation, use a rigid fixed path, or misread Gate 3.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 3,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "032_managing-ai-workers_work-that-runs-without-you_fit-the-workflow.txt",
      "bloom_level": "Apply",
      "concept": "Delegation Map Classifications & Four Delegation Criteria",
      "question": "While mapping a weekly supplier-payout workflow across four criteria—reversibility, stakes, human judgment or empathy, and accountability—an operations team evaluates three steps: (1) extracting due dates from open invoices, (2) drafting vendor hold explanations before mailing, and (3) verifying phone callbacks for vendor bank-account changes plus signing final wire transfers. How should these steps be classified?",
      "options": {
        "A": "Step 1 AI-executed, Step 2 AI-executed, and Step 3 human-reviewed before release",
        "B": "Step 1 human-reviewed, Step 2 human-retained, and Step 3 human-retained with sign-off",
        "C": "Step 1 AI-executed, Step 2 human-reviewed, and Step 3 human-retained by accountable owners",
        "D": "Step 1 human-retained, Step 2 human-reviewed, and Step 3 AI-executed under dual logging"
      },
      "correct": "C",
      "explanation": "Option C succeeds because routine rule extraction is AI-executed (sampled by a person), outbound drafts affecting vendor relationships are human-reviewed (checked by a named person prior to sending), and high-stakes, irreversible, accountable decisions (callback verification and payment release) remain human-retained under the accountable person's login.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.1 Who does each step (AI-executed / human-reviewed / human-retained)",
        "source_file": "032_managing-ai-workers_work-that-runs-without-you_fit-the-workflow.txt",
        "core_concept": "Assign steps across AI-executed, human-reviewed, and human-retained using reversibility, stakes, human judgment/empathy, and accountability."
      },
      "why_incorrect": {
        "A": "Releases unreviewed vendor drafts directly and delegates bank callbacks/wire sign-off to the worker.",
        "B": "Bottlenecks routine extraction with pre-use human checks and unnecessarily forbids AI drafting.",
        "D": "Inverts the risk profile by retaining low-stakes extraction while automating irreversible financial sign-off."
      },
      "full_justification": "Option C is correct (A: 13w | B: 12w | C: 12w | D: 13w) because low-risk extraction fits AI-executed, external drafts fit human-reviewed, and high-stakes accountable actions stay human-retained. Options A, B, and D misclassify risk and accountability boundaries.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 4,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "032_managing-ai-workers_work-that-runs-without-you_fit-the-workflow.txt",
      "bloom_level": "Analyze",
      "concept": "Delegation Mapping Pitfalls: Halo Delegation, Over-Delegation & Unstaffed Gates",
      "question": "A customer-billing workflow puts an AI Worker in charge of drafting refund memos, and a review checkbox appears on the workflow diagram without naming who verifies the afternoon batch. After two months of clean memo drafts, the manager stops reviewing them and lets the worker authorize refunds directly—leading to an unapproved credit slip. Which two mapping mistakes occurred?",
      "options": {
        "A": "Gate 1 bypass paired with excessive read-only connector isolation across regional billing folders",
        "B": "Baseline inflation paired with overly narrow delegation across routine data formatting steps",
        "C": "Event-trigger duplication paired with failing to isolate test chats from production memory",
        "D": "Unstaffed gate for the unnamed review paired with over-delegation driven by halo delegation"
      },
      "correct": "D",
      "explanation": "Option D succeeds because leaving a review checkbox without a named person on the day is an unstaffed gate, and letting strong drafting performance lead to handing the worker final refund approval is halo delegation sliding into over-delegation.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.1 Which mistakes does the map show?",
        "source_file": "032_managing-ai-workers_work-that-runs-without-you_fit-the-workflow.txt",
        "core_concept": "Watch for unstaffed gates (no named reviewer), halo delegation (good work on step A earns step B), and over-delegation (drafting leads to approving)."
      },
      "why_incorrect": {
        "A": "Blames native-tool gating and read-only limits rather than unnamed reviewers and approval creep.",
        "B": "Misdiagnoses excessive restriction when the workflow actually suffered from unguarded delegation expansion.",
        "C": "Points to runtime event mechanics rather than human-review gaps in the delegation map."
      },
      "full_justification": "Option D is correct (A: 14w | B: 13w | C: 13w | D: 14w) because an unnamed review step creates an unstaffed gate while trusting good drafts with final approval exemplifies halo delegation and over-delegation. Options A, B, and C cite unrelated technical issues.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 5,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "032_managing-ai-workers_work-that-runs-without-you_fit-the-workflow.txt",
      "bloom_level": "Evaluate",
      "concept": "Measured Baselines & Side-by-Side Parallel Validation Before Cutover",
      "question": "After deploying a new automated Monday intake review, the operations lead switches off the legacy manual checklist on day two because team members say the new output \"reads cleanly and saves hassle.\" Three weeks later, downstream teams report subtle omissions. What validation discipline was skipped before cutover?",
      "options": {
        "A": "Extending prompt instructions to duplicate full company policy numbers inside every weekly run",
        "B": "Measuring baseline time, rework, and errors while running old and new side by side",
        "C": "Granting the worker unattended write permissions during off-peak weekend hours to compare throughput",
        "D": "Replacing named reviewers with automated synthetic scoring metrics inside interactive team chat threads"
      },
      "correct": "B",
      "explanation": "Option B succeeds because a workflow change must be judged on measured baseline numbers—how long the old step took, rounds of correction needed, and errors reaching the next person—by running old and new ways side by side for two or three cycles before switching.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.1 How does she know the new way is better?",
        "source_file": "032_managing-ai-workers_work-that-runs-without-you_fit-the-workflow.txt",
        "core_concept": "Record baseline time, correction rounds, and downstream errors, and run old and new side by side for 2–3 cycles before switching."
      },
      "why_incorrect": {
        "A": "Suggests policy duplication (an anti-pattern) instead of pre-cutover measurement.",
        "C": "Widens unattended permissions without establishing comparative error baselines.",
        "D": "Removes human accountability instead of running parallel comparison cycles."
      },
      "full_justification": "Option B is correct (A: 13w | B: 14w | C: 13w | D: 13w) because switching relies on baseline time, rework, and downstream error metrics gathered across side-by-side cycles rather than gut impressions. Options A, C, and D avoid empirical comparison.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 6,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "033_managing-ai-workers_work-that-runs-without-you_scheduled-and-event-triggered.txt",
      "bloom_level": "Analyze",
      "concept": "Four Structural Changes When Moving From Interactive Chat to Scheduled Runtime",
      "question": "A procurement specialist moves a weekly supplier check out of interactive chat into a 7 a.m. scheduled job by pasting her loose chat prompt without further design. During Tuesday's unattended run, the model invents fallback rules for a missing column instead of stopping, leaving the team unaware until Friday. Which structural components must replace live chat presence in an unattended runtime?",
      "options": {
        "A": "Longer prompt preambles, larger model context windows, live user chat logs, and retry loops",
        "B": "Interactive workspace memory storage, account-wide drive connectors, dynamic tone cues, and weekly summaries",
        "C": "A standing spec ending with completion criteria, known-answer examples, designed exits, and a runtime",
        "D": "Automated approval bypassing, live chat clarifications, broad personal tokens, and unscheduled manual triggers"
      },
      "correct": "C",
      "explanation": "Option C succeeds because moving from chat to a schedule transforms four elements: one-off instructions become a written standing spec ending with \"Done when\", personal habit-reading becomes known-answer test examples, live clarification becomes designed exits that stop and notify a named person, and the chat becomes a scheduled runtime loop.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.2 What does a scheduled run start with?",
        "source_file": "033_managing-ai-workers_work-that-runs-without-you_scheduled-and-event-triggered.txt",
        "core_concept": "Scheduled work replaces interactive chat with a standing spec ('Done when'), known-answer test cases, designed human exits, and a runtime."
      },
      "why_incorrect": {
        "A": "Relies on larger context windows and historical user chats rather than designed exits and standing specs.",
        "B": "Adds non-authoritative memory and broad connectors that worsen rather than structure unattended runs.",
        "D": "Drops safeguards and relies on ad-hoc human presence that scheduled runs lack."
      },
      "full_justification": "Option C is correct (A: 14w | B: 13w | C: 14w | D: 13w) because scheduled automation replaces interactive habits with a standing spec, known-answer examples, designed human exits, and a runtime. Options A, B, and D rely on memory, larger windows, or live prompts.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 7,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "033_managing-ai-workers_work-that-runs-without-you_scheduled-and-event-triggered.txt",
      "bloom_level": "Analyze",
      "concept": "Fact 1 (Fresh Start) & Using Case Files for Handoffs Instead of Chat Memory",
      "question": "On Tuesday afternoon, an analyst spots a suspicious bank-change email in an interactive thread and tells the AI assistant to keep that supplier's invoices on hold. Relying on the product's built-in memory feature, she closes the tab. On Thursday morning, the scheduled pre-run worker recommends paying that supplier's open invoice. Why did the scheduled run miss Tuesday's hold?",
      "options": {
        "A": "Product memory expires automatically after forty-eight hours across commercial AI workspace deployments",
        "B": "Scheduled jobs suppress project-level knowledge documents whenever interactive memory toggles stay switched on",
        "C": "Event triggers override clock schedules, forcing Thursday runs to pull older supplier defaults",
        "D": "Unattended runs start fresh without reading interactive chats, requiring explicit case-file handoffs"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Fact 1 requires designing every unattended run to start fresh—it reads zero interactive chat history and cannot depend on product memory for state; ongoing matters must be persisted in a structured State System of Record case file that each new run reads first.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.2 The case file is the handoff (Fact 1)",
        "source_file": "033_managing-ai-workers_work-that-runs-without-you_scheduled-and-event-triggered.txt",
        "core_concept": "Every scheduled run starts fresh with zero chat history and cannot rely on product memory; persist ongoing matter state in a case file."
      },
      "why_incorrect": {
        "A": "Invents a 48-hour expiration rule instead of recognizing chat/memory isolation across fresh scheduled runs.",
        "B": "Falsely claims product memory hides governed knowledge documents.",
        "C": "Confuses event triggers with why a scheduled job failed to read an interactive chat decision."
      },
      "full_justification": "Option D is correct (A: 12w | B: 12w | C: 12w | D: 13w) because fresh scheduled runs do not inherit interactive chat history or product memory, requiring an explicit case-file handoff. Options A, B, and C invent expiration timers or trigger overrides.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 8,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "033_managing-ai-workers_work-that-runs-without-you_scheduled-and-event-triggered.txt",
      "bloom_level": "Evaluate",
      "concept": "Case-File Handoff Rules: Dated Snapshot vs. Live Truth & Runtime Clock",
      "question": "A workflow uses a matter case file so consecutive runs hand off work cleanly. However, designers let the Thursday job skip checking the live accounting register whenever the case file shows \"Approved for payout,\" and they expect adding \"Follow up in 3 days\" inside the case-file note to launch Friday's reminder automatically. Which two case-file boundaries are violated?",
      "options": {
        "A": "Case files record dated status rather than live system truth, and runtimes own schedules",
        "B": "Case files hold standing knowledge concepts, and accounting registers manage proactive employee permissions",
        "C": "Case files verify idempotency keys automatically, and AI models schedule their own timed wakeups",
        "D": "Case files overwrite live ERP balances, and reviewers approve reminders inside chat threads"
      },
      "correct": "A",
      "explanation": "Option A succeeds because three handoff rules govern state records: read first and propose entries at the end; treat the record as the latest known dated state rather than live truth right now (requiring a fresh check against source systems before paying/changing); and keep timers, retries, and reminders in the runtime rather than expecting passive notes to run a clock.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.2 Three rules keep the handoff reliable",
        "source_file": "033_managing-ai-workers_work-that-runs-without-you_scheduled-and-event-triggered.txt",
        "core_concept": "Case files reflect dated snapshots (check live systems before acting), and runtimes—not passive case notes—manage schedules and retries."
      },
      "why_incorrect": {
        "B": "Conflates case-file state with knowledge concepts and permissions.",
        "C": "Attributes action idempotency and clock scheduling to passive state records and LLMs.",
        "D": "Reverses authority by letting notes overwrite ERP data and relying on unlogged chat approvals."
      },
      "full_justification": "Option A is correct (A: 14w | B: 13w | C: 13w | D: 13w) because case files store dated snapshots that require fresh live-system checks while runtimes handle schedules and reminders. Options B, C, and D confuse state records with concepts, clocks, or ERP overrides.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 9,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "033_managing-ai-workers_work-that-runs-without-you_scheduled-and-event-triggered.txt",
      "bloom_level": "Apply",
      "concept": "Facts 2 & 3: Event-Triggered Input Scope & Idempotency Against Double Firing",
      "question": "An event-triggered worker processes each incoming vendor email individually to check for duplicates and insert an intake voucher into the Data System of Record. Because the mail server intermittently retries delivery twice within a second, the worker misses previously logged PDFs and creates two duplicate voucher records. Which fixes address both root causes?",
      "options": {
        "A": "Switch the job to an hourly cron batch and enable chat memory across events",
        "B": "Increase model temperature slightly and inspect raw email timestamps before writing voucher rows",
        "C": "Pass existing received invoices explicitly, serialize runs, and enforce strict action idempotency keys",
        "D": "Store historical invoice receipts in standing instructions and skip logging consecutive vendor arrivals"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Fact 2 explains that an event run sees strictly what it is handed (so duplicate checks must explicitly read the already-received ledger), and Fact 3 explains that triggers can fire twice simultaneously—requiring output-existence checks, serialized execution, and idempotency keys on intended actions so duplicate tickets return the first result without repeating the side effect.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.2 What does an event-triggered run see? (Facts 2 & 3)",
        "source_file": "033_managing-ai-workers_work-that-runs-without-you_scheduled-and-event-triggered.txt",
        "core_concept": "Event runs see only passed inputs (feed prior receipts explicitly) and can double-fire concurrently (serialize runs and protect actions with idempotency keys)."
      },
      "why_incorrect": {
        "A": "Hourly batches without idempotency or prior-receipt input still double-log retried emails and misuse memory.",
        "B": "Temperature adjustments worsen consistency and timestamps fail against same-second concurrent retries.",
        "D": "Misuses standing instructions for transactional history and silently drops legitimate follow-up emails."
      },
      "full_justification": "Option C is correct (A: 14w | B: 13w | C: 12w | D: 13w) because feeding prior receipts solves Fact 2's narrow window while serialized runs plus idempotency keys protect Fact 3's duplicate triggers. Options A, B, and D rely on memory, timestamps, or dropping events.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 10,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "033_managing-ai-workers_work-that-runs-without-you_scheduled-and-event-triggered.txt",
      "bloom_level": "Evaluate",
      "concept": "Facts 4 & 5: Team-Controlled Identity & Detecting Runs That Never Start",
      "question": "A compliance team deploys its daily 6 a.m. sanction-screening job under an analyst's personal login, instructing the worker to send an alert email if a script step crashes. Last month the scheduler stalled completely during an account password reset, yet nobody realized three days of reports were missing. Which design gaps explain both failures?",
      "options": {
        "A": "Interactive approval prompts timed out overnight, requiring faster open-source cron polling intervals",
        "B": "Long-chat condensation stripped the alert instruction, requiring a larger context window model",
        "C": "Event triggers competed with scheduled clock jobs, resetting the analyst's personal credential cache",
        "D": "Personal credentials break during staff changes, and internal error alerts miss non-starting runs"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Fact 4 requires running team workflows under a dedicated team-controlled identity with least-privilege access (avoiding personal scope creep and staff-departure breakage), and Fact 5 emphasizes that silence is not success—because a job that fails to launch emits no internal alert, something external (a named person or monitor checking by a set time) must verify output arrival.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.2 Five facts about runs (Facts 4 & 5)",
        "source_file": "033_managing-ai-workers_work-that-runs-without-you_scheduled-and-event-triggered.txt",
        "core_concept": "Run team jobs under a scoped team-controlled identity, and pair internal error paths with an external arrival check so stalled runs never fail silently."
      },
      "why_incorrect": {
        "A": "Blames approval timeouts and cron polling speed instead of credential ownership and external missing-output detection.",
        "B": "Applies long-chat condensation to fresh scheduled runs.",
        "C": "Invents event-vs-schedule credential collisions instead of addressing personal-login risk and silent launch failures."
      },
      "full_justification": "Option D is correct (A: 12w | B: 12w | C: 12w | D: 14w) because personal credentials tie uptime and permissions to one person while in-run alerts fail when runs never start. Options A, B, and C cite context windows or trigger collisions.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 11,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "034_managing-ai-workers_work-that-runs-without-you_governing-initiative.txt",
      "bloom_level": "Analyze",
      "concept": "Initiative Ladder: Connector Capability vs. Authority Envelope Boundaries",
      "question": "A standing accounts worker runs an email-intake trigger under a manager's broad cloud-drive token. Noticing inconsistent filenames inside the shared invoice archive overnight, the worker proactively renames 180 archived PDFs to tidy the folder—breaking auditors' index links. Under the Initiative Ladder, where did this proactive step cross the boundary?",
      "options": {
        "A": "Initiative stops at recommending unasked cleanups unless the Authority Envelope explicitly permits execution",
        "B": "Standing workers require fresh interactive confirmation before observing disorganized files during overnight hours",
        "C": "Connector tokens override written Authority Envelopes whenever file operations improve team organization",
        "D": "Proactive cleanups must execute directly into production folders to save human review cycles"
      },
      "correct": "A",
      "explanation": "Option A succeeds because proactive initiative follows the four rungs—observe, recommend, draft, execute: it may observe and recommend freely to named people, draft into a drafts place, and execute strictly inside the already-granted Authority Envelope (which initiative widens zero inches, even when underlying connector credentials could write).",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.3 The initiative ladder",
        "source_file": "034_managing-ai-workers_work-that-runs-without-you_governing-initiative.txt",
        "core_concept": "Proactive initiative may observe and recommend freely or draft into drafts, but may execute strictly within the existing Authority Envelope."
      },
      "why_incorrect": {
        "B": "Unnecessarily blocks passive observation and recommendation—the first two rungs are allowed freely.",
        "C": "Reverses governance by treating technical tool permissions as authorization.",
        "D": "Violates both drafts-place isolation and Authority Envelope limits."
      },
      "full_justification": "Option A is correct (A: 14w | B: 13w | C: 13w | D: 13w) because initiative never expands authority beyond the envelope, limiting unapproved folder cleanups to observe/recommend. Options B, C, and D suppress observation or elevate tool access over governance.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 12,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "034_managing-ai-workers_work-that-runs-without-you_governing-initiative.txt",
      "bloom_level": "Apply",
      "concept": "Four Operational Habits Governing Standing Worker Initiative",
      "question": "An operations lead configures a standing worker that monitors shipping discrepancies after midnight when human approvers are offline. To prevent unapproved edits, stalled judgment calls, silent drift, or runaway API bills, the team implements four standing habits. Which package of controls enforces the chapter's four habits?",
      "options": {
        "A": "Grant full write tokens, store approvals in chat memory, skip logs, and retry infinitely",
        "B": "Default to read-only access, design unattended exits, audit logs weekly, and cap spend",
        "C": "Auto-approve pre-cleared folders, bypass exit notes, clear weekly history, and disable spend alerts",
        "D": "Use personal manager logins, escalate to external vendors, archive drafts, and lift rate limits"
      },
      "correct": "B",
      "explanation": "Option B succeeds because the four habits governing proactive standing workers are: (1) default to read-only outside the worker's drafts place, (2) design unattended exits when no human is present to approve (stop that item, log why, notify a named person), (3) have a named person read run history on a set day, and (4) maintain a clear stop switch plus spend cap.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.3 Four habits apply the rule",
        "source_file": "034_managing-ai-workers_work-that-runs-without-you_governing-initiative.txt",
        "core_concept": "Govern standing initiative via read-only defaults, unattended exits, scheduled log reviews, and an explicit pause owner plus cost cap."
      },
      "why_incorrect": {
        "A": "Grants unrestricted write power, misuses memory for authority, skips auditing, and causes unbounded retries.",
        "C": "Removes unattended exit visibility, deletes run audits, and drops budget protections.",
        "D": "Ties runtime to personal logins and removes cost/rate guardrails."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 13w | D: 13w) because read-only defaults, unattended exits, scheduled run-history reviews, and spend/stop controls enforce all four initiative habits. Options A, C, and D strip those exact guardrails.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 13,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "035_managing-ai-workers_work-that-runs-without-you_explaining-value-and-limits.txt",
      "bloom_level": "Evaluate",
      "concept": "Explaining Automated Work to Stakeholders Without Overselling or Underselling",
      "question": "A manager briefs non-technical executives on a newly scheduled billing-review job. Telling executives \"the AI handles billing by itself now\" leads the controller to stop reviewing final payouts. When corrected, an analyst suggests saying \"it prepares rough drafts\" without explaining what it already verifies, prompting executives to redo the whole checklist manually. Why do both framings fail?",
      "options": {
        "A": "Non-technical executives require technical model specs and system logs before trusting recurring workflows",
        "B": "Stakeholder briefings are mandated legally by AI platform contracts before production schedules activate",
        "C": "Accurate wording reduces token fees on vendor schedules while speeding up cloud execution",
        "D": "Overselling erases human gates while underselling causes duplicated effort instead of clear boundaries"
      },
      "correct": "D",
      "explanation": "Option D succeeds because avoiding \"by itself\" / \"hands-free\" prevents stakeholders from dropping essential human checks, while avoiding \"just drafts\" prevents leaders from making staff repeat verified rule checks manually; stakeholders need clear, plain statements of schedule, inputs, off-limits acts, named human reviewers, missed-run checks, measured gains, and concrete limits.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.4 Which words should you avoid? & How do you state its limits?",
        "source_file": "035_managing-ai-workers_work-that-runs-without-you_explaining-value-and-limits.txt",
        "core_concept": "Never oversell ('by itself' deletes human gates) or undersell ('rough drafts' triggers duplicate manual rework); name exact gates, measured value, and limits."
      },
      "why_incorrect": {
        "A": "Contrary to plain-language guidance—non-technical stakeholders need clear roles and limits rather than technical jargon.",
        "B": "Fabricates vendor legal mandates instead of operational clarity.",
        "C": "Links stakeholder communication phrasing falsely to token pricing and execution latency."
      },
      "full_justification": "Option D is correct (A: 13w | B: 13w | C: 13w | D: 14w) because 'by itself' encourages dropping human reviews while vague 'rough drafts' triggers redundant manual checking. Options A, B, and C cite jargon, vendor contracts, or token billing.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 14,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "035_managing-ai-workers_work-that-runs-without-you_explaining-value-and-limits.txt",
      "bloom_level": "Apply",
      "concept": "Seven-Part Handover Package for Transferring Workflow Ownership",
      "question": "Before moving to a new role, an operations analyst transfers a Monday purchase-order reconciliation job to a colleague. She documents the new owner's name, links where instructions and knowledge live, lists inputs/outputs, names every human check, attaches the knowledge refresh log, and notes how to detect silent failures. What final operational handover step makes the transfer reliable?",
      "options": {
        "A": "Moving execution to a team-controlled account and watching one live run together first",
        "B": "Copying the outgoing analyst's personal API credentials into a shared password vault permanently",
        "C": "Clearing saved knowledge concepts so the incoming owner learns boundaries from fresh failures",
        "D": "Switching off scheduled triggers for two months until the new owner memorizes prompts"
      },
      "correct": "A",
      "explanation": "Option A succeeds because a durable handover provides seven written items plus operational transfer: moving the run under an account the team controls (Fact 4) and watching one live run together before completing the transition.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.4 What does the next owner need?",
        "source_file": "035_managing-ai-workers_work-that-runs-without-you_explaining-value-and-limits.txt",
        "core_concept": "Complete the 7-part workflow handover by shifting execution to a team-controlled account and observing one live run together."
      },
      "why_incorrect": {
        "B": "Violates team-identity rules by keeping personal credentials active after role departure.",
        "C": "Destroys governed knowledge bases instead of preserving institutional rules.",
        "D": "Abandons a working automated schedule rather than verifying continuity together."
      },
      "full_justification": "Option A is correct (A: 13w | B: 13w | C: 13w | D: 13w) because durable ownership transfer pairs team-controlled credentials with watching one live run together. Options B, C, and D retain personal tokens, wipe knowledge, or halt operations.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 15,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "036_managing-ai-workers_work-that-runs-without-you_both-ai-vendors.txt",
      "bloom_level": "Analyze",
      "concept": "Vendor Scheduling Realities: Local Sleep Limits, Approval Modes & Undoing External Edits",
      "question": "An operations coordinator sets up a Claude scheduled task that inspects a local desktop folder at 6 a.m., selects the auto-approve execution mode so unattended runs will not pause, and assumes she can cleanly revert connected-app edits simply by deleting an autonomous cloud worker later. Which two platform behaviors break her assumptions?",
      "options": {
        "A": "Local tasks run while computers sleep, and auto-approve mode removes deletion permission prompts",
        "B": "Local-folder tasks require an awake open app, and worker deletion keeps app changes",
        "C": "Scheduled tasks automatically run under team service accounts, and manual approvals disable pausing",
        "D": "Email triggers start Claude chat schedules automatically, while temporary chats retain background edits"
      },
      "correct": "B",
      "explanation": "Option B succeeds because local-folder Claude Desktop scheduled tasks execute strictly while the computer is awake and the desktop app is open (plus permanent deletion still requires permission, and manual approval is recommended for modifying/sending tasks), while on cloud autonomous workers, deleting the worker does not undo changes it already wrote inside connected apps.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.5 Claude Desktop schedule limits & Product reference (ChatGPT dot)",
        "source_file": "036_managing-ai-workers_work-that-runs-without-you_both-ai-vendors.txt",
        "core_concept": "Local desktop schedules pause when asleep/closed; choose manual approval on edits/sends; deleting a cloud worker never rolls back committed external app edits."
      },
      "why_incorrect": {
        "A": "Reverses both behaviors—desktop tasks fail when asleep and permanent deletion still prompts.",
        "C": "Assumes undocumented service-account defaults and misstates how Pause works.",
        "D": "Invents email triggers for Claude chat schedules and misdescribes temporary chat persistence."
      },
      "full_justification": "Option B is correct (A: 13w | B: 13w | C: 13w | D: 13w) because local-folder schedules require an awake machine and open app, and deleting a cloud worker leaves prior external writes intact. Options A, C, and D reverse sleep, identity, and email-trigger behaviors.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 16,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "037_managing-ai-workers_work-that-runs-without-you_shared-room.txt",
      "bloom_level": "Analyze",
      "concept": "Principal vs. Channel Asker, Clashing Requests & Invalid Chat Approvals",
      "question": "In a shared finance channel, written Role Contract rows authorize a clerk to request vendor-reply drafts (subject to the office manager's review), restrict invoice holds strictly to the office manager, and require the controller to log payment approvals inside the accounting system. When the clerk asks to release a held invoice and the controller replies \"approved, go ahead\" in chat, what must the worker do?",
      "options": {
        "A": "Follow the controller's latest chat message because he owns the worker's Authority Envelope",
        "B": "Release the held invoice provisionally while tagging the office manager for post-payment confirmation",
        "C": "Keep the narrower hold rule, flag the clash, and reject unlogged chat approvals",
        "D": "Ask the clerk and controller to vote inside the thread before updating accounting"
      },
      "correct": "C",
      "explanation": "Option C succeeds because a shared channel changes who may ask, not who owns the worker or its written rules: channel messages can narrow authority, not widen it; when requests clash, the worker holds the narrower option, states the conflict, and names the rule owner; and a controller's chat reply cannot count as a policy-valid approval when rules require logging in from his accounting login.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.6 Who may ask for what & When requests clash",
        "source_file": "037_managing-ai-workers_work-that-runs-without-you_shared-room.txt",
        "core_concept": "In shared channels, written Role Contract rows govern: follow the narrower rule on clashes, name the responsible person, and ignore chat-only approvals outside the authorized login."
      },
      "why_incorrect": {
        "A": "Treats an informal chat reply from the principal as bypassing written system-login approval controls.",
        "B": "Executes an unauthorized hold release before the designated owner signs off.",
        "D": "Turns written governance policies into an ad-hoc channel vote."
      },
      "full_justification": "Option C is correct (A: 13w | B: 13w | C: 13w | D: 13w) because written governance overrides informal channel approvals and resolves clashes toward the narrower, rule-compliant action. Options A, B, and D honor chat authority or bypass policy.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 17,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "037_managing-ai-workers_work-that-runs-without-you_shared-room.txt",
      "bloom_level": "Evaluate",
      "concept": "Team Channel as Audience (Not Drafts Place) & Downstream Work Reviews",
      "question": "At 7 a.m., an automated review worker posts an unverified pre-run payment list straight into a busy operations Slack channel instead of a drafts folder. A junior clerk immediately asks the worker in that thread to draft supplier remittance emails from the post, and the lead later adjusts one hold figure in the source file without noting the revision in the thread. Which safeguards were broken?",
      "options": {
        "A": "Channels are audiences requiring prior review, derived drafts need review, and revisions need thread notices",
        "B": "Automated schedules must block thread replies entirely so junior team members stick to direct messages",
        "C": "Posted channel notes act as live accounting registers, removing any need for downstream email reviews",
        "D": "Unverified drafts may populate shared channels provided source files refresh automatically every Friday morning"
      },
      "correct": "A",
      "explanation": "Option A succeeds because everyone in a channel sees what is posted immediately (making the channel an audience, not a drafts folder—anything actionable gets reviewed before posting), any new draft built from that reviewed post requires its own Review Contract check, and source updates after posting must be announced in the thread so downstream actors do not build on stale figures.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.6 Who checks work built on what it posts?",
        "source_file": "037_managing-ai-workers_work-that-runs-without-you_shared-room.txt",
        "core_concept": "Channels are live audiences—review before posting there, review derived work separately, and announce any later corrections in the thread."
      },
      "why_incorrect": {
        "B": "Breaks team collaboration instead of enforcing pre-post review and separate review of derived drafts.",
        "C": "Mistakes a static channel post for an authoritative accounting ledger and skips email checks.",
        "D": "Allows unreviewed drafts into a public team room where teammates can act on errors."
      },
      "full_justification": "Option A is correct (A: 15w | B: 14w | C: 14w | D: 14w) because shared channels require pre-post review, independent review of derived deliverables, and explicit thread notices upon revision. Options B, C, and D isolate threads or treat channel posts as live records.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 18,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "038_managing-ai-workers_work-that-runs-without-you_one-deliverable.txt",
      "bloom_level": "Evaluate",
      "concept": "Deliverable Stages: Two Checks Per Stage & Preserving 'Not Known' Gaps",
      "question": "Preparing a one-page early-payment discount plan for leadership, an analyst confirms the AI cited a real, accurately quoted study showing 80% support—though the study polled university students rather than wholesale suppliers. She validates code-generated savings totals by re-running the exact same Python script, and drops an unverified vendor segment to keep the recommendation decisive. Identify the methodological flaws.",
      "options": {
        "A": "Using Python code instead of manual spreadsheet formulas, and writing one page instead of slides",
        "B": "Validating studies before Stage 3 analysis, and failing to run a scheduled agent loop",
        "C": "Wrong-population evidence, identical-script self-verification, and hiding unresolved policy gaps instead of writing not known",
        "D": "Consulting leadership during Stage 1 requirements, and attaching raw annual invoices to code tools"
      },
      "correct": "C",
      "explanation": "Option C succeeds because every deliverable stage requires two checks—(1) Is it right? (recompute code totals using a DIFFERENT method because repeating the same script repeats the same bug) and (2) Does it answer the agreed question? (real survey figures polling the wrong population fail relevance)—and unresolved gaps must explicitly read \"not known\" throughout rather than being silently omitted or guessed.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.7 Two checks at every stage",
        "source_file": "038_managing-ai-workers_work-that-runs-without-you_one-deliverable.txt",
        "core_concept": "Verify both accuracy (independent recomputation, verified source text) and question-fit (population/units); preserve unverified gaps explicitly as 'not known'."
      },
      "why_incorrect": {
        "A": "Rejects code execution (which Stage 3 intentionally uses) and blames format length.",
        "B": "Stages naturally progress Research then Analysis, and one-off deliverables should not become scheduled agent loops.",
        "D": "Stage 1 properly locks requirements with leadership, and uploading raw data to code tools is standard Stage 3 practice."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 14w | D: 14w) because wrong-population citations fail question-fit, re-running identical code fails independent recomputation, and hidden gaps violate 'not known' discipline. Options A, B, and D fault valid steps.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 19,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "038_managing-ai-workers_work-that-runs-without-you_one-deliverable.txt",
      "bloom_level": "Apply",
      "concept": "Stage 4 Synthesis: Designing an Actionable Executive Plan",
      "question": "After passing Requirements, Research, and Analysis checks, an operations lead compiles a Stage 4 synthesis brief so a director can approve or reject supplier discount outreach immediately without scheduling follow-up clarification meetings. Which document structure delivers an actionable decision brief?",
      "options": {
        "A": "Present raw code logs upfront, place recommendations last, and soften uncertainties into optimistic ranges",
        "B": "Lead with the decision, give actions owners, dates, costs, risks, and close with unknowns",
        "C": "Summarize broad industry history first, group actions by department broadly, and omit unverified items",
        "D": "Provide multiple open-ended scenarios evenly so leadership designs action timelines and owners later"
      },
      "correct": "B",
      "explanation": "Option B succeeds because an actionable Stage 4 plan lets someone start tomorrow without asking questions: it opens with the exact decision asked for, assigns every action an owner, date, cost, and risk, and closes explicitly with what remains unverified (often pointing to a small pilot test first).",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "9.7 A plan someone can act on",
        "source_file": "038_managing-ai-workers_work-that-runs-without-you_one-deliverable.txt",
        "core_concept": "Lead with the requested decision, attach owner/date/cost/risk to each action, and close explicitly with what remains 'not known'."
      },
      "why_incorrect": {
        "A": "Buries the executive decision behind raw outputs and replaces 'not known' with fabricated ranges.",
        "C": "Wastes upfront space on background narrative and deletes critical uncertainty disclosures.",
        "D": "Produces a passive brainstorming memo instead of an immediately executable plan."
      },
      "full_justification": "Option B is correct (A: 14w | B: 15w | C: 14w | D: 14w) because an actionable plan leads with the decision, gives concrete action metadata, and preserves explicit unknowns. Options A, C, and D bury decisions, drop gaps, or defer execution planning.",
      "category": "Work That Runs Without You"
    },
    {
      "id": 20,
      "chapter": "Managing AI Workers",
      "chapterId": 25,
      "section": "Work That Runs Without You",
      "sourceFile": "039_managing-ai-workers_work-that-runs-without-you_lab.txt",
      "bloom_level": "Analyze",
      "concept": "Certification Scope: Native Repeatable Workflows vs. Developer Escalation",
      "question": "On a vendor certification exam, a specialist evaluates two team needs: (1) a repeatable monthly compliance checklist shared across colleagues with consistent outputs, and (2) a mission-critical customer portal requiring strict continuous uptime, live ERP integration, and production security guarantees. Which architectural choices match the exam's expectations?",
      "options": {
        "A": "Schedule both tasks in open-source frameworks, bypassing native workspace Projects to increase script control",
        "B": "Deploy standing cron agents for the checklist, while managing production ERP security inside team chat",
        "C": "Run both workflows inside a single shared Project backed by interactive memory and manual prompting",
        "D": "Build the checklist using Project, Skills, connectors, and hand the production portal to developers"
      },
      "correct": "D",
      "explanation": "Option D succeeds because vendor certification scope expects repeatable workflows to use native platform features (Projects, Skills, connectors, code-executed steps, marked by the four delegation criteria and handed to a colleague owner—leaving out open-source schedulers or SSoR terminology), while systems demanding continuous uptime, security guarantees, or cross-system production integration leave associate scope and pass to developers or architects.",
      "source_reference": {
        "chapter": "Part II (9): Work That Runs Without You",
        "sub_section": "Lab 9 Exam notes (D-072 & D-078)",
        "source_file": "039_managing-ai-workers_work-that-runs-without-you_lab.txt",
        "core_concept": "Use native Project + Skills + connectors + code steps for repeatable workflows (avoid open-source schedulers); escalate production uptime/security/ERP apps to developers or architects."
      },
      "why_incorrect": {
        "A": "Selects open-source tooling outside vendor certification expectations and bypasses native Projects.",
        "B": "Relies on standing scheduled-worker architecture not in the exam guide and mishandles production security.",
        "C": "Fails to escalate production uptime/security/integration engineering out of associate scope."
      },
      "full_justification": "Option D is correct (A: 14w | B: 14w | C: 14w | D: 14w) because certification scope pairs native Project/Skills/connector workflows for colleague checklists with developer/architect escalation for production systems. Options A, B, and C pick open-source tools or keep production engineering in associate chat.",
      "category": "Work That Runs Without You"
    }
  ]
};
