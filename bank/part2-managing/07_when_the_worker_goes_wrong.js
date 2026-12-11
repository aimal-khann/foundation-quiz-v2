// Part II. Managing AI Workers — Chapter 11: When the Worker Goes Wrong
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["07_when_the_worker_goes_wrong"] = {
  "sectionId": "07_when_the_worker_goes_wrong",
  "chapterId": 27,
  "chapterTitle": "Managing AI Workers",
  "title": "When the Worker Goes Wrong",
  "totalQuestions": 20,
  "questions": [
    {
      "id": 1,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "051_managing-ai-workers_when-the-worker-goes-wrong_stop-first.txt",
      "bloom_level": "Apply",
      "concept": "Six-Step Incident Response Sequence vs. Premature Prompt or Model Changes",
      "question": "After an automated weekly finance job queues erroneous payouts and skips duplicate checks, a controller immediately demands upgrading to the most expensive model tier and rewriting every prompt from scratch. Meanwhile, unverified transactions remain sitting in the outgoing payout queue. Which response sequence must operators follow first?",
      "options": {
        "A": "Pause jobs, inspect records, contain harms, diagnose cause, verify targets, then resume with approvals",
        "B": "Upgrade the model tier immediately, rewrite every prompt cleanly, and trigger fresh test batches",
        "C": "Delete erroneous output files immediately, rotate workspace logins, and monitor tomorrow's automated schedule",
        "D": "Keep scheduled jobs running in background mode while analysts rewrite instructions inside shared chat"
      },
      "correct": "A",
      "explanation": "Option A succeeds because troubleshooting an automated run that produced wrong work starts with six ordered steps: (1) stop/pause recurring runs, (2) inspect task records before deciding causes, (3) contain harms (hold queued payments, revert unneeded write/send access), (4) correct the diagnosed cause, (5) verify every affected message, file, and record, and (6) resume with approvals after owner verification—never wiping evidence or upgrading models blindly.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.1 Stop, then read",
        "source_file": "051_managing-ai-workers_when-the-worker-goes-wrong_stop-first.txt",
        "core_concept": "Follow the 6-step order: stop/pause, read the record, contain harm and excess access, fix the cause, verify affected targets, and resume with approvals."
      },
      "why_incorrect": {
        "B": "Destroys working brief sections and misses non-model causes like inputs, permissions, or usage caps.",
        "C": "Erases diagnostic artifacts without pausing active triggers or holding queued harms.",
        "D": "Lets broken recurring jobs continue producing harm while instructions mutate mid-flight."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 13w | D: 14w) because operators pause jobs, read task records, contain queued harms, diagnose root causes, verify affected targets, and resume carefully. Options B, C, and D alter models prematurely or let broken triggers run.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 2,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "051_managing-ai-workers_when-the-worker-goes-wrong_stop-first.txt",
      "bloom_level": "Analyze",
      "concept": "Separating Data-Exposure First-Hour Protocol From Faulty-Job Debugging",
      "question": "A weekly compliance pipeline fails in two separate ways over two days: Wednesday's run outputs a blank summary due to a broken spreadsheet link, and Friday's run transmits unredacted contractor tax IDs to an unauthorized external web service. Which operational response rule prioritizes Friday's event ahead of ordinary job debugging?",
      "options": {
        "A": "Run five-cause cheapest-first triage on Friday's brief before alerting data or incident owners",
        "B": "Execute first-hour exposure containment and owner reporting ahead of standard job debugging steps",
        "C": "Delete Friday's session history immediately before recording timestamps, routes, or affected records",
        "D": "Wait for parallel baseline verification cycles across both incidents before escalating Friday's leak"
      },
      "correct": "B",
      "explanation": "Option B succeeds because the six-step debugging sequence applies when a run did its work wrong, whereas whenever sensitive data enters an unauthorized route, the first-hour exposure protocol comes first—halt further spread, record exact facts, report promptly to the incident owner, and follow owner deletion/notification decisions.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.1 Stop, then read (Boundary with 10.5)",
        "source_file": "051_managing-ai-workers_when-the-worker-goes-wrong_stop-first.txt",
        "core_concept": "When data leaks into an unapproved route, run the first-hour containment and owner-reporting protocol before normal job troubleshooting."
      },
      "why_incorrect": {
        "A": "Delays legal and contractual incident reporting while troubleshooting prompts.",
        "C": "Destroys critical forensic evidence needed by the incident owner.",
        "D": "Defers urgent data-exposure containment for multi-week workflow benchmarking."
      },
      "full_justification": "Option B is correct (A: 14w | B: 13w | C: 13w | D: 13w) because unauthorized data exposure triggers immediate first-hour containment and incident-owner reporting before job debugging. Options A, C, and D delay reporting or erase forensic logs.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 3,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "051_managing-ai-workers_when-the-worker-goes-wrong_stop-first.txt",
      "bloom_level": "Evaluate",
      "concept": "Run Evidence vs. Outcome Evidence & Verifying Connected Systems",
      "question": "A morning scheduler displays status \"Completed,\" and its session task log reads \"Drafted and sent five vendor notices; next step will update tracking spreadsheet.\" However, vendors report receiving zero emails. Distinguishing run evidence from outcome evidence, what did the logs actually verify and where must the owner check?",
      "options": {
        "A": "Task logs prove email delivery succeeded unless mail servers issue bounce alerts back",
        "B": "Completed status confirms both workflow execution and Review Contract compliance across connected apps",
        "C": "Scheduler status and logs prove mechanism execution, requiring target verification inside connected systems",
        "D": "Final progress updates describing next steps count as verified completion for tracking updates"
      },
      "correct": "C",
      "explanation": "Option C succeeds because a scheduler completion status, the worker's task record, and a closing progress update claiming what it will do next are strictly run evidence (reporting that the mechanism executed), whereas outcome evidence requires the job owner to inspect the actual connected destinations (Sent folder, tracking sheets) against the Review Contract.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.1 A record and a finished run are both reports",
        "source_file": "051_managing-ai-workers_when-the-worker-goes-wrong_stop-first.txt",
        "core_concept": "Task records, finished runs, and 'will do next' updates are run evidence; prove outcome evidence directly inside connected destination systems."
      },
      "why_incorrect": {
        "A": "Mistakes the worker's self-reported log entry for external SMTP/Sent-folder confirmation.",
        "B": "Conflates mechanism execution status with owner-verified quality and destination delivery.",
        "D": "Accepts an unexecuted 'will update next' statement as finished outcome evidence."
      },
      "full_justification": "Option C is correct (A: 13w | B: 13w | C: 13w | D: 13w) because logs and scheduler states show run execution rather than verified destination outcomes inside connected apps. Options A, B, and D treat reports or intent updates as proof.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 4,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "051_managing-ai-workers_when-the-worker-goes-wrong_stop-first.txt",
      "bloom_level": "Apply",
      "concept": "Designing Success Signals, Unique Message-ID Reconciliation & Fail-Loud Input Checks",
      "question": "An automated invoice-screening trigger stays quiet whenever zero duplicates appear. On a busy Tuesday receiving nine emails, zero alerts post—leaving staff assuming nine clean checks ran, when in reality one email ran twice, one was skipped, and Thursday's batch silently read an outdated file. Which success-signal rules prevent these blind spots?",
      "options": {
        "A": "Post alerts strictly on errors, summarize counts weekly, and suppress missing-file warnings silently",
        "B": "Check raw daily run totals against inbox size, omitting input names to shorten notes",
        "C": "Rely on clean exit codes from the scheduler rather than emitting affirmative messages",
        "D": "Emit affirmative run signals, print input names/dates upfront, fail loudly, and match message IDs"
      },
      "correct": "D",
      "explanation": "Option D succeeds because reliable success signals enforce three rules: (1) say something every run (silence is not success unless an external check confirms arrival; reconcile event runs by unique message ID rather than count, since two runs on one email plus one missed email produce identical counts), (2) state the exact input name and latest entry date on line one, and (3) fail loudly when inputs are missing, stale, or unusually small.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.1 Make every job say what it checked",
        "source_file": "051_managing-ai-workers_when-the-worker-goes-wrong_stop-first.txt",
        "core_concept": "Emit explicit per-run success signals, print input identifiers/dates upfront, fail loudly on anomalies, and reconcile event triggers by unique message ID."
      },
      "why_incorrect": {
        "A": "Hides non-starting runs behind silence and drops input anomaly detection.",
        "B": "Misses double-processed vs. skipped emails (same total count) and hides stale filenames.",
        "C": "Relies on scheduler run evidence without affirmative outcome signals."
      },
      "full_justification": "Option D is correct (A: 13w | B: 14w | C: 13w | D: 14w) because affirmative outputs, first-line input metadata, fail-loud checks, and unique message-ID matching catch silent drops and file mismatches. Options A, B, and C rely on silence or raw totals.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 5,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "051_managing-ai-workers_when-the-worker-goes-wrong_stop-first.txt",
      "bloom_level": "Apply",
      "concept": "Safely Restarting Partially Completed Runs (Idempotent vs. Additive Actions)",
      "question": "A mid-run usage limit interrupts a 10-step vendor batch after completing two report file overwrites and inserting two new payout rows in an ERP queue. Rather than starting a blind chat continuation, how must the owner safely resume the interrupted batch?",
      "options": {
        "A": "Inspect target systems directly, list completed writes, and restart from inputs skipping completed additions",
        "B": "Send a brief continuation prompt inside the interrupted thread trusting the model's progress summary",
        "C": "Re-run the full 10-step batch blindly from start so missing report sections regenerate cleanly",
        "D": "Skip checking the ERP queue because file overwrites and queue insertions safely repeat identically"
      },
      "correct": "A",
      "explanation": "Option A succeeds because a stopped run's own record is still a report—you must inspect actual destination folders and queues, build a list of already-completed outputs, and restart from original inputs (not the chat transcript) while telling the worker to skip items already completed; rewriting report files is idempotent, whereas queue rows, emails, or payments are additive and duplicate if re-run blindly.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.1 Before you restart a run that stopped",
        "source_file": "051_managing-ai-workers_when-the-worker-goes-wrong_stop-first.txt",
        "core_concept": "Inspect destination systems before restarting interrupted runs; restart from raw inputs and skip additive side effects already present."
      },
      "why_incorrect": {
        "B": "Relies on conversational state and the model's unverified self-report rather than target state.",
        "C": "Re-inserts additive ERP payout rows that already executed prior to the interruption.",
        "D": "Confuses idempotent file overwrites with additive queue/payment insertions."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 14w | D: 14w) because inspecting destination queues/files and restarting from inputs while skipping completed additive rows prevents duplicate side effects. Options B, C, and D duplicate queue rows or trust self-reports.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 6,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "052_managing-ai-workers_when-the-worker-goes-wrong_where-a-failure-lives.txt",
      "bloom_level": "Analyze",
      "concept": "Cheapest-First Five-Cause Triage & Non-Proof Negative Checks",
      "question": "A Thursday summary job ran cleanly for two months before suddenly printing \"Zero items due\" despite 30 open obligations. Quick prompt inspection reveals zero changes to instructions. Following cheapest-first five-cause triage (Brief, Inputs, Tools/Permissions, Capacity, Task Fit), where should investigators look next, and why does a clean brief check stay inconclusive?",
      "options": {
        "A": "Switch to a larger reasoning model immediately since prompt clarity already passed inspection",
        "B": "Declare the workflow infeasible under Task Fit before auditing connected files or permissions",
        "C": "Inspect the named input's file name and date; clean checks reduce rather than eliminate",
        "D": "Stop investigating brief wording permanently once initial skim inspection identifies zero missing rules"
      },
      "correct": "C",
      "explanation": "Option C succeeds because symptoms saying \"it used to work\" point straight to Inputs (open the exact source file listed in the task record to inspect its name and entry date—for instance, catching a closed prior-year file), and cheapest-first checks save costly model/task changes for last; additionally, a negative check makes a cause less likely without proving it impossible, because multi-cause failures still involve brief gaps.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.2 Five causes, cheapest first",
        "source_file": "052_managing-ai-workers_when-the-worker-goes-wrong_where-a-failure-lives.txt",
        "core_concept": "'It used to work' points to Inputs; run cheap checks in order (Brief, Inputs, Tools/Permissions, Capacity, Task Fit) without treating a clean check as proof."
      },
      "why_incorrect": {
        "A": "Jumps straight to expensive capacity changes before performing a one-minute file-name/date check.",
        "B": "Uses Task Fit first when it belongs last after cheaper causes look unlikely.",
        "D": "Treats an initial clean brief skim as proof, missing stacked multi-cause defects."
      },
      "full_justification": "Option C is correct (A: 13w | B: 13w | C: 14w | D: 13w) because 'used to work' points to checking input files/dates cheaply first while remembering negative checks do not guarantee single-cause isolation. Options A, B, and D jump to expensive model or task-fit conclusions.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 7,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "052_managing-ai-workers_when-the-worker-goes-wrong_where-a-failure-lives.txt",
      "bloom_level": "Analyze",
      "concept": "Uncovering Stacked Second Causes & Missed Human Review Gates",
      "question": "Investigating Tuesday's missed duplicate check, an analyst finds \"Not started: usage limit reached\" in the scheduler log. Satisfied, she switches plans—yet the next run lets a resent invoice numbered `7781-R` slip through as brand new, and Friday's bad summary had also passed human sign-off unread. Which two diagnostic habits were missed?",
      "options": {
        "A": "Replacing scheduled jobs with manual chats, and ignoring missing attachments in brief design",
        "B": "Checking beyond the first found cause for brief gaps, and auditing skipped human checks",
        "C": "Raising usage caps indefinitely, and dropping Review Contracts once initial scheduler errors clear",
        "D": "Renaming numeric invoice files manually, and eliminating human pre-send inspections on rush days"
      },
      "correct": "B",
      "explanation": "Option B succeeds because failures frequently hold two stacked causes—fixing Capacity uncovered a missing brief rule for invoice suffixes like `-R`—and errors reaching external recipients also reflect failures of the final 10 percent, requiring operators to verify which Review Contract check a human reviewer skipped (like verifying line one's register date or opening attachments).",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.2 The four records",
        "source_file": "052_managing-ai-workers_when-the-worker-goes-wrong_where-a-failure-lives.txt",
        "core_concept": "Keep investigating past the first cause (multiple causes often coexist), and ask which Review Contract human check was skipped."
      },
      "why_incorrect": {
        "A": "Abandons scheduled automation rather than diagnosing stacked brief and review flaws.",
        "C": "Relies on spending alone while removing human Review Contract protections.",
        "D": "Adds manual renaming toil while removing human verification safeguards."
      },
      "full_justification": "Option B is correct (A: 13w | B: 14w | C: 13w | D: 13w) because single failures often hide a second brief/setup cause alongside a skipped Review Contract check. Options A, C, and D drop schedules or remove human reviews.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 8,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "052_managing-ai-workers_when-the-worker-goes-wrong_where-a-failure-lives.txt",
      "bloom_level": "Evaluate",
      "concept": "Shared Allowance Pools, Agentic Cost Multipliers & Recurring-Job Account Budgeting",
      "question": "On a fixed-allowance seat, an analyst runs a multi-hour year-end statement reconciliation inside the same account hosting the team's daily scheduled checks. Next morning, every scheduled run stalls at the weekly pool limit. An operations lead proposes either moving daily runs to a personal account or buying overflow credits without isolating the pool. Why is both advice flawed?",
      "options": {
        "A": "Scheduled runs draw from separate unlimited backend pools immune to multi-hour manual sessions",
        "B": "Agentic workflows cost fewer tokens than simple chat turns, making account pooling harmless",
        "C": "Personal free accounts give stronger priority queues, and overflow credits rewrite flawed briefs",
        "D": "Agentic tasks drain shared pools, personal runs create shadow AI, and budgets separate workloads"
      },
      "correct": "D",
      "explanation": "Option D succeeds because agentic tasks plan, search, and read multiple files (consuming far more of shared five-hour and weekly pools than ordinary chat), moving company work to an unapproved personal account violates governance as shadow AI, and paying for overflow is purely a temporary cost choice—durable reliability requires placing recurring jobs on a dedicated, budget-planned account and writing clear first-pass briefs so rework does not triple spend.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.2 How does a usage limit stop a recurring job?",
        "source_file": "052_managing-ai-workers_when-the-worker-goes-wrong_where-a-failure-lives.txt",
        "core_concept": "Keep recurring agentic jobs on dedicated budgeted accounts (not shared personal pools or shadow AI); overflow payments buy capacity without fixing setup causes."
      },
      "why_incorrect": {
        "A": "False on shared allowance plans—manual work and recurring jobs draw from one shared pool.",
        "B": "Reverses reality—multi-step agentic tasks consume significantly more allowance than single chats.",
        "C": "Endorses shadow AI personal accounts and falsely claims overflow spend fixes brief defects."
      },
      "full_justification": "Option D is correct (A: 13w | B: 13w | C: 14w | D: 15w) because shared pools let heavy sessions starve recurring agentic work while personal logins create shadow AI, requiring dedicated budgeted accounts. Options A, B, and C deny shared pools or promote shadow AI.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 9,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "052_managing-ai-workers_when-the-worker-goes-wrong_where-a-failure-lives.txt",
      "bloom_level": "Apply",
      "concept": "Distinguishing Wrong Feature (Capacity) From Unattainable Precision (Task Fit)",
      "question": "Compare two persistent defects in a finance workspace: (1) early-pay discount amounts come out off by `$0.40` to `$41.30` even when correct invoice figures and percentages are read, because totals are summed in prose; and (2) leadership keeps demanding a single exact dollar figure for next year's unpredictable market currency swings despite exhaustive prompt edits. How should each be resolved?",
      "options": {
        "A": "Route discount math through code or spreadsheets, and reshape forecasts into bounded assumption ranges",
        "B": "Upgrade prompt adjectives for prose addition, and switch models until currency forecasts hit exactness",
        "C": "Use narrative chat math for speed, and freeze supplier discounts under fixed placeholder formulas",
        "D": "Disable code execution tools to curb drift, and gather broader web forecasts for exactness"
      },
      "correct": "A",
      "explanation": "Option A succeeds because repeating identical arithmetic errors signals the wrong feature (Capacity)—running calculations in Python code or a spreadsheet immediately tests and fixes prose arithmetic; conversely, when something stays wrong regardless of prompt edits (Task Fit), reshape the deliverable into a bounded range stating explicit assumptions rather than pretending exactness.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.2 When is the cause the wrong feature, or task fit?",
        "source_file": "052_managing-ai-workers_when-the-worker-goes-wrong_where-a-failure-lives.txt",
        "core_concept": "Fix repeated arithmetic errors by switching to code/spreadsheet execution (wrong feature); fix impossible precision asks by reshaping the task to bounded assumption ranges (task fit)."
      },
      "why_incorrect": {
        "B": "Expects phrasing tweaks or model swaps to fix narrative math and impossible future forecasts.",
        "C": "Keeps unreliable prose addition and fabricates rigid constants.",
        "D": "Turns off deterministic computation and still chases impossible exact point forecasts."
      },
      "full_justification": "Option A is correct (A: 15w | B: 14w | C: 13w | D: 14w) because deterministic code fixes wrong-feature arithmetic errors while assumption-backed ranges solve unattainable exactness under Task Fit. Options B, C, and D keep prose math or demand impossible forecasts.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 10,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "052_managing-ai-workers_when-the-worker-goes-wrong_where-a-failure-lives.txt",
      "bloom_level": "Analyze",
      "concept": "Diagnosing Project Drift Across Instructions, Knowledge, Skills & Memory",
      "question": "A proposal-writing project worked consistently for months before exhibiting three simultaneous shifts even though nobody touched Project Instructions: drafts abruptly follow unfamiliar section sequences, quote last year's retired pricing table, and inject facts from a completely unrelated client's earlier deal. Which project layers explain each symptom?",
      "options": {
        "A": "Foundation model capability degradation across section ordering, pricing retrieval, and temporary client caching",
        "B": "Broken drive connectors causing layout drift, plus permission widening inside organization workspace instructions",
        "C": "Skill version for sequence, stale Knowledge for prices, and saved Memory for client leaks",
        "D": "Task Fit limitations on pricing formatting, paired with missing usage credits on multi-client threads"
      },
      "correct": "C",
      "explanation": "Option C succeeds because output drift maps cleanly across four project layers: changed task steps or layout point to an updated Skill version; outdated facts/prices point to a stale Knowledge file left in the project; and bleed-through from another customer's deal points to saved Memory entries that must be deleted (plus checking project memory isolation) before re-running and comparing against pre-drift drafts.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.2 When a setup that worked starts to drift",
        "source_file": "052_managing-ai-workers_when-the-worker-goes-wrong_where-a-failure-lives.txt",
        "core_concept": "Map workspace drift to its four layers: Instructions (rule breaks), Knowledge (old prices/files), Skill (new steps/layout), or Memory (cross-client bleed)."
      },
      "why_incorrect": {
        "A": "Blames model drift broadly instead of isolating exact Skill, Knowledge, and Memory layers.",
        "B": "Points to untouched organization instructions and connector failures.",
        "D": "Confuses structural drift symptoms with Task Fit and usage credit limits."
      },
      "full_justification": "Option C is correct (A: 13w | B: 13w | C: 15w | D: 14w) because altered steps signal Skill updates, obsolete rates signal stale Knowledge, and cross-deal contamination signals Memory bleed. Options A, B, and D misattribute drift to models, connectors, or quotas.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 11,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "053_managing-ai-workers_when-the-worker-goes-wrong_three-levers.txt",
      "bloom_level": "Apply",
      "concept": "Trustworthy Fix Discipline: One Change at a Time, Exact Replay & Downstream Cleanup",
      "question": "To repair an automated remittance-reply job that sent five empty emails after a connector broke and lacked a missing-file stop rule, an engineer applies both fixes simultaneously, tests them against a simplified synthetic invoice, and leaves the five previously sent blank vendor notices untouched. Which three fix-validation disciplines were broken?",
      "options": {
        "A": "Upgrading models between edits, rewriting unrelated briefs, and resetting project caches daily",
        "B": "Isolating single changes, re-testing on failed inputs, and fixing prior faulty outputs",
        "C": "Deleting run logs immediately, widening folder access, and validating against new mock examples",
        "D": "Running multi-change patches quickly, testing happy paths, and archiving broken historical replies"
      },
      "correct": "B",
      "explanation": "Option B succeeds because trustworthy troubleshooting enforces three rules: (1) change one thing at a time so you know which edit fixed what, (2) re-run on the exact input that failed rather than an easier synthetic case, and (3) repair every bad output emitted since the fault began (sending corrected notices for the five broken emails and stopping queued duplicates).",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.3 Three rules help you trust a fix",
        "source_file": "053_managing-ai-workers_when-the-worker-goes-wrong_three-levers.txt",
        "core_concept": "Make one change at a time, re-test on the failing input itself, and remediate every downstream output emitted since the fault began."
      },
      "why_incorrect": {
        "A": "Recommends model upgrades and full brief rewrites that break isolation.",
        "C": "Recommends widening access and testing mock samples instead of actual failure inputs.",
        "D": "Endorses bundled changes, happy-path testing, and ignoring harmed vendor communications."
      },
      "full_justification": "Option B is correct (A: 12w | B: 12w | C: 13w | D: 12w) because isolating one edit per test, replaying exact failed cases, and correcting prior emitted outputs prove repairs safely. Options A, C, and D bundle edits or skip downstream cleanup.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 12,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "053_managing-ai-workers_when-the-worker-goes-wrong_three-levers.txt",
      "bloom_level": "Evaluate",
      "concept": "Fixing Inputs by Exact Links & Scoping Permissions Instead of Broadening Access",
      "question": "A weekly run keeps picking up an archived 2026 ledger because its prompt cites the generic name \"Open Register,\" while a separate reply job hit an access-denied error on the Remittances folder. To eliminate permission headaches permanently, a technician proposes keeping generic file names and granting the worker drive-wide write access. Why are both fixes unsound?",
      "options": {
        "A": "Generic names speed file search indexing while drive-wide write access isolates team edits",
        "B": "Copying updated ledgers into chat instructions fixes stale inputs faster than file links",
        "C": "Access-denied errors require switching to personal manager tokens rather than scoped folder settings",
        "D": "Exact links with staleness checks prevent wrong files, while broad access breaks least privilege"
      },
      "correct": "D",
      "explanation": "Option D succeeds because inputs should be referenced by explicit link (preventing filename collisions) paired with freshness checks (state the last entry date and stop if stale—fixing outdated concepts via their KSoR owner rather than chat edits), while widening access to silence permission errors violates least privilege; instead grant read-only access strictly to the required Remittances folder on the worker's identity and fail loudly if unreachable.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.3 The inputs & The permissions",
        "source_file": "053_managing-ai-workers_when-the-worker-goes-wrong_three-levers.txt",
        "core_concept": "Replace ambiguous names with explicit links plus staleness stops, and restore narrow least-privilege read access plus fail-loud rules instead of widening drive access."
      },
      "why_incorrect": {
        "A": "Endorses filename ambiguity and violates least privilege with drive-wide write permissions.",
        "B": "Pasting changing registers into chat breaks governance and misses ongoing updates.",
        "C": "Violates team-identity rules by leaning on personal manager logins."
      },
      "full_justification": "Option D is correct (A: 13w | B: 13w | C: 13w | D: 14w) because exact links plus staleness checks cure input collisions while least-privilege scoped access beats drive-wide write expansion. Options A, B, and C widen rights or keep ambiguous names.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 13,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "053_managing-ai-workers_when-the-worker-goes-wrong_three-levers.txt",
      "bloom_level": "Apply",
      "concept": "Promoting Repeated Fixes Into Their Proper Configuration Homes",
      "question": "A reviewer's correction log shows teammates repeatedly fixing four recurring problems across weekly runs and noticing wide format inconsistencies across clerks' drafts: (1) a standing constraint banning unverified vendor terms, (2) a newly approved supplier-priority reference, (3) sequential formatting/credit-memo verification steps, and (4) restricting drive access to one remittances folder. Where must each promoted fix live?",
      "options": {
        "A": "Rule in instructions, reference in governed knowledge, procedure in a skill, boundary in envelope",
        "B": "Every adjustment merged inside one project instruction block for simpler single-file workspace maintenance",
        "C": "Procedure inside standing chat prompts, boundary inside product memory, and rules inside vendor emails",
        "D": "References hardcoded into worker skills, and folder access limits stored inside interactive chat threads"
      },
      "correct": "A",
      "explanation": "Option A succeeds because reviewers spot promotion signals (Repetition, Correction, Variance) and move each fix into its proper durable home: invariant Rules go into standing instructions, References go into governed KSoR through an owner, ordered Procedures go into a shared Skill (since compressing multi-step procedures into flat instructions drops steps), and access Boundaries go into the Authority Envelope.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.3 Make the fix last (Every fix has a home)",
        "source_file": "053_managing-ai-workers_when-the-worker-goes-wrong_three-levers.txt",
        "core_concept": "Route promoted fixes by type: Rules -> standing instructions, References -> KSoR via owner, Procedures -> shared Skill, Boundaries -> Authority Envelope."
      },
      "why_incorrect": {
        "B": "Cramming multi-step procedures and unowned knowledge into instructions drops steps and creates drift.",
        "C": "Misplaces procedures in chats and authority boundaries in non-authoritative product memory.",
        "D": "Hardcodes governed references inside skills and leaves permissions in ephemeral chat."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 13w | D: 13w) because durable promotion assigns rules, references, procedures, and boundaries to instructions, governed knowledge, skills, and the Authority Envelope. Options B, C, and D collapse or misplace layers.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 14,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "053_managing-ai-workers_when-the-worker-goes-wrong_three-levers.txt",
      "bloom_level": "Evaluate",
      "concept": "When Operators Must Escalate Fixes & Baseline Proof Without Model Upgrades",
      "question": "Fixing a month of invoice failures uncovers a missing 15-day small-vendor commitment not yet written in any approved knowledge concept, alongside a separate error that returned even after testing its proposed fix. How should an operator handle both cases and validate the repaired setup before full cutover?",
      "options": {
        "A": "Write the 15-day rule directly into instructions immediately, and replace the model tier quietly",
        "B": "Patch recurring bugs silently in local chat threads while skipping slow parallel baseline runs",
        "C": "Escalate unapproved policy rules and recurring failures, then validate parallel baselines on unchanged models",
        "D": "Focus comparison metrics strictly on run speed before checking whether accuracy improved over baselines"
      },
      "correct": "C",
      "explanation": "Option C succeeds because operators must escalate when a fix creates/alters an approved concept or rule, widens access, alters sent money/promises, exceeds the Role Contract, or fails again after a tested repair (sending the record line, cause, containment, and draft fix to the decision owner), and final validation consolidates steps, prioritizes accuracy over speed for financial checks, runs old vs. new side-by-side over 2–3 cycles, and replays the failed week on the same model/app.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.3 When the fix is not yours & Measure, then run the week again",
        "source_file": "053_managing-ai-workers_when-the-worker-goes-wrong_three-levers.txt",
        "core_concept": "Escalate unapproved policy additions and recurring post-fix failures to owners; validate accuracy-first baselines side-by-side on the same model."
      },
      "why_incorrect": {
        "A": "Bypasses knowledge-owner approval and wastes money changing models for a setup gap.",
        "B": "Hides recurring faults in local chats and skips empirical baseline comparison.",
        "D": "Prioritizes speed over accuracy on high-stakes payment notes."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 14w | D: 14w) because unapproved concepts and recurring failures require owner escalation followed by accuracy-first baseline replays on the same model. Options A, B, and D bypass owners or prioritize speed.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 15,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "054_managing-ai-workers_when-the-worker-goes-wrong_both-ai-vendors.txt",
      "bloom_level": "Analyze",
      "concept": "Diagnosing Quiet Scheduled Runs Across Claude & ChatGPT Interfaces",
      "question": "A scheduled Monday run fails to deliver its expected summary file by 8 a.m. Comparing diagnostic workflows across Claude and ChatGPT, where should an operator check first to learn why the job paused, why a local-folder job stalled overnight, and where final completion is verified?",
      "options": {
        "A": "Check pause reason lists first on Claude, assume laptops run asleep, and verify inside chat",
        "B": "Inspect ChatGPT pause lists or Claude run sessions, verify awake desktop state, and check targets",
        "C": "Re-save the brief prompt inside workspace memory and wait for tomorrow's schedule before checking folders",
        "D": "Inspect organization pop-ups for pause reasons, and treat run-thread completion indicators as final proof"
      },
      "correct": "B",
      "explanation": "Option B succeeds because OpenAI publishes explicit scheduled-task pause reasons to check first whereas Anthropic inspects the run session's progress steps and Manual/Auto/tool approval pauses directly; tasks with local desktop folders (Require this computer) pause if the computer sleeps or Desktop closes; and on demand verification checks the actual destination system rather than relying on the run session alone.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.4 Where to check a quiet run & What changes a step",
        "source_file": "054_managing-ai-workers_when-the-worker-goes-wrong_both-ai-vendors.txt",
        "core_concept": "Start with pause-reason lists on OpenAI vs. the run session on Claude, confirm desktop wake/app status for local folders, and verify results in target systems."
      },
      "why_incorrect": {
        "A": "Reverses which vendor exposes explicit pause-reason lists, assumes sleeping execution, and checks chat instead of target systems.",
        "C": "Misuses memory for scheduled runs and waits passively without diagnosing.",
        "D": "Confuses policy reminder pop-ups with schedule logs and mistakes run evidence for target verification."
      },
      "full_justification": "Option B is correct (A: 14w | B: 15w | C: 15w | D: 14w) because OpenAI lists pause reasons while Claude inspects run sessions, local-folder jobs require awake open apps, and final checks verify target destinations. Options A, C, and D reverse vendor logs or skip target checks.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 16,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "054_managing-ai-workers_when-the-worker-goes-wrong_both-ai-vendors.txt",
      "bloom_level": "Analyze",
      "concept": "Cross-Product Allowance Pools, Prompt Caching & Code-Execution Overhead",
      "question": "Auditing why a team hits fixed-allowance usage caps mid-week, an admin discovers: (1) heavy coding sessions exhausted quota for browser scheduled jobs, (2) long chats using code execution burned allowances faster near context limits, and (3) frequently reused Project files consumed less quota per run. What platform behaviors explain these three patterns?",
      "options": {
        "A": "Browser chats and coding tools keep separate allowances while cached Project files double context costs",
        "B": "Code execution lowers token drain by skipping summarization, while coding sessions isolate scheduled pools",
        "C": "Weekly limits reset hourly per app surface, keeping desktop coding distinct from web schedules",
        "D": "Surfaces share single pools, code chats trigger heavy summarization overhead, and cached projects reduce reuse"
      },
      "correct": "D",
      "explanation": "Option D succeeds because fixed-allowance plans share a pool across surfaces (claude.ai, Claude Code, Claude Desktop, and Duet share on Anthropic; ChatGPT Work and Codex share on OpenAI—with chat joining per December 2026 changes), long chats with code execution summarize earlier turns near context limits and consume more of the allowance, whereas Project content gets cached for cheaper reuse until expiry.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.4 Product reference — Usage and limits",
        "source_file": "054_managing-ai-workers_when-the-worker-goes-wrong_both-ai-vendors.txt",
        "core_concept": "Understand shared cross-surface allowance pools, extra summarization usage in long code-execution chats, and reduced reuse cost via Project caching."
      },
      "why_incorrect": {
        "A": "Incorrectly isolates web vs. coding pools and reverses Project caching economics.",
        "B": "Claims code execution reduces summarization cost and isolates scheduled tasks.",
        "C": "Invents per-surface hourly resets instead of five-hour and weekly shared pool limits."
      },
      "full_justification": "Option D is correct (A: 14w | B: 14w | C: 13w | D: 15w) because cross-surface pools allow coding to drain scheduled runs, code-enabled chats increase summarization spend, and Project caching lowers reuse draw. Options A, B, and C misstate pooling and caching.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 17,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "054_managing-ai-workers_when-the-worker-goes-wrong_both-ai-vendors.txt",
      "bloom_level": "Apply",
      "concept": "Locating Missing Claude Code, Standing-Task & Team-Channel Run Records",
      "question": "Troubleshooting three quiet workflows in an enterprise Claude deployment, an admin checks the main web app's Scheduled sidebar page and finds zero entries for an automated GitHub repository check—while also trying to inspect a standing background brief runner and a team Slack assistant. Where must each workflow be inspected?",
      "options": {
        "A": "Manage those workflows directly inside the web Scheduled sidebar page regardless of origin surface",
        "B": "Inspect GitHub runs inside organization policy pop-ups, and inspect Slack jobs from personal history",
        "C": "Inspect GitHub triggers via Claude Code schedule commands, standing tasks via Tasks, Slack via Activity",
        "D": "Restart the desktop app manually for every cloud session created after October 2026 updates"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Claude Code scheduled tasks live inside Claude Code (use `/schedule` and note GitHub webhook triggers drop past hourly limits) rather than the web Scheduled page; standing background tasks (`Duet`) expose progress and input requests on their `Tasks` tab; and shared Slack assistants (`Tag`) expose task lists to Owners on the `Activity` page (while post-October 6, 2026 Pro/Max/Ultra web tasks run in the cloud rather than tying to desktop sleep).",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "11.4 Scheduled page, Claude Code /schedule, Duet & Tag",
        "source_file": "054_managing-ai-workers_when-the-worker-goes-wrong_both-ai-vendors.txt",
        "core_concept": "Check Claude Code runs via /schedule (not web Scheduled), standing Duet tasks via Tasks, and shared team Tag activity via Owner Activity pages."
      },
      "why_incorrect": {
        "A": "Misses that Claude Code schedules are isolated from the web app's Scheduled list.",
        "B": "Confuses compliance pop-ups and personal chat history with tool-specific task monitors.",
        "D": "Applies pre-cloud local-sleep assumptions to post-October cloud tasks."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 14w | D: 14w) because Claude Code schedules use `/schedule`, standing background tasks use the Tasks tab, and shared Slack teams report through Owner Activity. Options A, B, and D look in wrong surfaces.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 18,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "055_managing-ai-workers_when-the-worker-goes-wrong_lab.txt",
      "bloom_level": "Evaluate",
      "concept": "Certification Model Selection: Setup/Prompt Fixes vs. Escalating Model Tier",
      "question": "On a vendor certification exam, compare two failing workflows: Case 1 outputs empty metrics because a scheduled prompt references an ambiguous ledger name pointing to an archived file; Case 2 provides clean context, clear rules, and examples yet a fast lightweight model fails nuanced multi-party contract risk trade-offs. Which model-tier judgment holds?",
      "options": {
        "A": "Fix Case 1's file setup without upgrading models, and escalate Case 2 to Opus",
        "B": "Escalate Case 1 to Opus immediately, and keep Case 2 on lightweight high-volume tiers",
        "C": "Upgrade both Case 1 and Case 2 to top-tier models alongside higher reasoning effort",
        "D": "Iterate Case 2's prompt adjectives indefinitely rather than stepping up from balanced Sonnet tiers"
      },
      "correct": "A",
      "explanation": "Option A succeeds because under certification domain rules, when a failure stems from the prompt or workspace setup (Case 1's wrong file reference), neither a stronger model nor higher effort fixes it; conversely, when clear setup still exceeds a lighter model's reasoning depth—such as complex, ambiguous, or high-stakes contract analysis—upgrading from lighter/balanced (`Sonnet`) tiers toward `Opus` is right (keeping lower-cost models for simple, high-volume tasks).",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "Lab 11 Exam note — Choosing a model (D-075)",
        "source_file": "055_managing-ai-workers_when-the-worker-goes-wrong_lab.txt",
        "core_concept": "Fix prompt/setup causes at the setup layer without model upgrades; escalate to stronger tiers (e.g., Opus) when complex/high-stakes tasks exceed lighter tiers."
      },
      "why_incorrect": {
        "B": "Inverts model-tier matching by throwing Opus at a wrong file path while starving nuanced contract risk analysis.",
        "C": "Wastes top-tier spend on Case 1's wrong input file.",
        "D": "Rejects legitimate model escalation when task complexity clearly surpasses lighter tiers."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 14w | D: 14w) because wrong file references require setup fixes whereas genuinely complex high-stakes reasoning justifies upgrading model tier. Options B, C, and D waste tiers or refuse needed escalation.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 19,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "055_managing-ai-workers_when-the-worker-goes-wrong_lab.txt",
      "bloom_level": "Apply",
      "concept": "Certification Triage Rules: Single Chat Gaps vs. Project Drift vs. Automated Runs",
      "question": "Matching certification troubleshooting rules to scenario types, an associate faces three issues: (1) one interactive draft misses compliance rules, (2) a formerly reliable Project begins breaking formatting rules over time, and (3) an unattended automated run generates corrupted files overnight. Which diagnostic entry point matches each scenario?",
      "options": {
        "A": "Pause automated jobs for single chats, edit prompts for drift, and re-run unattended runs",
        "B": "Check skill versions for single interactive chats, and rewrite memory for unattended overnight jobs",
        "C": "Apply stop-record-contain uniformly across single interactive drafts, Project drift, and automated batch failures",
        "D": "Name prompt gap for single outputs, isolate changed layer for drift, stop-contain automated runs"
      },
      "correct": "D",
      "explanation": "Option D succeeds because certification rules separate three contexts: (1) a single weak interactive output starts by naming the prompt gap (missing context, ambiguous instruction, missing constraint, or wrong strategy) and deciding whether to iterate, restart, or change approach; (2) a Project whose output shifted over time isolates which of four layers changed (instructions, knowledge, Skill version, or memory); and (3) stop, inspect the task record, and contain applies specifically when a scenario describes an automated run.",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "Lab 11 Exam note — Fixing a weak output (D-081)",
        "source_file": "055_managing-ai-workers_when-the-worker-goes-wrong_lab.txt",
        "core_concept": "Diagnose single weak interactive drafts via 4 prompt gaps, Project drift via 4 changed layers, and automated failures via stop-inspect-contain."
      },
      "why_incorrect": {
        "A": "Applies automated pause rules to interactive single drafts and skips layer isolation for Project drift.",
        "B": "Scrambles Skill-layer Project drift diagnostics with single-chat prompts and overnight logs.",
        "C": "Misapplies automated-run stop/contain mechanics to ordinary interactive chat drafts."
      },
      "full_justification": "Option D is correct (A: 13w | B: 14w | C: 13w | D: 14w) because single drafts target prompt gaps, Project drift isolates changed layers, and automated runs trigger stop-inspect-contain. Options A, B, and C conflate interactive and automated triage.",
      "category": "When the Worker Goes Wrong"
    },
    {
      "id": 20,
      "chapter": "Managing AI Workers",
      "chapterId": 27,
      "section": "When the Worker Goes Wrong",
      "sourceFile": "050_managing-ai-workers_when-the-worker-goes-wrong_overview.txt",
      "bloom_level": "Evaluate",
      "concept": "Closing Remediation Into Role Contract Sections & Native Platform Scope",
      "question": "Closing out post-incident remediation for an automated finance workflow, the team records tested fixes inside Knowledge sources, Procedures, and Authority with change-log notes. Preparing for a vendor associate exam, a colleague suggests replacing native workspace logs and schedules with open-source orchestration wrappers in exam answers. Which judgment is right?",
      "options": {
        "A": "Skip updating the Role Contract change log, and pick open-source diagnostic tools for clarity",
        "B": "Log tested fixes inside Role Contract sections, and select native platform tools on exams",
        "C": "Keep remediated rules in local troubleshooting notes while adopting open-source orchestration tools for exams",
        "D": "Replace Knowledge and Authority sections with stronger reasoning tiers across vendor associate assessments"
      },
      "correct": "B",
      "explanation": "Option B succeeds because sustainable post-incident closure updates the exact Role Contract sections involved (Knowledge sources, Procedures, Authority) with change-log notes after one-by-one testing, while on vendor certification exams answers must rely strictly on native Claude products and features rather than open-source wrappers (`Omnara`, `OpenCode`, or external schedulers).",
      "source_reference": {
        "chapter": "Part II (11): When the Worker Goes Wrong",
        "sub_section": "Overview (Role Contract Draft 8) & Lab 11 Exam note (D-072)",
        "source_file": "050_managing-ai-workers_when-the-worker-goes-wrong_overview.txt",
        "core_concept": "Persist tested post-incident fixes in Role Contract Knowledge/Procedures/Authority sections; choose native platform tools over open-source wrappers on certification exams."
      },
      "why_incorrect": {
        "A": "Leaves the Role Contract un-updated and picks open-source tools outside exam objectives.",
        "C": "Fails to promote repairs into the Role Contract and picks open-source exam distractors.",
        "D": "Substitutes model tiers for governance and procedure sections."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 14w | D: 13w) because durable fixes update Role Contract sections with change-log entries while certification exams expect native vendor tooling over open-source tools. Options A, C, and D drop Role Contract updates or choose open-source tools.",
      "category": "When the Worker Goes Wrong"
    }
  ]
};
