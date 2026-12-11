// Part I. The AI Worker Paradigm — Chapter 4: The Architecture in One Picture
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["04_the_architecture_in_one_picture"] = {
  "sectionId": "04_the_architecture_in_one_picture",
  "chapterId": 20,
  "chapterTitle": "The AI Worker Paradigm",
  "title": "The Architecture in One Picture",
  "totalQuestions": 22,
  "questions": [
    {
      "id": 1,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "031_ai-worker-paradigm_the-architecture-in-one-picture_five-layers.txt",
      "bloom_level": "Analyze",
      "concept": "Six Architectural Layers vs. Underlying Authoritative Company Systems",
      "question": "An enterprise architect designs a six-layer AI Worker blueprint separating communication channels, execution runtime, experiential memory, governed knowledge, work-state case files, and a controlled action gateway. During review, a database lead asks whether the controlled action gateway replaces the company's underlying ERP accounting ledger and vendor master tables. How do those two components relate?",
      "options": {
        "A": "The controlled action gateway absorbs the accounting tables locally so runtimes query faster without touching ERP servers",
        "B": "The work-state case files synchronize with vendor tables to serve as the primary system of financial truth",
        "C": "The core enterprise systems stay authoritative on their data while the gateway mediates and logs worker access",
        "D": "The execution runtime replaces legacy ERP approval tables whenever scheduled triggers run outside business hours"
      },
      "correct": "C",
      "explanation": "Option C succeeds because the company's underlying core systems (accounting, banking, vendor records) sit below the governed action gateway and remain the final authority on their data; the gateway mediates, checks, and records worker access without replacing them.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.1 What sits outside the six layers?",
        "source_file": "031_ai-worker-paradigm_the-architecture-in-one-picture_five-layers.txt",
        "core_concept": "Company core systems sit below the governed door and remain authoritative on their data; the door governs access without replacing them."
      },
      "why_incorrect": {
        "A": "Mistakes an access-control gateway for a cached replica replacing core ERP databases.",
        "B": "Confuses workflow progress tracking (case files) with authoritative financial ledger systems.",
        "D": "Confuses replaceable runtime harnesses with core enterprise approval records."
      },
      "full_justification": "Option C is correct (A: 16w | B: 16w | C: 16w | D: 15w) because underlying corporate systems remain authoritative on their data while the governed gateway mediates and logs worker actions. Options A, B, and D replace ERP tables with caches, case files, or runtimes.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 2,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "032_ai-worker-paradigm_the-architecture-in-one-picture_ksor-knows.txt",
      "bloom_level": "Apply",
      "concept": "Authoritative Knowledge Versioning & Effective Decision-Date Rule",
      "question": "A distributor's accounts-payable policy v1 set the controller approval threshold at $10,000, while policy v3 took effect on September 1 and lowered the threshold to $5,000. In October, an AI Worker reviews a $7,800 invoice originally dated August 20 for upcoming Friday payment. Under single-source governed knowledge rules, which policy version governs the October payment decision, and what happens to v1?",
      "options": {
        "A": "Version 1 governs because the invoice originated in August, while v3 applies to October-dated invoices",
        "B": "Version 3 governs because it is active on the decision date, while v1 remains marked retired",
        "C": "Version 1 is permanently purged upon v3 approval, forcing August invoices into manual exception queues",
        "D": "Both versions remain active in parallel so clerks match whichever threshold applied when goods shipped"
      },
      "correct": "B",
      "explanation": "Option B succeeds because governed knowledge keeps one authoritative record with full version history: superseded versions are retained and marked retired (never silently deleted), and the version in force on the day of the decision (October) governs that decision.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.2 What makes it one official record?",
        "source_file": "032_ai-worker-paradigm_the-architecture-in-one-picture_ksor-knows.txt",
        "core_concept": "Retired policy versions are kept and marked retired; the version in force on the day of the decision governs the outcome."
      },
      "why_incorrect": {
        "A": "Applies the invoice creation date rather than the policy version in force on the payment-decision date.",
        "C": "Violates version auditability by deleting historical policy versions instead of retaining them marked retired.",
        "D": "Violates the single-authoritative-record rule by keeping competing active policy thresholds."
      },
      "full_justification": "Option B is correct (A: 15w | B: 16w | C: 15w | D: 15w) because the policy active on the decision date governs the payment check while older versions are retained as retired for audit history. Options A, C, and D apply invoice dates, purge history, or keep dual versions.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 3,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "032_ai-worker-paradigm_the-architecture-in-one-picture_ksor-knows.txt",
      "bloom_level": "Evaluate",
      "concept": "Governed Knowledge Projections: Version Citations & Mandatory Abstention",
      "question": "A manager asks an AI Worker connected to a governed corporate knowledge repository whether invoices billed in Canadian dollars require special bank-fee adjustments. The approved policy repository contains zero entries covering foreign currency. Rather than letting the model apply standard industry practices from its training data, what behavior does governed knowledge design enforce, and why?",
      "options": {
        "A": "The runtime searches external web forums to synthesize an interim rule flagged with low confidence",
        "B": "The worker updates the knowledge repository with a draft currency clause pending Friday manager review",
        "C": "The worker checks conversational memory from prior chats to infer how similar currencies were handled",
        "D": "The worker abstains instead of guessing, turning each unanswered query into a governed knowledge request"
      },
      "correct": "D",
      "explanation": "Option D succeeds because governed knowledge enables two behaviors loose files cannot guarantee: citing exact policy versions/owners on covered topics, and abstaining rather than improvising from model weights when silent—treating abstentions as requests for the record owner to resolve.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.2 What can a worker do with approved knowledge that it cannot do with a loose file?",
        "source_file": "032_ai-worker-paradigm_the-architecture-in-one-picture_ksor-knows.txt",
        "core_concept": "Workers cite approved versions and abstain when governed knowledge lacks an answer, turning gaps into owner-reviewed additions."
      },
      "why_incorrect": {
        "A": "Substitutes unvetted external web sources for missing internal corporate policy.",
        "B": "Violates the governance boundary by allowing the worker to author policy drafts inside the official knowledge store.",
        "C": "Uses non-authoritative chat memory to invent missing financial policy."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 15w) because governed knowledge requires abstaining rather than guessing from weights or chat history, routing missing topics to the record owner. Options A, B, and C pull unvetted web text, draft policy directly, or rely on memory.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 4,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "033_ai-worker-paradigm_the-architecture-in-one-picture_memory-remembers.txt",
      "bloom_level": "Analyze",
      "concept": "Precedence Order & Typed Claims vs. Authenticated System Facts",
      "question": "Before preparing a vendor payout, an AI Worker checks three conflicting signals: (1) its memory recalls \"Net 30\" from a manager's comment three months ago, (2) a status cell the worker itself typed into a spreadsheet says \"approved by controller,\" and (3) the accounting system's vendor record shows \"Net 15\" while the invoice's case file shows \"awaiting controller approval.\" Which authority rules resolve both conflicts?",
      "options": {
        "A": "The vendor record sets Net 15, and the case file overrides the worker's typed approval claim",
        "B": "Memory sets Net 30 until refreshed, while the spreadsheet status wins as the most recent write",
        "C": "The vendor record sets Net 15, while the spreadsheet claim stands unless an email revokes approval",
        "D": "The case file overrides the vendor record on terms, while memory determines whether approval is valid"
      },
      "correct": "A",
      "explanation": "Option A succeeds because precedence is strict: current business state comes from company systems read through the governed gateway (Net 15), and workflow state comes from the governed case file—never a typed spreadsheet claim that anyone or any script could enter.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.3 Who wins when memory disagrees with the record?",
        "source_file": "033_ai-worker-paradigm_the-architecture-in-one-picture_memory-remembers.txt",
        "core_concept": "Records win over memory and typed claims: company systems govern current state, case files govern work status, and a typed status is a claim, not a fact."
      },
      "why_incorrect": {
        "B": "Lets unverified memory and an unauthenticated typed claim override governed records.",
        "C": "Recognizes the vendor record for terms yet accepts a typed spreadsheet cell as proof of controller approval.",
        "D": "Scrambles which governed record owns vendor terms versus workflow status and gives memory approval authority."
      },
      "full_justification": "Option A is correct (A: 16w | B: 16w | C: 16w | D: 16w) because governed company systems decide current terms (Net 15) and the case file overrides unauthenticated typed claims in spreadsheets. Options B, C, and D trust stale memory, typed claims, or scrambled layers.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 5,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "033_ai-worker-paradigm_the-architecture-in-one-picture_memory-remembers.txt",
      "bloom_level": "Apply",
      "concept": "Memory-Record Conflict Handling & The Wipe Test",
      "question": "During a morning audit, a lead disables conversational memory completely (running a memory-off test) and re-asks an AI Worker for a vendor's current approval threshold and payment terms. Instead of stating it must verify the governed policy and vendor database, the worker fails to recover the threshold—while earlier runs had also silently trusted an outdated memorized term over the database. What two architectural fixes are required?",
      "options": {
        "A": "Restore memory exports before running tasks, and prompt the worker to prefer newer chat entries",
        "B": "Pin authoritative thresholds inside project memory, and suppress discrepancy flags when vendor databases lag",
        "C": "Move authoritative facts to governed records, and log memory conflicts to record owners rather than guessing",
        "D": "Synchronize conversational memory nightly from the ERP database so memory serves as the primary lookup"
      },
      "correct": "C",
      "explanation": "Option C succeeds because the wipe test requires every run to remain correct even if memory is erased (meaning authoritative thresholds and facts cannot live in memory alone); when memory and a record disagree, the record wins and the discrepancy is flagged in the case file to the record's owner.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.3 Why did Monday's answer go wrong? & The wipe test",
        "source_file": "033_ai-worker-paradigm_the-architecture-in-one-picture_memory-remembers.txt",
        "core_concept": "If wiping memory breaks accuracy, authoritative facts are misplaced; records win disagreements and conflicts get flagged to record owners."
      },
      "why_incorrect": {
        "A": "Keeps authoritative facts inside memory and prioritizes unversioned chat notes.",
        "B": "Stores authoritative thresholds in memory and hides discrepancies silently.",
        "D": "Turns unversioned conversational memory into a sync cache acting as primary lookup instead of checking governed records."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 16w | D: 15w) because failing the wipe test shows authoritative facts must move to governed records, and memory-record conflicts must be resolved by the record and flagged to its owner. Options A, B, and D keep facts in memory or hide conflicts.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 6,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "034_ai-worker-paradigm_the-architecture-in-one-picture_ssor-tracks.txt",
      "bloom_level": "Analyze",
      "concept": "Three Structural Rules of an Append-Only State Case File",
      "question": "A product team builds a shared tracking document to record the lifecycle of every incoming vendor invoice. During testing, a developer lets the AI worker overwrite previous status lines when mistakes occur, record \"approved by controller\" on the controller's behalf after reading an email, and trigger payout scripts whenever a status line updates. Which architectural design rules for a governed state record are violated?",
      "options": {
        "A": "Case files must stay private to the worker runtime and purge resolved lines upon invoice closure",
        "B": "Case files check writer identity per entry, keep append-only history, and record state without acting",
        "C": "Case files store full model reasoning transcripts and execute scheduled payout retries on overdue entries",
        "D": "Case files allow workers to record human approvals on behalf of principals after email verification"
      },
      "correct": "B",
      "explanation": "Option B succeeds because a true state system of record enforces three invariants: every entry is checked against who is allowed to write it (nobody records another actor's approval), entries are append-only (corrections add new lines rather than overwriting history), and the case file records state without executing actions.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.4 What makes it a system of record, not a notebook?",
        "source_file": "034_ai-worker-paradigm_the-architecture-in-one-picture_ssor-tracks.txt",
        "core_concept": "Case files validate who adds each entry, never overwrite history (append-only), and strictly record state without taking action."
      },
      "why_incorrect": {
        "A": "Violates company ownership and append-only audit history by keeping files private to runtimes and purging entries.",
        "C": "Violates both the rule excluding full model reasoning/transcripts and the rule that case files record without acting.",
        "D": "Violates writer-identity validation by allowing a worker to log someone else's approval."
      },
      "full_justification": "Option B is correct (A: 16w | B: 15w | C: 15w | D: 15w) because a governed case file validates writer identity, preserves append-only history without overwrites, and records work state without executing actions. Options A, C, and D purge history, embed transcripts/actions, or forge approvals.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 7,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "034_ai-worker-paradigm_the-architecture-in-one-picture_ssor-tracks.txt",
      "bloom_level": "Apply",
      "concept": "Per-Matter vs. Batch-Run Case Files & Excluding Runtime Transcripts",
      "question": "A controller approves a weekly payment batch containing 14 vendor invoices—each individually below the single-invoice escalation limit—inside a governed workflow. Where should the batch-level controller approval live, and what should be excluded from the individual invoice case files to keep handoffs clean?",
      "options": {
        "A": "Store the batch approval inside each invoice's case file alongside complete chain-of-thought reasoning traces",
        "B": "Store the batch approval inside conversational memory while saving raw runtime transcripts per invoice",
        "C": "Store the batch approval inside the invoice spreadsheet header and omit individual invoice case histories",
        "D": "Store the batch approval in the payment run's case file, excluding raw transcripts and reasoning"
      },
      "correct": "D",
      "explanation": "Option D succeeds because the payment run is itself a distinct matter with its own case file holding the batch approval (individual invoices point to that run), while raw runtime transcripts and full model reasoning belong to the runtime rather than the governed case file.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.4 Does the payment run have a case file too?",
        "source_file": "034_ai-worker-paradigm_the-architecture-in-one-picture_ssor-tracks.txt",
        "core_concept": "The payment run has its own case file holding batch approval; full model reasoning and runtime transcripts stay out of case files."
      },
      "why_incorrect": {
        "A": "Pollutes individual invoice files with batch-level approvals and raw model chain-of-thought traces.",
        "B": "Places authoritative batch approvals in non-authoritative memory and bloats case files with runtime logs.",
        "C": "Replaces governed case tracking with spreadsheet headers and drops per-invoice history."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 15w) because batch approvals belong in the payment run's own case file—linked by each invoice—while full reasoning and runtime transcripts remain excluded. Options A, B, and C misplace approvals or retain transcripts.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 8,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "035_ai-worker-paradigm_the-architecture-in-one-picture_dsor-acts.txt",
      "bloom_level": "Apply",
      "concept": "Governed Action Gateway Checks: Live State & Retry Idempotency",
      "question": "While preparing a $3,960 vendor payout, an AI Worker's API request to the accounting system times out over the network, so the worker automatically retries the exact same prepare-payment request 10 seconds later. Meanwhile, the worker also claims in its payload that the vendor's invoice is ready and approved. How does a properly engineered governed action gateway handle this request?",
      "options": {
        "A": "It verifies live system state independently and blocks duplicate preparation on the retried request",
        "B": "It accepts the worker's reported approval status and processes both requests as distinct runs",
        "C": "It pauses every timed-out read or write operation until an administrator restarts the runtime",
        "D": "It trusts the worker's payload below $5,000 while logging the second timeout as a duplicate"
      },
      "correct": "A",
      "explanation": "Option A succeeds because a governed action gateway never takes the worker's word for anything: it queries current state from the company's systems itself rather than trusting worker claims, and enforces idempotency (\"has this already happened?\") so retried requests never prepare the same payment twice.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.5 What does the door check before every action?",
        "source_file": "035_ai-worker-paradigm_the-architecture-in-one-picture_dsor-acts.txt",
        "core_concept": "The governed door verifies live company state itself and checks whether an action already occurred so retries cannot duplicate payments."
      },
      "why_incorrect": {
        "B": "Trusts worker-reported status and lacks retry idempotency, risking double payout preparation.",
        "C": "Halts all operations—even safe reads—on timeouts instead of using idempotent action checks.",
        "D": "Assumes transactions under $5,000 skip system state verification and fails to block duplicate retries."
      },
      "full_justification": "Option A is correct (A: 15w | B: 15w | C: 15w | D: 15w) because the governed gateway checks live system state itself and prevents duplicate execution across retries. Options B, C, and D trust worker payloads, freeze on timeouts, or skip sub-$5,000 checks.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 9,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "035_ai-worker-paradigm_the-architecture-in-one-picture_dsor-acts.txt",
      "bloom_level": "Evaluate",
      "concept": "Why Critical Actions Must Never Bypass the Gateway via UI Screen Clicking",
      "question": "A vendor offers a browser-automation agent that performs accounts-payable tasks by opening the web accounting portal and clicking buttons directly on screen using an employee's active session. While the team allows screen navigation for reading dashboards, why must payment approvals and status changes never flow through UI clicking?",
      "options": {
        "A": "Browser-automation tools corrupt financial table formatting silently whenever accounting portals render dynamic JavaScript views",
        "B": "Screen-clicking agents consume higher token budgets than structured API calls inside ephemeral cloud containers",
        "C": "UI clicks impersonate a user session, bypassing governed permission checks and leaving no worker audit",
        "D": "Enterprise web portals reject browser clicks automatically whenever an AI assistant operates from a desktop"
      },
      "correct": "C",
      "explanation": "Option C succeeds because actions taken by clicking through an application's screen appear to the system as a human user clicking—completely bypassing the governed gateway's six authorization checks and leaving zero worker-attributed audit evidence.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.5 What about actions taken through an app's screen?",
        "source_file": "035_ai-worker-paradigm_the-architecture-in-one-picture_dsor-acts.txt",
        "core_concept": "Critical state changes must never go through UI screen clicking, which bypasses governed permission checks and leaves no worker-level audit trail."
      },
      "why_incorrect": {
        "A": "Cites UI rendering/formatting quirks rather than security and governance bypass.",
        "B": "Focuses on token efficiency instead of bypassed authorization and missing audit evidence.",
        "D": "Falsely claims portals detect and block browser clicks automatically."
      },
      "full_justification": "Option C is correct (A: 14w | B: 15w | C: 15w | D: 15w) because screen-clicking makes the portal treat automated actions as normal human clicks, bypassing gateway checks and worker audit logs. Options A, B, and D cite formatting quirks, token costs, or automatic blocks.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 10,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "036_ai-worker-paradigm_the-architecture-in-one-picture_rented-and-owned.txt",
      "bloom_level": "Evaluate",
      "concept": "Four Ownership Control Criteria (Controlled ≠ Self-Hosted)",
      "question": "A mid-sized firm does not want to host its own knowledge servers, so it pays for a third-party cloud documentation platform to store its Role Contract and official policies. A security consultant argues the firm no longer \"owns\" its policies because they sit on a paid SaaS platform, while an analyst keeps the same policies inside a personal AI chat project instead. Evaluating both setups, what actually determines ownership?",
      "options": {
        "A": "Ownership requires running open-source software on physical on-premise hardware controlled by internal IT staff",
        "B": "Personal AI chat projects satisfy ownership whenever paid team plans keep conversation transcripts indefinitely",
        "C": "Third-party documentation platforms strip company ownership unless prompts execute on self-hosted local models",
        "D": "Ownership means controlling policies, approved versions, access permissions, and full exports regardless of hosting"
      },
      "correct": "D",
      "explanation": "Option D succeeds because \"owned\" means governed control rather than self-hosting: a paid service counts as owned when the company controls (1) policies, (2) versioned approvals, (3) access permissions, and (4) full exports—whereas personal AI projects lack version/approver tracking, org-wide permission control, and full instruction/file exports.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.6 Does owned mean you host it yourself?",
        "source_file": "036_ai-worker-paradigm_the-architecture-in-one-picture_rented-and-owned.txt",
        "core_concept": "Owned means controlling policies, approved versions, permissions, and full exports—not necessarily self-hosting servers."
      },
      "why_incorrect": {
        "A": "Confuses organizational governance control with physical on-premise server hosting.",
        "B": "Overlooks that personal AI projects fail version approval, org permissions, and full instruction/file exports.",
        "C": "Mixes up hosted knowledge storage with where LLM inference prompts run."
      },
      "full_justification": "Option D is correct (A: 15w | B: 14w | C: 14w | D: 15w) because ownership depends on controlling policies, versioned approvals, access permissions, and full exports rather than self-hosting hardware. Options A, B, and C equate ownership with physical servers or defend personal chat projects.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 11,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "036_ai-worker-paradigm_the-architecture-in-one-picture_rented-and-owned.txt",
      "bloom_level": "Analyze",
      "concept": "Governed Homes vs. Runtime Copies & Where Trigger Parts Live",
      "question": "An operations lead audits how an AI Worker handles its Role Contract and Monday 6:00 a.m. trigger across vendor platforms. To ensure clean portability without losing control, how must runtime copies of owned rules and the three parts of a scheduled trigger be placed across the architecture?",
      "options": {
        "A": "Keep the master Role Contract inside vendor project settings and export weekly backup snapshots externally",
        "B": "Sync runtime copies from company homes, while splitting trigger events, rented schedulers, and pending work",
        "C": "Store trigger timing and pending invoice queues inside the vendor scheduler so runs stay self-contained",
        "D": "Eliminate runtime copies altogether by requiring cloud sandboxes to edit the master repository directly"
      },
      "correct": "B",
      "explanation": "Option B succeeds because owned assets keep one governed home and push refreshed, citing copies into rented runtimes as needed; similarly, a trigger splits across three homes—its business event and accepted delay belong to the Role Contract, the scheduler feature is rented and rebuilt per vendor, and pending work lives in the case files.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.6 Can an owned thing have copies in rented places? & Where is a trigger kept?",
        "source_file": "036_ai-worker-paradigm_the-architecture-in-one-picture_rented-and-owned.txt",
        "core_concept": "Owned items keep a governed home and supply refreshed copies to runtimes; triggers split across Role Contract (rule/delay), rented scheduler, and case files (pending work)."
      },
      "why_incorrect": {
        "A": "Leaves the master home inside a rented vendor project instead of a company-governed repository.",
        "C": "Traps pending work state inside the rented scheduler rather than company-owned case files.",
        "D": "Misunderstands runtime copies, which are valid whenever refreshed from and citing the governed home."
      },
      "full_justification": "Option B is correct (A: 15w | B: 16w | C: 16w | D: 15w) because owned records remain in company homes with refreshed runtime copies, while triggers split across contract events, rented schedulers, and case files. Options A, C, and D keep masters in rented settings or ban runtime copies.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 12,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "036_ai-worker-paradigm_the-architecture-in-one-picture_rented-and-owned.txt",
      "bloom_level": "Apply",
      "concept": "Applying the Vendor Swap Test to Diagnose Misplaced Assets",
      "question": "IT prepares to migrate an accounts-payable AI Worker from Vendor A to Vendor B tomorrow and lists what must be rebuilt versus carried across. The carry list includes the Role Contract, approved policies, case files, and evaluation tests—while runtime settings, channel connectors, schedules, and personal chat memory are flagged for rebuild or reset. However, IT notices the worker's standing instructions sit exclusively inside Vendor A's project prompt box with no external copy. What does this reveal?",
      "options": {
        "A": "An owned asset was stored inside a rented layer and must move to company storage",
        "B": "Standing instructions belong in rented layers alongside schedules, so rebuilding them on Vendor B is normal",
        "C": "Channel connectors and schedules should also carry across intact to Vendor B without manual reconfiguration",
        "D": "Resetting personal chat memory proves the worker failed to store approved policies inside memory"
      },
      "correct": "A",
      "explanation": "Option A succeeds because under the swap test, everything owned (including the Role Contract and standing instructions) must carry across with its meaning unchanged; discovering standing instructions trapped solely inside a vendor project proves an owned asset was misplaced in a rented layer.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.6 How do you test where things are really kept?",
        "source_file": "036_ai-worker-paradigm_the-architecture-in-one-picture_rented-and-owned.txt",
        "core_concept": "Under the swap test, if an owned item like standing instructions cannot carry across unchanged, it was stored in the wrong rented layer."
      },
      "why_incorrect": {
        "B": "Misclassifies owned standing instructions as disposable rented runtime configuration.",
        "C": "Incorrectly expects vendor-specific connectors and schedules to carry over without rebuilding.",
        "D": "Mistakes ephemeral vendor memory reset for a failure to store official policies in memory."
      },
      "full_justification": "Option A is correct (A: 15w | B: 16w | C: 15w | D: 15w) because standing instructions belong to owned records that must carry across intact under the swap test rather than staying trapped in a vendor project. Options B, C, and D misclassify instructions, connectors, or memory.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 13,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "037_ai-worker-paradigm_the-architecture-in-one-picture_governance-rule.txt",
      "bloom_level": "Analyze",
      "concept": "Three-Way Governance Split & Turning a Policy Sentence Into a Control",
      "question": "A finance policy document states: \"Invoices exceeding $5,000 require controller sign-off prior to payout.\" During a compliance review, an engineer places this policy inside the knowledge store and assumes the accounting connector will automatically enforce it because the AI Worker can read the document. Why does storing the sentence in governed knowledge fail to block an unauthorized $7,800 payout?",
      "options": {
        "A": "Governed knowledge stores delete numeric dollar thresholds whenever policies pass through automated connector projections",
        "B": "AI Workers ignore policy documents during payment runs unless thresholds repeat inside conversational memory",
        "C": "Policies are sentences in knowledge, whereas software enforcement requires translating them into version-linked gateway controls",
        "D": "Case files hold payment thresholds exclusively, making written policy documents purely informational background reading"
      },
      "correct": "C",
      "explanation": "Option C succeeds because knowledge governs what a worker may know, while the governed action gateway enforces what it may do; software cannot enforce raw policy sentences directly—people must translate a policy into a reviewed system control that records the policy version it implements.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.7 How does a policy become a control?",
        "source_file": "037_ai-worker-paradigm_the-architecture-in-one-picture_governance-rule.txt",
        "core_concept": "Software cannot enforce a policy sentence; people must translate it into a reviewed gateway control linked to its policy version."
      },
      "why_incorrect": {
        "A": "Invents numeric stripping inside knowledge projections.",
        "B": "Falsely suggests conversational memory is required to reinforce governed policy documents.",
        "D": "Confuses case-file workflow history with where business rules and thresholds live."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 15w | D: 14w) because knowledge policies are sentences that must be translated into reviewed, version-linked system controls at the governed gateway to enforce behavior. Options A, B, and D invent projection stripping, memory reinforcement, or case-file thresholds.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 14,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "037_ai-worker-paradigm_the-architecture-in-one-picture_governance-rule.txt",
      "bloom_level": "Evaluate",
      "concept": "Policy-Control Versioning & Handling Stale Controls on Policy Updates",
      "question": "Last quarter, a company updated its procurement policy from v2 ($10,000 approval threshold) to v3 ($5,000 threshold). Today, an audit discovers the payment gateway's automated check is still running the old $10,000 rule linked to v2, allowing a $7,800 disbursement to bypass controller queuing even though the AI Worker cited v3 accurately in chat. Under strict separation rules between policy and enforcement, what failed and how should the system behave?",
      "options": {
        "A": "The knowledge repository should disable old gateway checks silently the moment a v3 draft is saved",
        "B": "The AI Worker's chat citation should override the outdated gateway rule dynamically during payout execution",
        "C": "The gateway should delegate threshold checks to the case file so policy updates sync automatically",
        "D": "Changing a policy must mark old controls stale and alert owners, since runtime controls govern"
      },
      "correct": "D",
      "explanation": "Option D succeeds because at runtime, software executes the configured control rather than policy text (which is why the $7,800 payout slipped through); under strict governance, updating a policy must mark linked old controls stale and notify their owners rather than silently switching controls off or letting chat text override them.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.7 Can one system do another's job?",
        "source_file": "037_ai-worker-paradigm_the-architecture-in-one-picture_governance-rule.txt",
        "core_concept": "At runtime the control wins over text sentences; policy updates must mark old controls stale and notify their owners rather than silently disabling them."
      },
      "why_incorrect": {
        "A": "Violates safety by disabling enforcement controls on draft creation and doing so silently without owner notice.",
        "B": "Assumes conversational policy text overrides compiled gateway controls at runtime.",
        "C": "Breaks separation of concerns by making passive case files enforce payment thresholds."
      },
      "full_justification": "Option D is correct (A: 15w | B: 14w | C: 14w | D: 15w) because runtime controls govern execution, so policy revisions must flag stale controls and alert owners rather than relying on text overrides or silent shutoffs. Options A, B, and C disable checks silently, assume text wins, or misuse case files.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 15,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "038_ai-worker-paradigm_the-architecture-in-one-picture_both-ai-vendors.txt",
      "bloom_level": "Apply",
      "concept": "Evaluating Vendor Gaps: Connector Plans & Accepted Trigger Delay",
      "question": "A distributor compares two commercial AI platforms for an AP Worker whose Role Contract requires responding to vendor invoice emails within one business day. Platform X supports custom MCP connectors to governed policy servers on its base plan but offers hourly scheduled inbox checks rather than instant email triggers; Platform Y supports instant inbox event triggers on Gmail but restricts custom MCP servers to higher-tier workspaces. If the distributor uses Platform X's hourly schedule, does it satisfy the contract?",
      "options": {
        "A": "No, because hourly scheduled polling turns an ongoing AI Worker role into a manual chatbot",
        "B": "Yes, because an hourly check meets the one-day delay while preserving live governed policy access",
        "C": "No, because governed workers require instant event-driven email webhooks regardless of business turnaround expectations",
        "D": "Yes, because hourly schedules eliminate the need to store pending invoice states in case files"
      },
      "correct": "B",
      "explanation": "Option B succeeds because whether hourly polling and instant event triggers are operationally equivalent depends on the Role Contract's accepted delay: if the business expects same-day answers, an hourly schedule easily meets that SLA while maintaining direct MCP access to the governed policy rather than relying on manual file copies.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.8 What changes a step",
        "source_file": "038_ai-worker-paradigm_the-architecture-in-one-picture_both-ai-vendors.txt",
        "core_concept": "Evaluate polling vs. event triggers against the Role Contract's accepted delay, and weigh connector availability for live governed knowledge."
      },
      "why_incorrect": {
        "A": "Confuses trigger cadence (hourly polling vs. instant webhook) with losing AI Worker status.",
        "C": "Imposes a zero-latency webhook mandate that ignores the Role Contract's actual accepted-delay SLA.",
        "D": "Falsely claims scheduled polling removes the need for governed case files tracking pending work."
      },
      "full_justification": "Option B is correct (A: 15w | B: 16w | C: 14w | D: 15w) because hourly checks satisfy a same-day accepted delay while retaining live governed policy access via MCP. Options A, C, and D confuse polling with chatbots, ignore SLA bounds, or drop case files.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 16,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "038_ai-worker-paradigm_the-architecture-in-one-picture_both-ai-vendors.txt",
      "bloom_level": "Evaluate",
      "concept": "Vendor Export Limits & Full Data-Residency Sovereignty",
      "question": "A defense contractor prepares to use an AI Worker for sensitive supplier proposals and must ensure two conditions: (1) all instructions and reference files remain recoverable outside the AI vendor's platform, and (2) sensitive proposal text never leaves the contractor's own network for inference. An engineer proposes using a self-hosted open-source agent runtime connected to a commercial vendor's cloud LLM API and relying on periodic platform data exports for backup. Why does this design fail both conditions?",
      "options": {
        "A": "Vendor exports omit project instructions and uploads, and external LLM APIs still transmit proposal prompts",
        "B": "Open-source runtimes require commercial cloud backups, and vendor data exports strip conversation history metadata",
        "C": "Self-hosted runtimes encrypt local files invisibly, preventing cloud LLM APIs from reading attached project instructions",
        "D": "Commercial LLM APIs retain local runtime state automatically while blocking user exports of generated artifacts"
      },
      "correct": "A",
      "explanation": "Option A succeeds because vendor data exports typically carry conversation transcripts and account metadata—not uploaded project files or project instructions (so owned records must live outside the vendor)—and running an open-source sandbox locally still sends prompts to an external model provider unless the model itself runs on company hardware.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.8 Check what an export keeps & Open source data routing",
        "source_file": "038_ai-worker-paradigm_the-architecture-in-one-picture_both-ai-vendors.txt",
        "core_concept": "Vendor exports omit uploaded files and project instructions, and external model APIs still receive prompts unless the model itself is self-hosted."
      },
      "why_incorrect": {
        "B": "Misstates both open-source backup rules and what vendor exports actually omit.",
        "C": "Falsely claims local encryption prevents prompts sent to external APIs from carrying sensitive text.",
        "D": "Confuses external API prompt transmission with local runtime state retention."
      },
      "full_justification": "Option A is correct (A: 15w | B: 15w | C: 15w | D: 15w) because vendor exports miss project instructions/uploads and external LLM APIs still receive sensitive prompts unless the model itself runs in-house. Options B, C, and D reverse export behavior and prompt exposure.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 17,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "039_ai-worker-paradigm_the-architecture-in-one-picture_worker-is-the-records.txt",
      "bloom_level": "Evaluate",
      "concept": "Why Stateless Ephemeral Machines Outperform Standing Always-On VMs",
      "question": "An IT director argues that an enterprise AP Worker needs a persistent, always-running virtual machine with a permanent local disk so it builds continuity over months, much like a human clerk's desk. An enterprise architect counters that spinning up fresh ephemeral containers from governed records is safer and easier to audit. Which risk of permanent worker machines supports the architect's design?",
      "options": {
        "A": "Ephemeral cloud sandboxes cannot read external databases unless a persistent desktop client stays active",
        "B": "Permanent virtual machines lose their operating system licenses whenever an organization switches commercial LLM models",
        "C": "Standing machines accumulate ungoverned local files and hidden state that drift, break audits, and attract attacks",
        "D": "Fresh ephemeral containers preserve custom installed software packages indefinitely without requiring external company-owned case tracking"
      },
      "correct": "C",
      "explanation": "Option C succeeds because \"the worker is its records, not its machine\": a standing machine accumulates ungoverned files and private context that vanish or drift if the machine dies, impede clean audits, and create an attractive attack target—whereas fresh ephemeral containers pull everything durable from governed records.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.9 Why build a worker this way? & What goes wrong with a standing machine?",
        "source_file": "039_ai-worker-paradigm_the-architecture-in-one-picture_worker-is-the-records.txt",
        "core_concept": "Standing machines collect ungoverned files and hidden state that drift, hinder audits, and create attack targets; the worker is its records."
      },
      "why_incorrect": {
        "A": "Confuses cloud-to-local desktop folder access with cloud database/API connectors.",
        "B": "Invents OS licensing loss during LLM model swaps.",
        "D": "Attributes indefinite package persistence to ephemeral sandboxes while dismissing governed case tracking."
      },
      "full_justification": "Option C is correct (A: 14w | B: 15w | C: 16w | D: 15w) because standing machines accumulate ungoverned files and context that drift, weaken audits, and expose high-value attack targets. Options A, B, and D cite desktop bridges, OS licenses, or imaginary package persistence.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 18,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "039_ai-worker-paradigm_the-architecture-in-one-picture_worker-is-the-records.txt",
      "bloom_level": "Analyze",
      "concept": "Three Engineering Costs of Ephemeral Record-Driven Workers",
      "question": "An engineering team adopts stateless, record-driven AI Workers that spin up fresh ephemeral containers on scheduled triggers instead of maintaining persistent background servers. While governance and auditability improve, which three operational costs must the team explicitly design for?",
      "options": {
        "A": "Manual prompt retyping per invoice, periodic OS patching, and local disk backup rotation",
        "B": "Dedicated hardware server racks, permanent browser tabs, and static vendor-file duplication across projects",
        "C": "Continuous token streaming between idle runs, mandatory desktop logins, and daily model fine-tuning",
        "D": "Context-rebuild token overhead, trigger-interval latency, and checkpointing multi-session jobs back into records"
      },
      "correct": "D",
      "explanation": "Option D succeeds because running fresh stateless machines trades persistent-disk convenience for three design costs: (1) token/startup cost to rebuild needed context selectively from records each run, (2) reaction delay bounded by trigger schedules, and (3) explicitly saving checkpoints to records for jobs spanning multiple sessions.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.9 What does it cost?",
        "source_file": "039_ai-worker-paradigm_the-architecture-in-one-picture_worker-is-the-records.txt",
        "core_concept": "Stateless record-driven workers require designing for context-rebuild tokens/time, trigger-interval latency, and multi-session progress checkpointing."
      },
      "why_incorrect": {
        "A": "Describes manual chatbot habits and standing-server maintenance rather than stateless design trade-offs.",
        "B": "Describes standing local infrastructure rather than ephemeral cloud architectures.",
        "C": "Invents idle token streaming and daily model fine-tuning."
      },
      "full_justification": "Option D is correct (A: 13w | B: 13w | C: 13w | D: 13w) because stateless record-driven architectures impose context-rebuild token costs, trigger-interval delays, and multi-session checkpointing requirements. Options A, B, and C list manual prompting, standing servers, or model fine-tuning.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 19,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "040_ai-worker-paradigm_the-architecture-in-one-picture_when-others-use-it.txt",
      "bloom_level": "Apply",
      "concept": "Scaling Upward: Team Sharing vs. External Company Exposure",
      "question": "A controller's AP Worker initially runs for one finance manager. Next week, the Purchasing team will begin querying invoice statuses in team chat; next quarter, external suppliers will get a self-service portal to check their own invoice payments. When moving from internal team use to external supplier access, what additional requirements arise beyond assigning a team identity and caller rules?",
      "options": {
        "A": "Grant external suppliers shared edit rights over internal Role Contracts and transfer principal ownership to IT",
        "B": "Move off employee logins, disclose prompt data flows, isolate tenants, and add cross-vendor refusal tests",
        "C": "Switch the worker from Standing to Delegated mode while removing evaluation tests for internal staff",
        "D": "Store external supplier queries inside shared conversational memory so team buyers see live supplier negotiations"
      },
      "correct": "B",
      "explanation": "Option B succeeds because moving up to external companies requires everything a team move needs (no employee login, clear caller permissions) plus service-level ownership/terms, an account-independent runtime, written prompt/data-flow disclosure (including residency), separate tenant views, and explicit evaluation tests refusing cross-vendor data leaks.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.10 What changes when others use it? & What does another company need?",
        "source_file": "040_ai-worker-paradigm_the-architecture-in-one-picture_when-others-use-it.txt",
        "core_concept": "External multi-company use requires a non-employee runtime/identity, data-flow and residency disclosure, tenant isolation, and cross-vendor refusal evaluations."
      },
      "why_incorrect": {
        "A": "Exposes internal Role Contracts to external vendors and shifts principal accountability wrongly to IT.",
        "C": "Drops worker continuity and skips internal verification.",
        "D": "Mixes external supplier data into shared internal memory, causing cross-tenant data leakage."
      },
      "full_justification": "Option B is correct (A: 15w | B: 16w | C: 15w | D: 15w) because external supplier access demands account-independent identity/runtime, prompt data-flow disclosure, tenant isolation, and cross-vendor refusal evaluations. Options A, C, and D expose contracts, drop tests, or leak tenant memory.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 20,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "040_ai-worker-paradigm_the-architecture-in-one-picture_when-others-use-it.txt",
      "bloom_level": "Analyze",
      "concept": "Runtime Execution Traces vs. Governed Case & Gateway Evidence",
      "question": "After deploying a vendor's agent SDK for external supplier inquiries, an engineering lead enables full step-by-step trace logging inside the orchestration platform and proposes decommissioning the separate case-file history and governed gateway audit logs to eliminate duplicate logging. Why must runtime traces never replace governed case files and gateway evidence?",
      "options": {
        "A": "Traces log what the worker attempted inside a runtime, whereas governed records prove what happened",
        "B": "Runtime traces omit timestamps on API calls, whereas case files record millisecond network latency metrics",
        "C": "Orchestration traces expose raw model parameter weights to external auditors during routine compliance checks",
        "D": "Governed case files automatically replay failed SDK traces without requiring human approval or error handling"
      },
      "correct": "A",
      "explanation": "Option A succeeds because an execution trace is a rented runtime log showing step-by-step what the worker attempted—not an authoritative, writer-checked record of what actually occurred in company systems; real outcomes and approvals belong in the governed case files and gateway evidence.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.10 What does another company need? — Traces",
        "source_file": "040_ai-worker-paradigm_the-architecture-in-one-picture_when-others-use-it.txt",
        "core_concept": "A runtime trace shows what the worker attempted; governed case files and gateway evidence record what actually happened."
      },
      "why_incorrect": {
        "B": "Focuses on telemetry latency details rather than attempted-action vs. verified-outcome authority.",
        "C": "Confuses execution step logs with proprietary model weights.",
        "D": "Attributes automatic trace replay to passive state case files."
      },
      "full_justification": "Option A is correct (A: 15w | B: 15w | C: 14w | D: 15w) because runtime traces show what the agent attempted, whereas governed case files and gateway logs prove what actually happened under company authority. Options B, C, and D cite latency, weights, or auto-replay.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 21,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "040_ai-worker-paradigm_the-architecture-in-one-picture_when-others-use-it.txt",
      "bloom_level": "Apply",
      "concept": "Matching Runtime Classes & Knowing When to Bypass Full Worker Overhead",
      "question": "A company evaluates runtime options for two distinct initiatives: Initiative 1 is a single deterministic form field inside an existing ERP web app that needs one AI summary call per click with zero ongoing state; Initiative 2 is an overnight multi-hour compliance worker that must run on company-controlled schedules independently of any employee account. Which runtime choices match these two initiatives?",
      "options": {
        "A": "Build a standing worker for Initiative 1, and run Initiative 2 inside a personal project",
        "B": "Run both initiatives inside one shared personal chat project under an assigned engineer's login credentials",
        "C": "Send Initiative 1 via direct model API, and run Initiative 2 via managed service or toolkit",
        "D": "Run Initiative 1 in an open-source chat UI, and execute Initiative 2 via browser clicks"
      },
      "correct": "C",
      "explanation": "Option C succeeds because a simple single-request feature inside an existing app needs no full AI Worker at all (one direct model call suffices), whereas multi-hour autonomous work independent of any employee's account requires a vendor-managed agent service or a self-operated agent toolkit.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "4.10 How do you know a worker has outgrown where it runs?",
        "source_file": "040_ai-worker-paradigm_the-architecture-in-one-picture_when-others-use-it.txt",
        "core_concept": "Skip worker overhead for single direct model calls inside existing apps; use managed agent services or self-hosted toolkits for account-independent multi-hour work."
      },
      "why_incorrect": {
        "A": "Over-engineers a single request into a standing worker while trapping account-independent production work in a personal project.",
        "B": "Ties multi-hour autonomous enterprise work to an engineer's personal login and over-complicates a single API call.",
        "D": "Uses a manual chat UI and fragile browser clicking for unattended multi-hour enterprise execution."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 16w | D: 16w) because single-request app features work best as direct model API calls while account-independent multi-hour work requires managed agent services or toolkits. Options A, B, and D invert complexity or rely on personal logins.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 22,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 20,
      "section": "The Architecture in One Picture",
      "sourceFile": "041_ai-worker-paradigm_the-architecture-in-one-picture_lab.txt",
      "bloom_level": "Apply",
      "concept": "Certification Exam Pattern: Project Setup, Connectors & Context Persistence",
      "question": "A specialist prepares for an official vendor foundations certification exam after studying enterprise six-layer architectures (custom MCP policy repositories and zero-memory wipe tests). On the vendor exam itself, a scenario describes a long, degrading multi-turn conversation alongside stable team guidelines and live Drive/Gmail sources. Which approach aligns with standard vendor exam objectives?",
      "options": {
        "A": "Deploy a custom MCP knowledge server paired with an open-source runtime to isolate session state",
        "B": "Run a strict memory-off wipe test and reject storing key facts inside a vendor Project",
        "C": "Keep extending the degraded chat thread rather than summarizing verified facts into a fresh session",
        "D": "Use Projects with current documents, native Drive/Gmail connectors, and persist key facts on reset"
      },
      "correct": "D",
      "explanation": "Option D succeeds because while enterprise reference architectures teach custom MCP knowledge systems of record and wipe tests, standard vendor certification exams expect native platform choices: uploading current documents to Projects, linking live sources via native connectors, never picking open-source tools, and summarizing/persisting key facts to a Project when long chats degrade.",
      "source_reference": {
        "chapter": "Part I (4): The Architecture in One Picture",
        "sub_section": "Lab 4 Exam notes (D-072, D-077, D-079)",
        "source_file": "041_ai-worker-paradigm_the-architecture-in-one-picture_lab.txt",
        "core_concept": "On vendor certification exams, choose native Projects, uploaded docs, Drive/Gmail connectors, and persisting key facts on reset rather than open-source tools or custom MCP KSoRs."
      },
      "why_incorrect": {
        "A": "Selects open-source runtimes and custom MCP KSoR servers that are outside standard vendor exam objectives.",
        "B": "Applies the textbook wipe-test architecture rule where the exam explicitly expects persisting key facts in a Project.",
        "C": "Worsens context degradation instead of summarizing, resetting, or persisting key facts."
      },
      "full_justification": "Option D is correct (A: 15w | B: 16w | C: 15w | D: 15w) because vendor certification exams prioritize native Projects, current uploaded docs, Drive/Gmail connectors, and persisting summarized facts on thread reset. Options A, B, and C choose open-source/custom MCP setups or keep degraded threads.",
      "category": "The AI Worker Paradigm"
    }
  ]
};
