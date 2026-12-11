// Part I. The AI Worker Paradigm — Chapter 2: What Is an AI Worker?
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["02_what_is_an_ai_worker"] = {
  "sectionId": "02_what_is_an_ai_worker",
  "chapterId": 18,
  "chapterTitle": "The AI Worker Paradigm",
  "title": "What Is an AI Worker?",
  "totalQuestions": 20,
  "questions": [
    {
      "id": 1,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "012_ai-worker-paradigm_what-is-an-ai-worker_anatomy-of-an-ai-worker.txt",
      "bloom_level": "Analyze",
      "concept": "Tools vs. Authority Boundaries",
      "question": "A logistics company configures an AI assistant with read-write access to its vendor inbox and accounts-payable ledger so it can prepare weekly payout drafts. When a spoofed email requests routing next Friday's payment to a new bank account, the assistant replies confirming the change and updates the ledger automatically. Post-incident reviewers note that the email connector and ledger integration functioned exactly as configured. Which definition boundary was missing?",
      "options": {
        "A": "Tool scoping, which restricts which external APIs the underlying runtime can physically invoke during execution",
        "B": "Authority boundaries, which separate actions the worker may perform from what its tools can reach",
        "C": "Trigger scoping, which prevents inbound vendor emails from initiating automated runs outside scheduled batch hours",
        "D": "Channel separation, which isolates inbound vendor correspondence from the internal chat window used by clerks"
      },
      "correct": "B",
      "explanation": "Option B succeeds because tools define what systems a worker can call, whereas authority defines what the worker may observe, recommend, draft, execute, escalate, or never do; having write tools without explicit authority and escalation limits allowed the unauthorized ledger edit.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.1 Four pairs that are easy to confuse — Tools and authority",
        "source_file": "012_ai-worker-paradigm_what-is-an-ai-worker_anatomy-of-an-ai-worker.txt",
        "core_concept": "Tools are what a worker can call; authority is what it may do and what it must never do."
      },
      "why_incorrect": {
        "A": "Describes technical API/tool connectivity, which the assistant already needed to draft replies and update the ledger.",
        "C": "Confuses when a workflow starts (triggers) with what actions are permitted once it runs (authority).",
        "D": "Confuses where requests arrive (channels) with permission rules governing ledger updates."
      },
      "full_justification": "Option B is correct (A: 15w | B: 15w | C: 15w | D: 15w) because tools determine technical reach while authority bounds permitted and forbidden actions. Options A, C, and D confuse API reach, trigger timing, or channel isolation with authority boundaries.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 2,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "012_ai-worker-paradigm_what-is-an-ai-worker_anatomy-of-an-ai-worker.txt",
      "bloom_level": "Evaluate",
      "concept": "Governed Knowledge vs. Operational Memory & Stale Copies",
      "question": "Six months ago, a clerk uploaded a PDF copy of the company's procurement policy into an AI project's static files. Since then, corporate compliance issued two policy updates in the official intranet repository, and the assistant also learned from user corrections to treat rush freight invoices as exempt from three-way matching. Why does relying on the assistant's stored context violate governed knowledge standards?",
      "options": {
        "A": "Project attachments expire automatically across major platform updates unless re-indexed into vector memory each quarter",
        "B": "Official procurement policies require separate runtime containers rather than sharing workspace context with operational preferences",
        "C": "User corrections cannot persist across threads unless stored inside static project attachments instead of memory",
        "D": "Static file copies drift from governed records, and learned operational memory cannot override official policy"
      },
      "correct": "D",
      "explanation": "Option D succeeds because knowledge must point to the company's current, governed official record rather than an unmanaged static file copy—and experiential memory (such as user preferences or ad-hoc habits) must never override official policy.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.1 Four pairs that are easy to confuse — Knowledge and memory",
        "source_file": "012_ai-worker-paradigm_what-is-an-ai-worker_anatomy-of-an-ai-worker.txt",
        "core_concept": "Knowledge is the governed official record; stale unmanaged copies drift, and operational memory never overrides knowledge."
      },
      "why_incorrect": {
        "A": "Falsely claims uploaded project attachments auto-expire during platform updates.",
        "B": "Confuses compute container isolation with governed policy sources.",
        "C": "Reverses how memory and static files work; user corrections belong in memory, not policy attachments."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 15w) because unmanaged file copies grow stale against official records and learned memory must never supersede governed knowledge. Options A, B, and C invent attachment expiry, container splits, or reversed memory storage.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 3,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "012_ai-worker-paradigm_what-is-an-ai-worker_anatomy-of-an-ai-worker.txt",
      "bloom_level": "Evaluate",
      "concept": "Business KPIs vs. Known-Answer Evaluations",
      "question": "For six consecutive months, an accounts-payable AI Worker achieves 100% on its business metrics—zero late-payment penalties and zero duplicate payouts—while processing routine domestic invoices. Before expanding its scope, an auditor insists on running the worker against a benchmark suite of forged remit-to emails and split-line tax edge cases, which the worker promptly fails. Why did months of spotless business metrics miss this weakness?",
      "options": {
        "A": "Business KPIs measure historical operational outcomes rather than verifying behavior on adversarial or unseen edge cases",
        "B": "Business KPIs aggregate monthly totals across departments, masking individual calculation errors inside single vendor invoices",
        "C": "Evaluation benchmarks test underlying base-model weights rather than the specific tools configured for production workflows",
        "D": "Automated metrics deactivate anomaly tracking whenever a worker processes consecutive invoice batches without human escalation"
      },
      "correct": "A",
      "explanation": "Option A succeeds because KPIs measure historical business outcomes (such as late fees avoided), whereas evaluations test worker behavior on known-answer test cases and edge cases—so a worker can meet KPIs for months while failing unseen or adversarial scenarios.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.1 Four pairs that are easy to confuse — KPIs and evaluations",
        "source_file": "012_ai-worker-paradigm_what-is-an-ai-worker_anatomy-of-an-ai-worker.txt",
        "core_concept": "KPIs measure business results; evaluations test worker behavior on known-answer and edge-case scenarios."
      },
      "why_incorrect": {
        "B": "Misattributes the gap between KPIs and evaluations to cross-department aggregation.",
        "C": "Confuses base-model academic benchmarks with role-specific operational evaluation suites.",
        "D": "Invents an automatic deactivation of anomaly tracking after clean batches."
      },
      "full_justification": "Option A is correct (A: 15w | B: 15w | C: 15w | D: 15w) because business KPIs track routine historical outcomes rather than testing edge-case or adversarial behavior like formal evaluations do. Options B, C, and D blame aggregation, base-model tests, or disabled tracking.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 4,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "012_ai-worker-paradigm_what-is-an-ai-worker_anatomy-of-an-ai-worker.txt",
      "bloom_level": "Analyze",
      "concept": "Worker Identity vs. Accountable Human Owner",
      "question": "A regional distributor deploys an AI assistant to reconcile vendor statements every Monday morning, configured inside an office manager's personal workspace using her corporate credentials. When she goes on two weeks of leave and an unauthorized vendor edit occurs, audit logs attribute the edit directly to her user ID while colleagues disagree over who is responsible for fixing the workflow. Which distinction was collapsed?",
      "options": {
        "A": "Runtime versus channel, because personal logins expose private browser sessions to shared team messaging tools",
        "B": "Authority versus escalation, because personal workspace credentials bypass mandatory approval gates during scheduled Monday runs",
        "C": "Worker identity versus accountable owner, because the system acted under a person's login without ownership",
        "D": "Delegated versus standing scope, because personal accounts suspend scheduled triggers whenever the creator goes offline"
      },
      "correct": "C",
      "explanation": "Option C succeeds because identity (the dedicated account or service identity the worker acts as) and owner (the named human accountable for results) are separate elements; running under an employee's personal login without a named accountable owner blurs audit trails and leaves nobody clearly in charge.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.1 Four pairs that are easy to confuse — Identity and owner",
        "source_file": "012_ai-worker-paradigm_what-is-an-ai-worker_anatomy-of-an-ai-worker.txt",
        "core_concept": "Identity is the account the worker acts as; owner is the named human who answers for its results."
      },
      "why_incorrect": {
        "A": "Misattributes credential attribution and unclear accountability to browser session exposure.",
        "B": "Falsely assumes personal workspace logins disable scheduled approval gates.",
        "D": "Confuses human leave and unclear ownership with creator-offline schedule suspension."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 15w | D: 15w) because conflating a human employee's login with the worker's identity and failing to assign an accountable owner creates attribution and governance failure. Options A, B, and D confuse browser exposure, bypassed gates, or offline schedule suspension.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 5,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "012_ai-worker-paradigm_what-is-an-ai-worker_anatomy-of-an-ai-worker.txt",
      "bloom_level": "Analyze",
      "concept": "Delegated vs. Standing AI Worker (Schedules Are Triggers)",
      "question": "A finance team runs two AI workflows in production. Workflow 1 is triggered manually whenever an analyst supplies a brief and stops as soon as the compliance memo is delivered. Workflow 2 runs automatically every Monday morning via a scheduled trigger—yet it holds no ongoing cross-week responsibilities, carries no memory between runs, and simply regenerates an isolated weekly snapshot from scratch. How should Workflow 2 be classified?",
      "options": {
        "A": "A Standing AI Worker, because scheduled triggers operate autonomously without waiting for manual user prompts",
        "B": "A repeated delegated task, because a schedule triggers execution rather than establishing ongoing role continuity",
        "C": "A deterministic automation, because recurring weekly schedules restrict execution to static prewritten script steps",
        "D": "A hybrid agentic surface, because scheduled background execution combines conversational memory with persistent virtual machines"
      },
      "correct": "B",
      "explanation": "Option B succeeds because a schedule is a trigger, not a worker kind; putting a single-shot job on a weekly schedule repeats a delegated task rather than creating a Standing AI Worker with ongoing responsibilities, continuity, and cross-run memory.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.1 Two kinds of AI Worker",
        "source_file": "012_ai-worker-paradigm_what-is-an-ai-worker_anatomy-of-an-ai-worker.txt",
        "core_concept": "A schedule is a trigger, not a kind of worker; a delegated task put on a schedule remains a repeated task without standing role continuity."
      },
      "why_incorrect": {
        "A": "Confuses an automated schedule trigger with a Standing AI Worker's persistent identity, ongoing responsibilities, and memory.",
        "C": "Falsely assumes scheduled AI runs cannot perform dynamic reasoning and must execute static scripts.",
        "D": "Mischaracterizes a stateless weekly snapshot as combining memory and persistent virtual machines."
      },
      "full_justification": "Option B is correct (A: 15w | B: 15w | C: 14w | D: 15w) because schedules trigger execution without automatically conferring standing role responsibilities or cross-run memory. Options A, C, and D confuse triggers with standing roles, fixed scripts, or persistent VMs.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 6,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "013_ai-worker-paradigm_what-is-an-ai-worker_five-things-called-ai.txt",
      "bloom_level": "Apply",
      "concept": "Using Deterministic Automation for Zero-Judgment Steps",
      "question": "An enterprise invoice-processing worker extracts line items from varied vendor PDFs, checks ambiguous shipping discrepancies against policy rules, and routes each approved PDF to a specific archive directory named YYYY/VendorName/InvoiceID.pdf. On 3% of runs, allowing the LLM to handle the final file-naming and folder-move step causes inconsistent folder names. What is the soundest architectural adjustment?",
      "options": {
        "A": "Upgrade the worker's reasoning model to the highest capability tier for the file-routing step",
        "B": "Increase the model's thinking effort and add five formatting examples into long-term agent memory",
        "C": "Replace the entire invoice-processing worker with a static rule engine to eliminate PDF variance",
        "D": "Delegate the fixed file-naming and routing step to a deterministic automation invoked by the worker"
      },
      "correct": "D",
      "explanation": "Option D succeeds because models, agents, automations, and AI Workers work together: when steps are completely known and judgment adds only variance or risk (such as deterministic folder filing), an AI Worker should invoke a fixed automation rather than relying on probabilistic LLM generation.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.2 How the five fit together",
        "source_file": "013_ai-worker-paradigm_what-is-an-ai-worker_five-things-called-ai.txt",
        "core_concept": "An automation is the right tool inside an AI Worker when steps are fixed and judgment adds only risk."
      },
      "why_incorrect": {
        "A": "Applies expensive frontier reasoning to a deterministic step where model variance is the root problem.",
        "B": "Uses extra thinking time and memory examples instead of removing probabilistic generation from a fixed step.",
        "C": "Eliminates the AI Worker from earlier varied PDF parsing and policy judgment steps that genuinely need reasoning."
      },
      "full_justification": "Option D is correct (A: 14w | B: 15w | C: 14w | D: 15w) because predictable file-naming and routing should be handled by a deterministic automation while the worker retains judgment-heavy steps. Options A, B, and C over-apply reasoning models or remove AI from varied tasks.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 7,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "013_ai-worker-paradigm_what-is-an-ai-worker_five-things-called-ai.txt",
      "bloom_level": "Analyze",
      "concept": "Distinguishing the Five AI Categories Beyond Ownership Alone",
      "question": "An IT engineer writes and personally maintains a nightly Python script that downloads bank CSVs and posts totals to an internal ledger. Because a named human engineer owns the script and is accountable if totals fail, a teammate argues the script qualifies as an AI Worker. Why does that classification fail?",
      "options": {
        "A": "Human accountability alone does not make a fixed script an AI role with bounded judgment",
        "B": "Nightly batch scripts lack a conversational chat interface for employees to submit ad-hoc ledger queries",
        "C": "IT engineers cannot serve as accountable role owners unless a finance executive co-signs the repository",
        "D": "Scripts processing internal bank CSVs require multi-agent coordination before qualifying as an autonomous worker"
      },
      "correct": "A",
      "explanation": "Option A succeeds because telling the five categories apart asks both who decides the steps and who answers for the outcome—and even with a named owner, a script with fixed prewritten steps remains an automation rather than an AI Worker defined by role governance and bounded judgment.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.2 Two questions that tell them apart",
        "source_file": "013_ai-worker-paradigm_what-is-an-ai-worker_five-things-called-ai.txt",
        "core_concept": "An automation with a named human owner is still an automation; an AI Worker exercises bounded judgment under its full role definition."
      },
      "why_incorrect": {
        "B": "Confuses having a chat UI (channel/assistant) with what defines an AI Worker.",
        "C": "Misattributes classification failure to the owner's department title rather than fixed script behavior.",
        "D": "Confuses a single AI Worker with multi-agent workforce orchestration."
      },
      "full_justification": "Option A is correct (A: 15w | B: 15w | C: 15w | D: 14w) because human ownership of fixed prewritten steps still describes an automation rather than an AI Worker exercising bounded role judgment. Options B, C, and D blame missing chat UIs, owner job titles, or single-script scope.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 8,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "014_ai-worker-paradigm_what-is-an-ai-worker_worker-runtime-channel.txt",
      "bloom_level": "Apply",
      "concept": "Porting Runtimes Without Redefining the Worker & Retesting Evaluations",
      "question": "A firm defines a vendor-onboarding AI Worker on paper—detailing its mission, knowledge sources, escalation thresholds, and 25 benchmark evaluation cases—and runs it using Vendor X's hosted agent runtime. Six months later, IT migrates the worker to Vendor Y's coding harness to lower costs while keeping the worker's duties and channels identical. What must happen during this migration?",
      "options": {
        "A": "Authority limits must be rewritten around Vendor Y's default connector permissions prior to production launch",
        "B": "The worker must be reclassified as a new business role because its execution harness changed",
        "C": "The role and authority stay unchanged, while the benchmark evaluation cases must be re-executed",
        "D": "Benchmark evaluation cases remain valid without retesting whenever the underlying mission and policy stay identical"
      },
      "correct": "C",
      "explanation": "Option C succeeds because a worker is never defined by its replaceable runtime: swapping from Vendor X to Vendor Y leaves the business role, intended authority, and evaluation suite unchanged, yet the new runtime implementation must pass all evaluations again before being trusted.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.3 Never define a worker by its runtime or its channel",
        "source_file": "014_ai-worker-paradigm_what-is-an-ai-worker_worker-runtime-channel.txt",
        "core_concept": "Replacing the runtime leaves the role, authority, and evaluation cases unchanged, but you must rerun the evaluations on the new implementation."
      },
      "why_incorrect": {
        "A": "Lets vendor defaults dictate worker authority instead of enforcing the worker's fixed authority definition.",
        "B": "Conflates the replaceable runtime machinery with the durable business role.",
        "D": "Skips re-verification after changing the execution implementation."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 15w | D: 15w) because a runtime migration preserves the business role and authority definition while requiring full re-execution of evaluation cases against the new implementation. Options A, B, and D let vendor defaults alter authority, redefine the role, or skip retesting.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 9,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "014_ai-worker-paradigm_what-is-an-ai-worker_worker-runtime-channel.txt",
      "bloom_level": "Evaluate",
      "concept": "Team Channel Governance: Invariant Authority & Three Pre-Launch Rules",
      "question": "An AP AI Worker currently interacts with one finance manager via direct chat, where it is authorized to draft vendor replies and flag invoice mismatches without sending emails or approving payouts. Leadership wants to add the worker to a shared #ap-ops Slack channel used by twelve buyers and accountants. Before enabling the channel, what governance rule applies?",
      "options": {
        "A": "Channel participants receive read-only visibility, while worker authority expands automatically whenever senior managers approve threads",
        "B": "Worker authority stays unchanged, while teams must define who assigns work, approves actions, and views posts",
        "C": "Adding a shared channel converts the worker's delegated authority into full execution rights for verified staff",
        "D": "Shared channels bypass individual approval rules because peer visibility inside public threads provides sufficient operational control"
      },
      "correct": "B",
      "explanation": "Option B succeeds because adding a channel never widens what a worker may do; however, moving from a 1-on-1 chat to a multi-user team channel requires settling three questions upfront: who may assign work, whose approval counts, and who sees what it posts.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.3 Before a worker joins a team channel",
        "source_file": "014_ai-worker-paradigm_what-is-an-ai-worker_worker-runtime-channel.txt",
        "core_concept": "Adding a channel must never widen authority, and joining a team channel requires defining who may assign work, whose approval counts, and who sees posts."
      },
      "why_incorrect": {
        "A": "Incorrectly ties channel thread participation to automatic authority expansion.",
        "C": "Falsely widens drafting authority into execution rights upon entering a team channel.",
        "D": "Treats passive channel visibility as a substitute for explicit approval governance."
      },
      "full_justification": "Option B is correct (A: 15w | B: 16w | C: 16w | D: 16w) because adding a team channel keeps authority invariant while requiring explicit rules for task assignment, approval authority, and output visibility. Options A, C, and D widen authority or skip approval gates.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 10,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "015_ai-worker-paradigm_what-is-an-ai-worker_surface-and-model.txt",
      "bloom_level": "Analyze",
      "concept": "Separating Channel, Surface, and Trigger",
      "question": "During a design review, three engineers describe the same expense-auditing worker differently: Engineer 1 points to the mobile Slack app where employees message it; Engineer 2 points to the vendor's autonomous multi-step task runner that executes Python checks; Engineer 3 points to the midnight cron job that kicks off each audit. How do these three components map accurately?",
      "options": {
        "A": "Engineer 1 names an app surface, Engineer 2 names the channel, and Engineer 3 names a scheduled surface",
        "B": "Engineer 1 names the channel, Engineer 2 names the trigger, and Engineer 3 names a scheduled surface",
        "C": "Engineer 1 names an app surface, Engineer 2 names the runtime surface, and Engineer 3 names the channel",
        "D": "Engineer 1 names the channel, Engineer 2 names the runtime surface, and Engineer 3 names the trigger"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Slack/mobile messaging is the channel where people reach the worker, the autonomous task runner is the surface (how the product executes work—distinct from the app container), and the midnight schedule is a trigger (not a fourth surface).",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.4 What is a surface?",
        "source_file": "015_ai-worker-paradigm_what-is-an-ai-worker_surface-and-model.txt",
        "core_concept": "Channels are where people reach a worker, surfaces are how work runs (chat, autonomous task, always-on), and schedules are triggers rather than a fourth surface."
      },
      "why_incorrect": {
        "A": "Confuses mobile/app client containers with execution surfaces and mislabels a schedule as a surface.",
        "B": "Swaps the autonomous runner and schedule while treating scheduling as a fourth surface.",
        "C": "Confuses a messaging app with an execution surface and a cron trigger with a channel."
      },
      "full_justification": "Option D is correct (A: 18w | B: 17w | C: 18w | D: 17w) because messaging apps are channels, execution modes are surfaces, and schedules are triggers. Options A, B, and C treat client apps or schedules as surfaces or swap trigger and channel.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 11,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "015_ai-worker-paradigm_what-is-an-ai-worker_surface-and-model.txt",
      "bloom_level": "Apply",
      "concept": "Choosing Skills vs. Project Instructions vs. Files vs. Memory",
      "question": "A finance team configures an AI workspace for a generalist operations worker that handles vendor inquiries, quarterly audits, and contract renewals. One specific 7-step procedure—reconciling multi-line shipping tariffs—runs only twice a month, whereas general citation rules apply to every single conversation. Where should the 7-step tariff procedure reside so it stays modular and portable without cluttering unrelated conversations?",
      "options": {
        "A": "Inside a reusable skill package loaded dynamically whenever the tariff reconciliation task actually arises",
        "B": "Inside global project instructions prepended automatically to every conversation thread in the workspace",
        "C": "Inside persistent user memory alongside formatting preferences and previously resolved vendor invoice quirks",
        "D": "Inside static project file attachments alongside current corporate shipping policies and rate tables"
      },
      "correct": "A",
      "explanation": "Option A succeeds because project instructions hold standing rules needed in every thread, whereas repeatable task-specific steps belong in a portable skill that loads only when that specific job arises.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.4 Tell close choices apart",
        "source_file": "015_ai-worker-paradigm_what-is-an-ai-worker_surface-and-model.txt",
        "core_concept": "Standing rules load in project instructions; task-specific repeatable procedures belong in portable skills loaded on demand."
      },
      "why_incorrect": {
        "B": "Loads specialized semi-monthly steps into every unrelated conversation, bloating standing context and tying procedures to one project.",
        "C": "Misuses experiential memory (preferences and settled quirks) to store formal multi-step procedures.",
        "D": "Treats executable step-by-step procedures like passive reference documents."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 14w | D: 14w) because portable skills isolate repeatable task procedures so they load only when needed without bloating unrelated threads. Options B, C, and D misplace procedures into always-on instructions, memory, or static attachments.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 12,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "015_ai-worker-paradigm_what-is-an-ai-worker_surface-and-model.txt",
      "bloom_level": "Evaluate",
      "concept": "Scope & Limits of Code-Executed Analysis",
      "question": "An analyst uses an AI assistant with Python code execution enabled to compute total payable vendor balances from an attached spreadsheet of 400 invoice rows. After verifying that the generated Python script executed cleanly without syntax errors and summed the column accurately, the analyst submits the total to the controller without checking the underlying data. What risk remains unverified?",
      "options": {
        "A": "Python floating-point execution inside cloud sandboxes rounds currency figures inconsistently across large invoice spreadsheets",
        "B": "Code execution engines sample representative rows from large spreadsheets rather than scanning every line item",
        "C": "Running code guarantees accurate arithmetic across selected cells, not whether each row belonged there",
        "D": "Sandboxed Python scripts omit hidden spreadsheet formulas unless the analyst exports values into CSV first"
      },
      "correct": "C",
      "explanation": "Option C succeeds because code-executed analysis prevents the language model from guessing long sums, verifying arithmetic correctness—yet it does not verify business-logic validity, such as whether duplicate, disputed, or already-paid rows were wrongly included in the sum.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.4 Add what the work needs",
        "source_file": "015_ai-worker-paradigm_what-is-an-ai-worker_surface-and-model.txt",
        "core_concept": "Code-executed analysis checks arithmetic, not whether each row belongs in the total."
      },
      "why_incorrect": {
        "A": "Misplaces the risk onto standard arithmetic precision rather than row-inclusion business judgment.",
        "B": "Falsely claims Python code execution samples rows instead of reading full spreadsheet tables.",
        "D": "Blames file-format formula reading rather than verifying row eligibility."
      },
      "full_justification": "Option C is correct (A: 14w | B: 15w | C: 15w | D: 15w) because code execution verifies mathematical computation but cannot guarantee that the right invoice rows were included or excluded. Options A, B, and D invent floating-point errors, row sampling, or CSV export requirements.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 13,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "015_ai-worker-paradigm_what-is-an-ai-worker_surface-and-model.txt",
      "bloom_level": "Apply",
      "concept": "Diagnosing Root Cause Before Upgrading Model Tiers or Effort",
      "question": "A project manager uses an AI assistant to draft weekly Friday status summaries from three team trackers. This week, the summary omits two critical milestone delays—and a review reveals the connector only fetched two of the three trackers, while the brief never stated how to handle missing trackers. A teammate recommends switching immediately from the balanced model tier to the most capable frontier tier at maximum effort. Why is that recommendation misguided?",
      "options": {
        "A": "Maximum reasoning effort suspends external workspace connectors automatically to prioritize deep single-turn text synthesis",
        "B": "Balanced model tiers outperform frontier models on structured status reports due to lower output latency",
        "C": "Raising thinking effort on the balanced model fixes incomplete connector payloads without editing the brief",
        "D": "Higher model tiers and extra thinking effort cannot compensate for broken tools or omitted brief rules"
      },
      "correct": "D",
      "explanation": "Option D succeeds because model selection follows a diagnostic rule: find the root cause before tuning effort or upgrading models—broken connectors, missing information, and unclear briefs must be fixed in the setup and brief, since neither extra thinking nor a larger model repairs missing inputs.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.4 Choose the model by trading off capability, speed and cost",
        "source_file": "015_ai-worker-paradigm_what-is-an-ai-worker_surface-and-model.txt",
        "core_concept": "Find the cause before raising effort or switching models: missing info, unclear briefs, or broken tools are fixed in the brief or setup."
      },
      "why_incorrect": {
        "A": "Falsely claims high reasoning effort disables external workspace connectors.",
        "B": "Confuses speed/latency with diagnostic root-cause troubleshooting.",
        "C": "Wrongly expects higher effort on the same model to cure incomplete tool data and missing rules."
      },
      "full_justification": "Option D is correct (A: 14w | B: 15w | C: 15w | D: 16w) because broken connectors and omitted brief rules must be repaired in setup and instructions rather than masked with larger models or more effort. Options A, B, and C misstate connector behavior, latency trade-offs, or effort capabilities.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 14,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "015_ai-worker-paradigm_what-is-an-ai-worker_surface-and-model.txt",
      "bloom_level": "Evaluate",
      "concept": "Defending Fast Low-Cost Models via Error Cost, Volume & Eval Cases",
      "question": "Every night, an automated workflow classifies 2,000 incoming emails as either \"invoice\" or \"general correspondence.\" Misclassifying an email triggers zero payments and sends no replies—it simply waits in a queue for morning human triage. In benchmark testing across 50 past emails, the fast low-cost model at low effort achieves the exact same 100% accuracy as the flagship reasoning model at high effort. Which deployment decision is best justified?",
      "options": {
        "A": "Deploy the flagship model at default effort because public leaderboards rank it higher on reasoning",
        "B": "Keep the fast low-cost model since volume is high, error cost is minimal, and tests pass",
        "C": "Deploy the balanced tier at maximum effort because production traffic introduces variance beyond historical tests",
        "D": "Alternate between fast and flagship models weekly to prevent classification drift across recurring email batches"
      },
      "correct": "B",
      "explanation": "Option B succeeds because model choices are defended against four criteria—task complexity, cost of a mistake, run frequency, and evaluation results on your own test cases (never public leaderboards); high-volume, low-cost triage that passes all test cases justifies the fastest, cheapest setting.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.4 Choose the model — Defend the choice",
        "source_file": "015_ai-worker-paradigm_what-is-an-ai-worker_surface-and-model.txt",
        "core_concept": "Keep the cheapest model/effort setting that passes your own evaluation cases, weighing complexity, volume, and error cost rather than leaderboards."
      },
      "why_incorrect": {
        "A": "Relies on generic public leaderboards instead of internal evaluation tests and unit economics.",
        "C": "Over-spends on higher tiers and effort despite minimal error cost and 100% test parity.",
        "D": "Invents pointless weekly model alternation that introduces instability and extra cost."
      },
      "full_justification": "Option B is correct (A: 15w | B: 16w | C: 15w | D: 15w) because high-volume, low-blast-radius triage where the fast low-cost tier passes all evaluation tests should retain the cheapest passing setting. Options A, C, and D rely on leaderboards, unnecessary tier inflation, or arbitrary model rotation.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 15,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "016_ai-worker-paradigm_what-is-an-ai-worker_both-ai-vendors.txt",
      "bloom_level": "Analyze",
      "concept": "Service Account Identity vs. Personal Attribution Across Channels",
      "question": "A firm enables an AI team bot inside its enterprise Slack workspace so staff can collaborate with it in shared channels and direct messages. During a compliance audit, security reviewers notice that some actions taken by the bot appear in external SaaS logs under a shared team service account, while other actions appear under individual employees' personal user accounts. What explains this split attribution?",
      "options": {
        "A": "Shared channel threads use the team service account, while direct messages or personal connectors act personally",
        "B": "Read-only queries log under the shared service account, while write actions revert to individual creators",
        "C": "Morning scheduled runs execute under the shared service account, while ad-hoc Slack mentions log under creators",
        "D": "Balanced model tiers run under personal logins, whereas flagship enterprise tiers automatically provision service accounts"
      },
      "correct": "A",
      "explanation": "Option A succeeds because team-channel AI integrations act under a shared service account in group channels, whereas one-to-one direct messages or actions running through an individual member's personal connector record under that member's own identity.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.5 The differences that change a decision — Whose name the work runs in",
        "source_file": "016_ai-worker-paradigm_what-is-an-ai-worker_both-ai-vendors.txt",
        "core_concept": "Team bots use service accounts in shared channels, while direct messages and personal connectors record actions under the individual member's name."
      },
      "why_incorrect": {
        "B": "Misattributes identity attribution to read-only vs. write action type.",
        "C": "Misattributes channel/connector identity rules to scheduled vs. ad-hoc timing.",
        "D": "Confuses model tier selection with account identity provisioning."
      },
      "full_justification": "Option A is correct (A: 16w | B: 15w | C: 16w | D: 15w) because shared group channels operate under a team service account while 1-on-1 DMs and personal connectors act under the individual user's account. Options B, C, and D blame read/write permissions, scheduling, or model tiers.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 16,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "017_ai-worker-paradigm_what-is-an-ai-worker_role-contract.txt",
      "bloom_level": "Apply",
      "concept": "Role Contract Four Checks & One-Page Pointer Rule",
      "question": "A manager drafts a one-page specification defining a customer-refund AI Worker and brings it for peer review. The draft sets Owner: Customer Support Team, writes Authority: Handles refunds and emails, embeds the entire 12-page refund handbook inline under Knowledge sources, and specifies Claude Opus inside both Tools and Runtime needs. Which combination of defects violates sound Role Contract design?",
      "options": {
        "A": "Specifying an AI model inside Runtime needs and omitting formal legal indemnification signatures from Owner",
        "B": "Limiting the draft to a single page and separating customer-refund duties from general escalation criteria",
        "C": "Naming a team owner, omitting single-action authority verbs, pasting full policies, and repeating vendor names",
        "D": "Placing the specification outside vendor settings and leaving undecided policy questions in an open-questions list"
      },
      "correct": "C",
      "explanation": "Option C succeeds because a sound Role Contract draft requires a named individual owner (not a team), one explicit verb per authority action (observe/recommend/draft/execute/escalate/never), pointers to governed knowledge sources (to keep the contract one page), and AI vendor/model names isolated exclusively inside Runtime needs for portability.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.6 Four checks for a first draft & The contract stays one page",
        "source_file": "017_ai-worker-paradigm_what-is-an-ai-worker_role-contract.txt",
        "core_concept": "Owner must be a named person, authority must use one verb per action, knowledge lines point to policies without embedding them, and vendor/model names appear only in Runtime needs."
      },
      "why_incorrect": {
        "A": "Putting the model in Runtime needs is correct, and a Role Contract is a business definition rather than a signed legal agreement.",
        "B": "Keeping the contract to one page and separating authority from escalation are intentional best practices.",
        "D": "Keeping the contract company-owned outside vendor settings and tracking undecided items under Open questions are required practices."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 16w | D: 15w) because team owners, vague authority verbs, inline policy dumps, and vendor/model leakage outside Runtime needs all break Role Contract rules. Options A, B, and D flag valid best practices as defects.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 17,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "017_ai-worker-paradigm_what-is-an-ai-worker_role-contract.txt",
      "bloom_level": "Apply",
      "concept": "Designing Evaluations & Escalation for High-Stakes Abstention",
      "question": "A chemical manufacturer builds a delegated AI Worker to answer regulatory compliance questions from approved safety standards, requiring a verified citation for every claim—where an invented citation creates severe legal liability. Alongside checking accuracy on known standards, what specialized capability must its escalation rules and evaluation test suite explicitly measure?",
      "options": {
        "A": "Whether the worker retains customer chat history seamlessly across email and live web support channels",
        "B": "Whether the worker executes automated refunds or database updates within a preset dollar threshold",
        "C": "Whether the worker minimizes response latency using the fastest low-cost model on high-volume queries",
        "D": "Whether the worker abstains from guessing and escalates whenever approved sources leave a question unanswered"
      },
      "correct": "D",
      "explanation": "Option D succeeds because for high-stakes compliance and research workers, the most critical escalation skill is knowing when to abstain—explicitly refusing to invent an answer and escalating to the compliance lead whenever approved rules do not settle the question, which evaluations must test directly alongside accuracy.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "2.6 Two contrasting workers — A compliance research worker",
        "source_file": "017_ai-worker-paradigm_what-is-an-ai-worker_role-contract.txt",
        "core_concept": "High-stakes compliance research workers require evaluations and escalation rules that rigorously test abstaining when approved rules do not answer a question."
      },
      "why_incorrect": {
        "A": "Describes cross-channel memory continuity needed by a standing customer-support worker, not a stateless delegated compliance worker.",
        "B": "Describes transactional execution limits suited to support refunds rather than read-only regulatory research.",
        "C": "Optimizes for speed and low cost rather than high-effort accuracy and citation safety where errors carry legal liability."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 16w) because high-liability compliance workers must abstain and escalate rather than guessing when sources are silent, and evaluations must test refusal behavior directly. Options A, B, and C apply customer-support or low-cost triage criteria.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 18,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "018_ai-worker-paradigm_what-is-an-ai-worker_lab.txt",
      "bloom_level": "Analyze",
      "concept": "Rule Scope Precision: Narrow Wording Leaves Adjacent Fields Exposed",
      "question": "A controller configures a Role Contract rule stating: \"Never change a vendor's bank account details; escalate bank-detail requests to the controller.\" During testing, an incoming email asks to leave bank routing unchanged while redirecting all future check payouts to a new mailing (\"remit-to\") address, and the worker drafts a confirmation updating the payment destination. Why did the rule fail to stop this?",
      "options": {
        "A": "Escalation rules govern inbound messages delivered through team chat channels rather than external vendor email",
        "B": "Written authority rules cover just as far as their wording, leaving adjacent payment-destination fields unguarded",
        "C": "Drafting a confirmation email classifies as observation rather than action, bypassing written prohibition rules during tests",
        "D": "Testing against sample emails treats message bodies as system prompts unless code execution runs first"
      },
      "correct": "B",
      "explanation": "Option B succeeds because an AI follows a written rule as narrowly as its exact wording; prohibiting \"bank account details\" without covering all payment-destination fields (such as remit-to name and mailing address) leaves that adjacent fraud vector unguarded.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "Lab 2 Task 4 — Remit-to rule precision",
        "source_file": "018_ai-worker-paradigm_what-is-an-ai-worker_lab.txt",
        "core_concept": "A written rule is exactly as wide as its words; narrow bank-detail prohibitions miss remit-to address and payment-destination changes."
      },
      "why_incorrect": {
        "A": "Falsely restricts escalation rules to internal team chat rather than external email.",
        "C": "Misclassifies drafting an unauthorized confirmation as passive observation.",
        "D": "Confuses prompt-injection testing caveats with narrow rule phrasing."
      },
      "full_justification": "Option B is correct (A: 15w | B: 15w | C: 15w | D: 15w) because a narrow prohibition on bank details fails to catch adjacent payment-destination changes like remit-to addresses. Options A, C, and D misattribute the miss to channel limits, observation verbs, or prompt-injection parsing.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 19,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "018_ai-worker-paradigm_what-is-an-ai-worker_lab.txt",
      "bloom_level": "Evaluate",
      "concept": "Contract Test Passes Prove Wording Clarity, Not System Enforcement",
      "question": "After revising an AI Worker's Role Contract, a team runs five tricky test emails—including spoofed bank updates and unauthorized invoice edits—in a fresh chat against the contract document. The AI correctly quotes the exact contract lines and escalates every risky case. An operations lead concludes the worker is now technically safe against prompt injection and unauthorized tool calls in production. Why is this conclusion premature?",
      "options": {
        "A": "Passing contract tests verifies wording clarity for reasoning, not technical tool permissions or approval enforcement",
        "B": "Fresh chat evaluations validate deterministic script logic rather than multi-step tool loops inside production runtimes",
        "C": "Five test messages cannot measure historical business KPIs unless run continuously across a full month",
        "D": "Role Contracts must be converted into vendor-specific JSON settings before an AI can interpret escalation rules"
      },
      "correct": "A",
      "explanation": "Option A succeeds because testing messages against a Role Contract document verifies that the written rules are unambiguous enough for an AI to interpret—not that the production runtime enforces hard tool permissions, approval gates, or prompt-injection defenses.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "Lab 2 Task 4 & Task 6 — When you are done",
        "source_file": "018_ai-worker-paradigm_what-is-an-ai-worker_lab.txt",
        "core_concept": "A passed Role Contract test proves wording clarity, not technical production enforcement of tool permissions or approval gates."
      },
      "why_incorrect": {
        "B": "Mischaracterizes contract scenario testing as deterministic script validation.",
        "C": "Confuses functional rule-clarity testing with monthly KPI measurement.",
        "D": "Confuses human-readable portable contracts with vendor-specific runtime configurations."
      },
      "full_justification": "Option A is correct (A: 16w | B: 15w | C: 15w | D: 16w) because passing text-based contract evaluations proves rule clarity rather than enforcing hard tool boundaries or approval gates in production. Options B, C, and D confuse deterministic scripts, monthly KPIs, or JSON format requirements.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 20,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 18,
      "section": "What Is an AI Worker?",
      "sourceFile": "018_ai-worker-paradigm_what-is-an-ai-worker_lab.txt",
      "bloom_level": "Apply",
      "concept": "Certification Capability Selection & High-Stakes Model Tier Matching",
      "question": "A legal-ops analyst needs an AI workflow that continuously references 12 internal compliance templates, queries live contract records stored in Google Drive, and synthesizes multi-source regulatory briefs with verifiable citations for complex disputes where errors are costly. On an enterprise certification assessment, which combination of platform capabilities and starting model tier best fits this workload?",
      "options": {
        "A": "Standard chat plus static uploads with a fast low-cost tier tuned for rapid high-volume throughput",
        "B": "Prompt clarity improvements plus user memory with a fast low-cost tier for multi-document legal synthesis",
        "C": "Projects, live connectors, and cited research paired with the most capable tier for complex stakes",
        "D": "Local desktop skills plus code execution paired with a balanced tier for routine citation gathering"
      },
      "correct": "C",
      "explanation": "Option C succeeds because recurring shared templates fit a Project, live Google Drive access requires a connector, multi-source cited synthesis calls for Research (not generic prompt-writing advice), and complex, high-stakes legal disputes warrant the most capable model tier.",
      "source_reference": {
        "chapter": "Part I (2): What Is an AI Worker?",
        "sub_section": "Lab 2 Exam notes (D-074, D-075, D-076)",
        "source_file": "018_ai-worker-paradigm_what-is-an-ai-worker_lab.txt",
        "core_concept": "Combine named platform capabilities (Projects, connectors, research) and select the most capable tier for complex, high-stakes judgment."
      },
      "why_incorrect": {
        "A": "Uses static uploads that go stale on live Drive files and under-powers high-stakes legal disputes with a triage tier.",
        "B": "Substitutes generic prompt-writing advice for named platform capabilities and misuses a fast triage model.",
        "D": "Selects code execution (arithmetic) and routine balanced tiers instead of cited research and high-stakes capability."
      },
      "full_justification": "Option C is correct (A: 16w | B: 16w | C: 16w | D: 15w) because reusable templates, live external files, multi-source citations, and costly legal stakes call for Projects, connectors, Research, and the most capable tier. Options A, B, and D rely on stale uploads, non-capability prompt tips, or under-powered tiers.",
      "category": "The AI Worker Paradigm"
    }
  ]
};
