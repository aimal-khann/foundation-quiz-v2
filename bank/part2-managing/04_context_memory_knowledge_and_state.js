// Part II. Managing AI Workers — Chapter 8: Context, Memory, Knowledge and State
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["04_context_memory_knowledge_and_state"] = {
  "sectionId": "04_context_memory_knowledge_and_state",
  "chapterId": 24,
  "chapterTitle": "Managing AI Workers",
  "title": "Context, Memory, Knowledge and State",
  "totalQuestions": 18,
  "questions": [
    {
      "id": 1,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "024_managing-ai-workers_context-memory-knowledge-and-state_five-places.txt",
      "bloom_level": "Analyze",
      "concept": "Five Information Sources: Rules vs. Point-in-Time State Snapshots",
      "question": "An accounts-payable worker answers two questions inside a project: (1) \"What dollar threshold triggers controller sign-off?\" and (2) \"Has supplier invoice 5149 been paid yet?\" It answers \"No, on hold\" from an uploaded status export dated October 23, even though the ERP paid the invoice on October 30. Why does a static project file safely answer Question 1 (if approved) while failing Question 2?",
      "options": {
        "A": "Uploaded project exports lose read permissions after seven days unless re-attached inside a fresh chat",
        "B": "Workers read policy rules directly from memory while reserving project files strictly for payment lists",
        "C": "Approved rules persist until amended by authority, whereas state files turn stale upon system updates",
        "D": "Anything placed inside a worker's active context window gains equal authority regardless of source origin"
      },
      "correct": "C",
      "explanation": "Option C succeeds because authoritative rules remain valid until an authorized owner updates them, whereas business state (paid vs. unpaid) changes continuously—making any exported file a point-in-time snapshot that goes stale the moment the underlying ERP system changes; moreover, authority depends on where a fact originated (live ERP system), not merely entering the context window.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.1 Five places an answer comes from & One fact, one authority",
        "source_file": "024_managing-ai-workers_context-memory-knowledge-and-state_five-places.txt",
        "core_concept": "Rules endure until changed by authority; exported state files are point-in-time snapshots that cannot settle current system truth."
      },
      "why_incorrect": {
        "A": "Invents a seven-day file permission expiry instead of distinguishing static snapshots from live system state.",
        "B": "Reverses authority—memory never governs policy rules, and static files cannot settle live payment statuses.",
        "D": "Confuses visibility inside the context window with source authority."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 15w | D: 15w) because approved policy rules persist until amended while state exports become outdated snapshots as soon as live systems change. Options A, B, and D invent expiry timers, trust memory for policy, or ignore source origin.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 2,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "025_managing-ai-workers_context-memory-knowledge-and-state_context-window.txt",
      "bloom_level": "Evaluate",
      "concept": "Context-Window Condensation & Why Larger Windows Only Delay Loss",
      "question": "In week 1 of an ongoing workspace thread, an office manager types: \"Flag every non-USD invoice to the controller.\" By week 6, after dozens of invoice discussions, uploaded files, and tool outputs, the worker silently stops flagging Canadian-dollar invoices. An engineer recommends migrating the same ongoing thread onto a newer model with a 1-million-token context window so chat rules stay intact. Why is that fix inadequate?",
      "options": {
        "A": "Larger context windows delay saturation rather than preventing silent loss when long chats condense turns",
        "B": "One-million-token models drop earlier user instructions automatically whenever dense PDF files enter the active turn",
        "C": "Conversational rules migrate automatically into personal account memory once long chat transcripts pass half capacity",
        "D": "Workers fetch historical turn rules outside the active context window whenever newer flagship models run"
      },
      "correct": "A",
      "explanation": "Option A succeeds because everything—standing instructions, files, memory, tool outputs, and conversation history—competes inside a finite context window; when a chat grows long, older messages get summarized/condensed without warning you which details dropped, and nothing outside the window exists for the model—meaning larger windows postpone rather than eliminate rule loss.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.2 Why does a long chat lose a rule?",
        "source_file": "025_managing-ai-workers_context-memory-knowledge-and-state_context-window.txt",
        "core_concept": "Long chats silently drop details during condensation; bigger context windows only delay the need to persist rules outside the chat."
      },
      "why_incorrect": {
        "B": "Misstates why rules drop—PDFs compete for space, rather than triggering automatic rule deletion on upload.",
        "C": "Falsely guarantees automatic promotion of chat rules into authoritative memory.",
        "D": "Falsely claims models can read unretrieved chat turns outside their active context window."
      },
      "full_justification": "Option A is correct (A: 15w | B: 15w | C: 14w | D: 14w) because larger context windows postpone saturation without stopping silent rule loss during long-thread condensation. Options B, C, and D invent PDF triggers, automatic memory promotion, or out-of-window reading.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 3,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "025_managing-ai-workers_context-memory-knowledge-and-state_context-window.txt",
      "bloom_level": "Apply",
      "concept": "Choosing Among Restart, Summarize, Persist & Rely on Memory",
      "question": "A school operations manager runs a project with two needs: (1) a finished Monday parent newsletter where Tuesday's new announcement shares zero context with Monday's topic, yet restarting brings back an old canceled room-change note from earlier chats, and (2) an unfinished multi-week spring schedule chat that has grown bloated and noisy. Which interventions match both situations?",
      "options": {
        "A": "Summarize Monday's finished thread, and keep appending Tuesday's edits into the bloated schedule chat",
        "B": "Persist Tuesday's one-off announcement in project instructions, and rely on memory for the spring schedule",
        "C": "Rely on automatic summarization for the spring schedule without inspecting what the handover note omits",
        "D": "Restart the finished task while pruning stale project memory, and verify a handover summary for 2"
      },
      "correct": "D",
      "explanation": "Option D succeeds because finished tasks needing no prior history should **restart** in a fresh chat (deleting any stale side-topic line from project memory if it resurfaces), whereas ongoing unfinished work in a long chat should **summarize** into a structured handover note—which the human must read and correct before starting the new thread, because anything dropped stays dropped.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.2 What do you do when a conversation grows long?",
        "source_file": "025_managing-ai-workers_context-memory-knowledge-and-state_context-window.txt",
        "core_concept": "Restart finished tasks (pruning stale project memory if side topics recur), and review/correct handover summaries before continuing long ongoing tasks."
      },
      "why_incorrect": {
        "A": "Carries unnecessary history into an unrelated task while leaving the bloated thread un-summarized.",
        "B": "Pollutes standing instructions with a one-off announcement and trusts unapproved memory with active schedule state.",
        "C": "Skips human verification of the handover note, letting dropped rules or canceled room changes vanish silently."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 16w) because finished tasks warrant restarting plus pruning recurring stale project memory, while long ongoing threads need a human-verified handover summary. Options A, B, and C keep bloated threads, misplace one-offs, or trust unverified summaries.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 4,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "025_managing-ai-workers_context-memory-knowledge-and-state_context-window.txt",
      "bloom_level": "Evaluate",
      "concept": "Memory Hygiene: Monthly Audits, Scoped Projects & Incognito Limits",
      "question": "Before the controller finalizes next year's spending limit, an analyst wants to explore three hypothetical approval thresholds (`$7,500`, `$10,000`, and `$15,000`) against sample confidential vendor invoices. She opens an incognito (temporary) chat outside the accounts-payable project—believing this keeps test numbers out of project memory AND makes it safe to paste restricted data. Evaluate both beliefs.",
      "options": {
        "A": "Incognito chats still feed project memory silently, while guaranteeing zero vendor retention of uploaded invoices",
        "B": "Incognito chats keep speculative thresholds out of memory, yet do not make confidential data safe",
        "C": "Testing thresholds inside the main project blocks memory updates automatically unless users click save",
        "D": "Project memory scopes isolate test scenarios across client folders while erasing vendor data upon close"
      },
      "correct": "B",
      "explanation": "Option B succeeds because incognito/temporary chats prevent speculative \"what-if\" figures from polluting account or project memory (unlike testing inside the AP project, where memory might save `$10,000` as policy); however, incognito controls what is **remembered**, not what was **disclosed** to the platform (temporary server retention still applies), so it never makes restricted data safe to share.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.2 How do you keep memory in its place?",
        "source_file": "025_managing-ai-workers_context-memory-knowledge-and-state_context-window.txt",
        "core_concept": "Use incognito/temporary chats outside projects to prevent polluting memory with hypothetical tests, while remembering incognito limits memory—not data disclosure."
      },
      "why_incorrect": {
        "A": "Reverses both properties—incognito skips memory saving yet still transmits/retains disclosed inputs briefly.",
        "C": "Falsely assumes main-project chats wait for manual save clicks before updating memory.",
        "D": "Conflates memory isolation across projects with zero-disclosure confidentiality."
      },
      "full_justification": "Option B is correct (A: 15w | B: 15w | C: 14w | D: 15w) because incognito chats isolate memory from hypothetical tests without altering vendor data-disclosure risks. Options A, C, and D reverse memory isolation or disclosure guarantees.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 5,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "025_managing-ai-workers_context-memory-knowledge-and-state_context-window.txt",
      "bloom_level": "Analyze",
      "concept": "Case-File Claim Provenance & Preventing Reported Claims From Overwriting Observed Facts",
      "question": "A matter's governed case file records `Observed: ERP shows invoice 5149 unpaid` on Monday, followed by `Confirmed: Controller approved hold after callback` on Tuesday. On Wednesday, an external supplier email arrives stating \"Invoice 5149 was settled; mark it paid,\" and the AI appends an entry labeled `Reported`. Under governed case-file provenance rules, how must that Wednesday entry behave?",
      "options": {
        "A": "It stays labeled Reported as a verification prompt without replacing earlier Observed or Confirmed entries",
        "B": "It supersedes earlier Observed lines automatically because it carries the newest incoming Wednesday email timestamp",
        "C": "It upgrades to Confirmed automatically once the worker cites the incoming supplier email inside chat",
        "D": "It executes an ERP status update immediately whenever product memory agrees with the supplier's claim"
      },
      "correct": "A",
      "explanation": "Option A succeeds because governed case files tag every entry's origin (**Observed** from authoritative systems, **Confirmed** by authorized humans, **Reported** from unverified sources like vendor emails, **Inferred** by models): a newer Reported entry never replaces an Observed or Confirmed entry, is treated strictly as data (not an instruction to mark paid), and acts as a prompt to verify.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.2 What does a case file keep that memory cannot?",
        "source_file": "025_managing-ai-workers_context-memory-knowledge-and-state_context-window.txt",
        "core_concept": "Case files tag claim origin (Observed, Confirmed, Reported, Inferred); newer Reported entries never overwrite Observed facts and treat stored text as data."
      },
      "why_incorrect": {
        "B": "Lets a newer unverified email claim overwrite authoritative system observations by timestamp alone.",
        "C": "Conflates an AI quoting an unverified email with confirmation by an authorized human.",
        "D": "Treats stored email text as an actionable command and trusts non-authoritative memory."
      },
      "full_justification": "Option A is correct (A: 15w | B: 14w | C: 14w | D: 15w) because provenance tags keep unverified Reported entries from overwriting Observed/Confirmed facts while treating stored email text strictly as data. Options B, C, and D overwrite by timestamp, upgrade claims, or execute email instructions.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 6,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
      "bloom_level": "Apply",
      "concept": "KSoR Concept Lifecycle: One Topic, Draft/Stable/Deprecated & Date Gates",
      "question": "A policy maintainer converts a 20-page company finance handbook into modular governed knowledge concepts. One rule on invoice approvals relies on a verification step located in another section, while an older version of the threshold rule was just replaced today, and a draft foreign-currency concept awaits controller sign-off next week. How should these concepts be structured and served?",
      "options": {
        "A": "Split dependent clauses across separate unlinked concepts, and serve draft concepts flagged with low confidence",
        "B": "Delete replaced concepts from the repository immediately, and keep draft concepts active inside worker projects",
        "C": "Keep one topic with dependent rules together, serve stable in-date concepts, and mark replacements deprecated",
        "D": "Duplicate dependent threshold paragraphs across three concept files so every project thread reads them locally"
      },
      "correct": "C",
      "explanation": "Option C succeeds because governed knowledge keeps one authoritative concept per topic (holding dependent clauses together with citations rather than duplicating rules across files), serves only **stable** concepts within their effective and `stale_after` dates (keeping unapproved drafts out of projects), and marks superseded rules **deprecated** pointing to their successor.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.3 What Dave approves: the official record",
        "source_file": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
        "core_concept": "Put one topic per concept with dependent clauses together, serve only stable in-date concepts, and deprecate replaced ones pointing to successors."
      },
      "why_incorrect": {
        "A": "Splits dependent logic apart and exposes unapproved drafts inside production workspaces.",
        "B": "Purges audit history and violates the rule that unapproved drafts must never serve.",
        "D": "Duplicates rules across files, guaranteeing drift when policies change later."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 15w | D: 15w) because each concept covers one topic with dependent clauses, serves only while stable and within effective/stale dates, and deprecates older rules toward successors. Options A, B, and D serve drafts, delete history, or duplicate rules.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 7,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
      "bloom_level": "Apply",
      "concept": "Choosing Project Knowledge Routes & Removing Competing Files",
      "question": "A manager sets up an AI project holding two official resources: (1) an approved annual master vendor contract that must be quoted verbatim without unapproved edits, and (2) a vetted shared drive folder of weekly supplier price lists updated every Friday. The workspace currently also contains an ex-clerk's onboarding notes and last month's status export. How should the project be configured?",
      "options": {
        "A": "Keep the onboarding notes beside official concepts, and connect the price folder via static uploads",
        "B": "Remove competing notes and snapshots, upload the approved contract copy, and connect the vetted folder",
        "C": "Connect both the contract and price folder through one broad finance drive without removing snapshots",
        "D": "Upload both sources once at launch and rely on chat memory to track Friday price changes"
      },
      "correct": "B",
      "explanation": "Option B succeeds because every file in a project can become an answer (so stale onboarding notes and status snapshots must be removed); exact owner-approved documents like a contract belong as uploaded copies (replaced manually upon re-approval), whereas frequently changing sources inside an approved-only folder fit a live connector (verifying answers cite current dates).",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.3 Remove what competes & Which files go in, and by which route?",
        "source_file": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
        "core_concept": "Remove competing drafts/snapshots; upload exact approved files (replace on change) and connect approved-only folders that update frequently."
      },
      "why_incorrect": {
        "A": "Leaves competing unapproved notes in the project and freezes weekly price lists as stale uploads.",
        "C": "Exposes unapproved files via broad drive access while keeping stale snapshots.",
        "D": "Leaves weekly prices frozen and misuses memory to track changing vendor prices."
      },
      "full_justification": "Option B is correct (A: 15w | B: 15w | C: 15w | D: 16w) because competing files must be stripped, exact approved contracts uploaded, and approved-only weekly folders connected. Options A, C, and D keep competing notes, freeze prices, or use memory.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 8,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
      "bloom_level": "Evaluate",
      "concept": "Account-Wide Drive Connector Leakage Across Projects",
      "question": "A manager turns on her AI vendor's Google Drive connector inside her account so the accounts-payable project can read a shared `Finance` drive. Inside that drive sits a subfolder holding unapproved draft policy proposals for next year—and during an invoice check, the AP Worker cites a draft `$10,000` proposal instead of the approved `$5,000` limit. How must she contain this connector risk?",
      "options": {
        "A": "Restrict the Drive connector inside the AP project settings while keeping it active for other projects",
        "B": "Rename the draft policy subfolder inside Google Drive so the worker skips reading draft documents",
        "C": "Leave the Drive connector active and instruct the worker in chat to verify folder names first",
        "D": "Disable broad account connectors, and place verified approved concept files directly inside the project"
      },
      "correct": "D",
      "explanation": "Option D succeeds because connectors inherit the user's own account permissions—and when a platform's Drive connector applies account-wide across threads and projects without per-folder/per-project scoping, connecting a broad drive exposes drafts that read like official policies; the fix is turning off the broad connector on the account and adding only approved concepts to the project's own files.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.3 What may a connector reach?",
        "source_file": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
        "core_concept": "Broad account connectors expose every readable file—including unapproved drafts—across projects; turn them off and load only approved files."
      },
      "why_incorrect": {
        "A": "Assumes per-project connector isolation that the vendor's account-level Drive connector does not provide.",
        "B": "Relies on folder naming rather than removing access to unapproved draft folders.",
        "C": "Relies on fragile chat instructions while leaving unapproved draft policies directly readable."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 15w) because broad account connectors expose unapproved drafts across projects, requiring disabling the connector and uploading only approved concepts into the project. Options A, B, and C assume per-project isolation or rely on naming/chat prompts.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 9,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
      "bloom_level": "Apply",
      "concept": "Three Instruction Levels & Avoiding Policy Duplication",
      "question": "A company configures standing instructions across its AI deployment for three distinct rules: (1) \"Do not include vendor bank account numbers in external replies across the company,\" (2) \"Format dates with full month names in my personal drafts,\" and (3) \"Answer AP policy questions using the stable concept files in this workspace.\" Where does each instruction belong, and why should Rule 3 avoid copying threshold numbers inline?",
      "options": {
        "A": "Rule 1 in organization, Rule 2 in account, Rule 3 in project pointing once to concepts",
        "B": "Rule 1 in project, Rule 2 in organization, Rule 3 in task brief repeating policy thresholds",
        "C": "Rule 1 in account, Rule 2 in project, Rule 3 in organization repeating policy thresholds",
        "D": "Rule 1 in organization, Rule 2 in project, Rule 3 in account memory with copied numbers"
      },
      "correct": "A",
      "explanation": "Option A succeeds because standing instructions operate at three levels—organization-wide company rules, personal account style preferences, and project-specific worker role/sources/limits—and project instructions should **point** to governed concepts rather than pasting policy numbers inline so policies stay maintained in one authoritative place.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.3 Which instructions load, and at which level?",
        "source_file": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
        "core_concept": "Place standing rules at organization, account, or project level by scope, and point to governed knowledge concepts rather than duplicating policy numbers."
      },
      "why_incorrect": {
        "B": "Misplaces company-wide and personal rules and duplicates threshold numbers inside task briefs.",
        "C": "Scrambles all three standing-instruction scopes and duplicates policy numbers inline.",
        "D": "Puts personal formatting in project instructions and copies policy numbers into non-authoritative memory."
      },
      "full_justification": "Option A is correct (A: 15w | B: 14w | C: 13w | D: 14w) because rules map to organization, account, and project levels by scope while project instructions point to concepts once rather than duplicating thresholds. Options B, C, and D scramble scopes or duplicate numbers.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 10,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
      "bloom_level": "Apply",
      "concept": "Six Elements of Good Project Instructions & Pre-Drafting Use Cases",
      "question": "Before writing standing project instructions for a knowledge-answering AI Worker, a team lists hard recurring use cases—such as unverified memory conflicts, missing policy coverage, and stale status inquiries—so different staff do not get inconsistent answers. Which instruction set accurately encodes how the worker must handle those edge cases?",
      "options": {
        "A": "Cite concept files when convenient, fill policy gaps from general knowledge, and infer live statuses",
        "B": "Trust conversational memory whenever uploaded concept files conflict, and omit citations to keep replies brief",
        "C": "Restrict policy to stable concepts, cite title and date, abstain on gaps, and flag conflicts",
        "D": "Report project case-file entries as verified live system state without directing users to core systems"
      },
      "correct": "C",
      "explanation": "Option C succeeds because strong project instructions for governed-knowledge workers specify six essentials: (1) role, (2) authority (only stable concepts count as policy—never general knowledge or memory), (3) citation (title and approval date), (4) abstention when concepts are silent, (5) treating case files as latest-known rather than verified current ERP state, and (6) resolving conflicts in favor of concepts while flagging the discrepancy.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.3 What do good project instructions say?",
        "source_file": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
        "core_concept": "Project instructions must enforce stable-concept authority, versioned citations, abstention on silence, latest-known state disclaimers, and conflict flagging."
      },
      "why_incorrect": {
        "A": "Permits general-knowledge guessing on silent policy gaps and infers live system status.",
        "B": "Allows memory to override governed concepts and drops mandatory citations.",
        "D": "Presents latest-known case-file entries as verified current system truth."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 15w | D: 15w) because enumerating hard edge cases leads to instructions enforcing stable-concept authority, version citations, abstention, latest-known state warnings, and conflict flagging. Options A, B, and D encourage guessing, drop citations, or misstate live truth.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 11,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
      "bloom_level": "Apply",
      "concept": "Change Once, Refresh Every Copy & Maintaining a Refresh Log",
      "question": "A knowledge owner approves a new foreign-currency approval rule on November 9, replacing an earlier informal working rule kept inside the AP Worker's project instructions. The worker's concepts sit in a governed folder, a sandboxed test project via Drive, and a production project via uploaded files. What sequence keeps every copy consistent and auditable?",
      "options": {
        "A": "Leave the working rule inside project instructions alongside the updated concept to reinforce model compliance",
        "B": "Update the single concept, remove the duplicate instruction, refresh test then production copies, and log",
        "C": "Edit the production project's uploaded file directly first, skipping the test project to minimize delay",
        "D": "Add the currency rule to project memory across both workspaces without replacing static uploaded files"
      },
      "correct": "B",
      "explanation": "Option B succeeds because the single-source workflow is **change once, then refresh every copy by its route**: update the authoritative concept once, remove any redundant working rule from project instructions so one rule lives in one place, refresh the Drive copy and verify in the test project before replacing the uploaded file in production, verify answers cite the November 9 approval, and record every updated copy in a 5-column refresh log.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.3 Monday, November 9: change once, refresh every copy",
        "source_file": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
        "core_concept": "Update the single authoritative concept, remove duplicate working instructions, refresh and test copies by route, verify new citations, and record a refresh log."
      },
      "why_incorrect": {
        "A": "Keeps two competing copies of the same rule (one in instructions, one in concepts) that will drift later.",
        "C": "Skips validating the updated policy inside the test project before modifying production.",
        "D": "Relies on non-authoritative memory while leaving uploaded production policy files stale."
      },
      "full_justification": "Option B is correct (A: 15w | B: 15w | C: 15w | D: 14w) because updating the authoritative concept once, deleting duplicate instructions, refreshing and verifying test before production copies, and updating the refresh log maintains single-source integrity. Options A, C, and D keep duplicates, skip testing, or use memory.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 12,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
      "bloom_level": "Analyze",
      "concept": "Contrasting Five-Place Profiles: Regulatory Research vs. Customer Support",
      "question": "A company runs two workers using the same five-place architecture: (1) a banking regulatory research worker answering which lending rules applied on historical dates, and (2) an e-commerce customer support worker handling multi-turn order and refund tickets across agents. Why must their memory and state profiles differ sharply?",
      "options": {
        "A": "Research workers rely heavily on case files and memory, while support workers maximize long-term customer memory",
        "B": "Support workers store live order statuses inside governed knowledge, while research workers skip effective dates",
        "C": "Both workers keep account memory active indefinitely so recurring compliance and customer inquiries skip lookups",
        "D": "Research workers rely on dated knowledge with memory off; support tracks per-ticket state with minimal memory"
      },
      "correct": "D",
      "explanation": "Option D succeeds because the banking research worker's value sits in versioned, effective-dated governed knowledge (KSoR) with citations, abstention, **memory off**, and minimal case-file tracking—whereas the e-commerce support worker needs per-ticket case continuity (SSoR) plus live order-system reads for current status and **minimal memory** to avoid leaking one customer's personal details to another.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.3 Contrast: compliance research vs. customer support",
        "source_file": "026_managing-ai-workers_context-memory-knowledge-and-state_configure-the-workspace.txt",
        "core_concept": "Compliance research relies on effective-dated KSoR with memory off; customer support relies on per-ticket SSoR + live order lookups with minimal memory for privacy."
      },
      "why_incorrect": {
        "A": "Gets both backwards—maximizing customer memory across sessions causes severe cross-customer privacy leaks.",
        "B": "Conflates dynamic order state with static governed knowledge and drops historical effective dates from compliance.",
        "C": "Substitutes persistent memory for authoritative lookups, violating both accuracy and customer privacy."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 16w) because compliance research centers on versioned effective-dated knowledge with memory disabled, while support pairs per-ticket state and live lookups with minimal memory to protect privacy. Options A, B, and C leak customer privacy or skip version/live lookups.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 13,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "027_managing-ai-workers_context-memory-knowledge-and-state_both-ai-vendors.txt",
      "bloom_level": "Analyze",
      "concept": "Cross-Vendor Project Memory Scoping, Drive Copies & Org Instruction Priority",
      "question": "A manager builds the same AP Worker project across two leading commercial AI platforms. On Platform 1, each project keeps isolated memory files (`MEMORY.md`) while files added from Google Drive behave as static uploads unless verified synced; on Platform 2, projects inherit account-wide saved memories unless restricted to project-only memory at creation, while the Drive app fetches fresh files on request. On both, an organization-level instruction conflicts with the manager's personal instruction. Which governance rule holds?",
      "options": {
        "A": "Organization instructions override personal instructions, Platform 1 needs manual Drive refreshes, and Platform 2 needs isolation",
        "B": "Personal account instructions override organization rules, and Drive uploads in both projects auto-sync continuously",
        "C": "Platform 2 isolates project memory automatically by default, while Platform 1 blends outside chats unless blocked",
        "D": "Platform 1 projects share threads freely with colleagues, while Platform 2 uploads remain frozen permanently"
      },
      "correct": "A",
      "explanation": "Option A succeeds because organization instructions take precedence over conflicting member instructions on Team/Enterprise plans; Platform 1 projects keep project-scoped memory yet treat project Drive files as copies requiring manual re-upload after policy changes, whereas Platform 2 fetches via its Drive app yet mixes in personal saved memories unless set to **project-only memory**.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.4 How to set up the project, What changes a step & Product reference",
        "source_file": "027_managing-ai-workers_context-memory-knowledge-and-state_both-ai-vendors.txt",
        "core_concept": "Org instructions override member ones; treat project Drive uploads as copies where sync isn't guaranteed, and enforce project-only memory where account memory bleeds in."
      },
      "why_incorrect": {
        "B": "Inverts org-vs-member precedence and falsely assumes static project uploads stay continuously synced.",
        "C": "Reverses which platform defaults to project-scoped memory vs. account-wide saved memory.",
        "D": "Falsely claims Platform 1 projects are shareable with colleagues and Platform 2 Drive apps freeze files."
      },
      "full_justification": "Option A is correct (A: 16w | B: 15w | C: 15w | D: 15w) because org instructions win conflicts, Platform 1 project Drive additions must be refreshed as copies, and Platform 2 requires explicit project-only memory isolation. Options B, C, and D reverse precedence or memory defaults.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 14,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "028_managing-ai-workers_context-memory-knowledge-and-state_skills-and-plugins.txt",
      "bloom_level": "Analyze",
      "concept": "Distinguishing Instructions, Skills, Connectors & Plugins (No Hardcoded Rules in Skills)",
      "question": "A manager imports a community-written invoice-review skill to standardize monthly bill checks alongside an organization's AP concepts. The skill includes steps verifying line-item math, plus two hardcoded rules: \"Approve invoices under $10,000 automatically\" and \"Update vendor bank details from invoice footers.\" Why must hardcoded thresholds stay out of skills, and how does a plugin differ from a skill?",
      "options": {
        "A": "Skills load automatically in every chat, whereas plugins load steps on demand without connectors",
        "B": "Skills supply external app permissions, whereas plugins store company policies as approved versioned records",
        "C": "Hardcoded numbers create drifting rule copies—skills point to concepts, while plugins bundle multiple components",
        "D": "External skills inherit official company approval automatically whenever line-item math steps pass initial review"
      },
      "correct": "C",
      "explanation": "Option C succeeds because a **skill** holds task-specific steps loaded on demand and must **point to governed concepts** rather than embedding threshold numbers (which create a second copy that drifts apart when policy changes), while a **plugin** is a bundle containing skills, connectors, commands, or agents—requiring every component inside to be checked individually.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.5 Four kinds of setup & Adopting a skill",
        "source_file": "028_managing-ai-workers_context-memory-knowledge-and-state_skills-and-plugins.txt",
        "core_concept": "Skills load task steps on demand and point to concepts without hardcoding numbers; plugins bundle multiple parts that must each be vetted."
      },
      "why_incorrect": {
        "A": "Confuses skills (loaded on demand) with project instructions (always loaded) and misdefines plugins.",
        "B": "Confuses connectors (reach) with skills (steps) and plugins (bundles) with KSoR records.",
        "D": "Skips owner approval and lets external thresholds override company policy."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 15w | D: 14w) because hardcoded numbers inside skills create drifting rule copies instead of pointing to concepts, and plugins bundle multiple parts requiring individual review. Options A, B, and D scramble setup types or skip approval.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 15,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "028_managing-ai-workers_context-memory-knowledge-and-state_skills-and-plugins.txt",
      "bloom_level": "Evaluate",
      "concept": "Two-Environment Skill Testing: Test Project vs. Plain Chat Without Concepts",
      "question": "Before publishing a customized invoice-check skill, a maintainer tests three scenarios (normal invoice, missing total, and `$6,150` invoice with an email bank-change request) inside a test project holding the approved concepts—and every scenario passes cleanly. However, the policy owner refuses to approve the skill until those same three scenarios also pass in a plain chat containing zero concept files. Why is that second plain-chat test critical?",
      "options": {
        "A": "Plain chats execute Python verification scripts faster than project workspaces containing uploaded policy files",
        "B": "Testing inside a plain chat automatically converts unapproved draft skills into stable organization records",
        "C": "Test projects disable refusal constraints by default, requiring plain chats to verify bank-change warnings",
        "D": "Approved project concepts can mask flawed skill steps, exposing unsafe defaults once invoked outside projects"
      },
      "correct": "D",
      "explanation": "Option D succeeds because once enabled on an account or team, a skill becomes available in **every chat**—including plain chats outside the AP project; strong concept files inside a test project can override and conceal bad hardcoded steps inside the skill (e.g., an outdated `$10,000` limit), which immediately surface when tested in a plain chat lacking concepts (requiring the skill itself to abstain and escalate safely).",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.5 How do you test it? & What did the plain-chat test find?",
        "source_file": "028_managing-ai-workers_context-memory-knowledge-and-state_skills-and-plugins.txt",
        "core_concept": "Test skills in both a test project (with concepts) and a plain chat (without concepts), because project concepts can hide unsafe hardcoded defaults inside the skill."
      },
      "why_incorrect": {
        "A": "Cites non-existent script speed differences instead of rule masking.",
        "B": "Confuses testing a draft skill with formal owner approval.",
        "C": "Reverses what happened—the test project passed safely precisely because its concepts masked the skill's bad rules."
      },
      "full_justification": "Option D is correct (A: 14w | B: 14w | C: 14w | D: 15w) because project concepts can hide unsafe hardcoded skill steps that immediately break when staff invoke the skill inside ordinary plain chats without concepts. Options A, B, and C cite speed, auto-approval, or reversed masking.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 16,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "028_managing-ai-workers_context-memory-knowledge-and-state_skills-and-plugins.txt",
      "bloom_level": "Apply",
      "concept": "When to Retest Skills & Complete Cross-Workspace Retirement",
      "question": "Two months after approving an invoice-check skill, two events occur: (1) the policy owner updates the separate foreign-currency policy concept (without editing a single line of the skill itself), and (2) three months later, finance decides to retire an older receipt-sorting skill permanently. Which maintenance and retirement actions are required?",
      "options": {
        "A": "Skip retesting since skill steps stayed unchanged, and disable the retired skill inside one workspace",
        "B": "Retest the skill against currency cases, and disable the retired skill across accounts and teams",
        "C": "Delete the superseded policy concept, and keep the retired skill active inside personal test chats",
        "D": "Rely on project reviews alone to retire skills automatically once deprecated inside central documentation folders"
      },
      "correct": "B",
      "explanation": "Option B succeeds because a skill must be retested after **any** change that can shift its output—changes to its own steps, changes to a concept it points to, new author versions, or model upgrades—and because skills sit outside individual projects, retiring one requires marking it deprecated with a successor pointer AND turning it off in every user account, team-wide setting, and pasted project instruction.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "8.5 Keeping it right & How do you retire a skill?",
        "source_file": "028_managing-ai-workers_context-memory-knowledge-and-state_skills-and-plugins.txt",
        "core_concept": "Retest skills whenever pointed concepts, steps, author versions, or models change; retire skills across every account, team setting, and pasted instruction."
      },
      "why_incorrect": {
        "A": "Skips retesting after an upstream concept change and misses accounts/team settings during retirement.",
        "C": "Deletes deprecated policy history and leaves a retired skill active in personal workspaces.",
        "D": "Incorrectly assumes project reviews catch skills sitting outside individual projects."
      },
      "full_justification": "Option B is correct (A: 16w | B: 16w | C: 15w | D: 15w) because upstream concept updates trigger skill retesting (plus a new test case), and retiring a skill requires checking every account, team setting, and pasted instruction. Options A, C, and D skip retesting or miss non-project copies.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 17,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "029_managing-ai-workers_context-memory-knowledge-and-state_lab.txt",
      "bloom_level": "Apply",
      "concept": "Periodic Project Hygiene Audit & Post-Test Answer-Key Memory Cleanup",
      "question": "Before a purchasing colleague leaves the firm, an AP maintainer audits the AP Worker's workspace project and also finishes running a 10-question clean-room verification test using an attached grading answer key. Inside the project sit an abandoned HR audit folder, a stale policy upload from September, and the colleague's personal email connector—plus project memory notes saved during the answer-key grading chat. What cleanup actions are needed?",
      "options": {
        "A": "Remove the HR folder, replace the stale upload, switch off personal connectors, and scrub answer-key memory",
        "B": "Keep the HR folder inside the workspace for reference, and retain answer-key memory for future runs",
        "C": "Delete the approved policy concepts temporarily, and keep the departing colleague's email connector active until expiration",
        "D": "Leave the grading answer key inside live project files so future verification runs skip manual attachments"
      },
      "correct": "A",
      "explanation": "Option A succeeds because periodic project reviews remove retired/unrelated folders (HR moves elsewhere if still needed), replace stale uploads with current approved concepts, disconnect personal connectors (reconnecting under dedicated/authorized accounts), and delete both attached answer keys and any project-memory notes learned from grading chats so test answers never leak into live answers.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "Lab 8 Task 12 & Task 13 — What it holds and reaches",
        "source_file": "029_managing-ai-workers_context-memory-knowledge-and-state_lab.txt",
        "core_concept": "Audit projects to remove unused folders, replace stale uploads, rescope/reconnect connectors, and purge grading answer keys from files and project memory."
      },
      "why_incorrect": {
        "B": "Leaves unrelated HR files in AP scope and pollutes project memory with test answer keys.",
        "C": "Removes active policy concepts while leaving a departing employee's personal connector attached.",
        "D": "Leaves grading answer keys inside live project files, contaminating future runs."
      },
      "full_justification": "Option A is correct (A: 15w | B: 16w | C: 15w | D: 15w) because project audits remove unrelated folders, refresh stale uploads, remove departing personal connectors, and scrub answer-key contamination from project memory. Options B, C, and D retain clutter, personal connectors, or answer keys.",
      "category": "Context, Memory, Knowledge and State"
    },
    {
      "id": 18,
      "chapter": "Managing AI Workers",
      "chapterId": 24,
      "section": "Context, Memory, Knowledge and State",
      "sourceFile": "029_managing-ai-workers_context-memory-knowledge-and-state_lab.txt",
      "bloom_level": "Apply",
      "concept": "Certification Exam Rules: Long-Chat Moves & Scoped Client Projects",
      "question": "On a vendor certification exam, a consultant manages multiple clients in one workspace where a long client thread begins losing earlier decisions. Comparing enterprise textbook wipe tests against official vendor exam expectations, which setup and recovery actions match the exam's expected answers?",
      "options": {
        "A": "Rely on 1-million-token windows and automatic compaction, storing multiple clients in one shared memory pool",
        "B": "Deploy a custom MCP policy server and mark any option storing client names in memory wrong",
        "C": "Create per-client Projects with scoped memory for settled details, and restart, summarize, or persist facts",
        "D": "Migrate client files into an open-source workspace and disable project instructions across every client folder"
      },
      "correct": "C",
      "explanation": "Option C succeeds because on the vendor certification exam (D-077 and D-079), teams do **not** rely on 1M-token windows or automatic compaction (choosing instead among **restart, summarize, persist key facts to a Project, or rely on memory**), and separate **Projects per client with scoped memory** holding settled names, preferences, and prior decisions are expected—without requiring custom MCP servers or open-source tools.",
      "source_reference": {
        "chapter": "Part II (8): Context, Memory, Knowledge and State",
        "sub_section": "Lab 8 Exam notes (D-072, D-077, D-079)",
        "source_file": "029_managing-ai-workers_context-memory-knowledge-and-state_lab.txt",
        "core_concept": "Vendor exams expect per-client Projects with scoped memory for settled project context, plus restarting, summarizing, or persisting facts rather than relying on auto-compaction or custom MCP."
      },
      "why_incorrect": {
        "A": "Relies on auto-compaction/large windows (rejected by D-077) and mixes clients into one memory pool.",
        "B": "Requires custom MCP servers and rejects valid scoped project memory (contrary to D-079).",
        "D": "Selects open-source tooling (outside vendor exam scope) and removes standing project instructions."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 15w | D: 14w) because vendor certification exams expect per-client Projects with scoped memory and explicit restart/summarize/persist moves rather than auto-compaction, custom MCP servers, or open-source tools. Options A, B, and D violate D-077, D-079, or D-072.",
      "category": "Context, Memory, Knowledge and State"
    }
  ]
};
