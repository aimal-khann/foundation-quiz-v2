// Part I. The AI Worker Paradigm — Chapter 1: From Chatbots to AI Workers
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["01_from_chatbots_to_ai_workers"] = {
  "sectionId": "01_from_chatbots_to_ai_workers",
  "chapterId": 17,
  "chapterTitle": "The AI Worker Paradigm",
  "title": "From Chatbots to AI Workers",
  "totalQuestions": 19,
  "questions": [
    {
      "id": 1,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "003_ai-worker-paradigm_from-chatbots-to-ai-workers_ladder-of-interaction.txt",
      "bloom_level": "Apply",
      "concept": "Ladder of Interaction: Unit of Handover & Management Shift",
      "question": "A procurement team redesigns two daily workflows: in Workflow X, buyers submit vendor policy questions and paste the generated clauses manually into email drafts; in Workflow Y, a scheduled workflow pulls open purchase orders, flags price discrepancies against a threshold, and routes exceptions to a named manager under formal review criteria. How do these two workflows map to the interaction tiers?",
      "options": {
        "A": "Workflow X acts as a query interface, while Workflow Y operates as an AI Worker",
        "B": "Workflow X acts as a message chatbot, while Workflow Y operates as a task agent",
        "C": "Workflow X acts as a message chatbot, while Workflow Y operates as an AI Worker",
        "D": "Workflow X acts as a query interface, while Workflow Y operates as a task agent"
      },
      "correct": "C",
      "explanation": "Option C succeeds because submitting prompts to generate text that humans manually copy into their own work is the message-and-reply chatbot tier, whereas owning recurring operational work inside bounded thresholds with a named accountable manager defines an AI Worker role.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.1 The ladder of interaction",
        "source_file": "003_ai-worker-paradigm_from-chatbots-to-ai-workers_ladder-of-interaction.txt",
        "core_concept": "Chatbots take a message and return a reply for the human to finish; AI Workers hold a recurring role under bounded authority and human management."
      },
      "why_incorrect": {
        "A": "Confuses generating draft clauses in conversation (chatbot) with retrieving ranked links (search/query interface).",
        "B": "Underclassifies a governed recurring role with thresholds, exception routing, and a named manager as a single-shot task agent.",
        "D": "Misclassifies both the conversational drafting workflow and the governed recurring role."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 15w | D: 15w) because manual copy-paste drafting belongs to the message chatbot tier, while recurring exception routing under thresholds and a named manager defines an AI Worker. Options A, B, and D confuse chatbots with query interfaces or downgrade governed roles to task agents.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 2,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "003_ai-worker-paradigm_from-chatbots-to-ai-workers_ladder-of-interaction.txt",
      "bloom_level": "Analyze",
      "concept": "Technical Agent vs. Governed AI Worker Role",
      "question": "An engineering team builds a Python-orchestrated LLM that autonomously plans steps, queries warehouse APIs, validates SQL totals, and emails weekly inventory alerts every Monday at 6:00 a.m. During an architecture audit, the governance board classifies the system as a scheduled agent rather than an AI Worker. Which architectural gap justifies that classification?",
      "options": {
        "A": "The system lacks a named accountable owner, bounded authority limits, and formal outcome evaluation criteria",
        "B": "The system executes on a fixed Monday schedule rather than running continuously inside a persistent virtual machine",
        "C": "The system relies on API connectors and SQL validation rather than operating through an embedded desktop UI",
        "D": "The system runs single-threaded warehouse checks instead of coordinating multiple specialized sub-agents across separate business units"
      },
      "correct": "A",
      "explanation": "Option A succeeds because an agent is the technical mechanism (a model in a tool loop, even on a schedule), whereas an AI Worker is a business role defined by bounded authority, evaluation criteria, continuity, and a named accountable human owner.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.1 How is an agent different from an AI Worker?",
        "source_file": "003_ai-worker-paradigm_from-chatbots-to-ai-workers_ladder-of-interaction.txt",
        "core_concept": "An agent is a model in a loop with tools; an AI Worker adds a defined role, bounded authority, evaluation criteria, continuity, and an accountable owner."
      },
      "why_incorrect": {
        "B": "Incorrectly assumes a scheduled/delegated runtime cannot be an AI Worker unless it runs continuously in an always-on VM.",
        "C": "Confuses the interaction surface (headless APIs vs. desktop UI) with role governance.",
        "D": "Confuses a single AI Worker role with a multi-worker AI Workforce."
      },
      "full_justification": "Option A is correct (A: 15w | B: 16w | C: 16w | D: 15w) because even scheduled agentic loops remain technical agents until wrapped with a named owner, bounded authority, and evaluation criteria. Options B, C, and D confuse continuous VM hosting, UI surfaces, or multi-agent workforces with AI Worker governance.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 3,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "003_ai-worker-paradigm_from-chatbots-to-ai-workers_ladder-of-interaction.txt",
      "bloom_level": "Evaluate",
      "concept": "Rising Autonomy Requires Stronger Human Control & Verification",
      "question": "A controller transitions monthly vendor reconciliation from interactive chat prompts to an autonomous recurring role that prepares payout batches overnight. Because the worker follows written procedures and logs every tool call, leadership proposes shifting human oversight from pre-release outcome verification to quarterly exception sampling. Why does this oversight change violate core AI Worker governance?",
      "options": {
        "A": "Written procedures degrade inside recurring runtimes unless human reviewers re-prompt the workflow prior to each batch",
        "B": "Tool-call logging captures internal model weights rather than the intermediate files needed to audit calculation errors",
        "C": "Overnight cloud execution suspends role authority limits automatically whenever no human supervisor maintains an active session",
        "D": "Greater delegated autonomy reduces live human visibility into execution, making consistent outcome verification essential before release"
      },
      "correct": "D",
      "explanation": "Option D succeeds because delegating recurring work moves execution further from direct human observation while expanding delegated authority; under the operating rule (humans define intent, AI Workers execute, humans verify outcomes), outcome checks must tighten rather than relax.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.1 Why does each rung up need more control?",
        "source_file": "003_ai-worker-paradigm_from-chatbots-to-ai-workers_ladder-of-interaction.txt",
        "core_concept": "Humans define intent, AI Workers execute, and humans verify outcomes; higher autonomy demands stronger control."
      },
      "why_incorrect": {
        "A": "Falsely assumes saved procedures decay across scheduled runs without manual re-prompting.",
        "B": "Confuses model parameter weights with operational tool logs and deliverable artifacts.",
        "C": "Mistakenly claims bounded authority limits deactivate during unattended cloud execution."
      },
      "full_justification": "Option D is correct (A: 16w | B: 16w | C: 16w | D: 16w) because higher autonomy decreases real-time human visibility into execution, making pre-release outcome verification mandatory rather than optional. Options A, B, and C invent procedure decay, weight-only logs, or suspended authority limits.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 4,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "004_ai-worker-paradigm_from-chatbots-to-ai-workers_same-text-box.txt",
      "bloom_level": "Analyze",
      "concept": "Legacy Text-Reply Prompting vs. Deliverable-Oriented Requests",
      "question": "An analyst attaches 15 vendor invoices to a unified conversational AI workspace and asks, \"Summarize these vendor invoices for Friday's payment check.\" The assistant replies with three clean paragraphs of prose, leaving the analyst to transcribe totals into Excel manually. An audit shows code execution and spreadsheet tools were fully enabled on the account. Why did the workspace stop at prose?",
      "options": {
        "A": "Conversational interfaces treat multi-file PDF attachments as read-only reference text unless a spreadsheet template is pre-attached",
        "B": "The request omitted a target deliverable, output format, and execution constraints, routing the conversation to an answer",
        "C": "Unified workspaces default to prose summaries whenever a user omits an explicit command switching out of chat",
        "D": "Generating downloadable spreadsheets from PDF attachments requires scheduling an asynchronous task rather than running in live chat"
      },
      "correct": "B",
      "explanation": "Option B succeeds because unified interfaces route between answering and executing work based on the request itself; asking only to \"summarize\" signals a text answer, whereas specifying an outcome, format, and constraints routes the system to produce a finished spreadsheet.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.2 The same text box, a different destination",
        "source_file": "004_ai-worker-paradigm_from-chatbots-to-ai-workers_same-text-box.txt",
        "core_concept": "In a unified interface, a vague prompt returns text for manual copying, while a clear brief with outcome, format, and constraints triggers execution."
      },
      "why_incorrect": {
        "A": "Falsely assumes a blank spreadsheet template must be attached before an AI can build a workbook.",
        "C": "Reflects the outdated mode-toggle mental model rather than brief-driven routing in unified conversations.",
        "D": "Confuses interactive task execution inside a conversation with scheduled recurring jobs."
      },
      "full_justification": "Option B is correct (A: 16w | B: 17w | C: 17w | D: 16w) because even with tools enabled, an open-ended summary request lacks the deliverable, format, and constraint cues that route a unified conversation into execution. Options A, C, and D blame missing templates, manual mode commands, or scheduling requirements.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 5,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "004_ai-worker-paradigm_from-chatbots-to-ai-workers_same-text-box.txt",
      "bloom_level": "Analyze",
      "concept": "Brief-Driven Routing Bounded by Surface Tools & Permissions",
      "question": "Two analysts paste the identical structured brief—specifying an outcome, data context, spreadsheet format, and budget constraints—into the same vendor's AI product. Analyst 1 receives a finished spreadsheet file built via Python, whereas Analyst 2 receives only a written step-by-step guide explaining how to build the spreadsheet manually. Assuming both prompts are identical, what explains the divergent behavior?",
      "options": {
        "A": "Execution capability depends on the active product surface, enabled tools, and granted workspace permissions beyond prompt structure",
        "B": "Non-deterministic next-token sampling causes identical structured briefs to alternate randomly between prose guides and code execution",
        "C": "Unified workspaces route spreadsheet requests to manual instructions whenever the prompt omits explicit Python library imports",
        "D": "Multi-step code execution activates inside recurring scheduled background runs instead of interactive single-turn chat sessions"
      },
      "correct": "A",
      "explanation": "Option A succeeds because while a clear brief signals execution intent, whether the system can actually build and deliver the file still depends on the active product surface, its available tools, and the user's granted permissions.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.2 Who decides between answering and working?",
        "source_file": "004_ai-worker-paradigm_from-chatbots-to-ai-workers_same-text-box.txt",
        "core_concept": "Routing from a brief still depends on the product surface, its available tools, and user permissions."
      },
      "why_incorrect": {
        "B": "Misattributes deterministic surface/tool/permission availability to stochastic next-token sampling.",
        "C": "Falsely assumes users must specify Python library imports inside natural-language briefs.",
        "D": "Incorrectly restricts multi-step code execution to scheduled runs instead of interactive sessions."
      },
      "full_justification": "Option A is correct (A: 17w | B: 16w | C: 16w | D: 16w) because identical briefs yield different execution outcomes when analysts operate on different surfaces, tool configurations, or permission settings. Options B, C, and D blame sampling randomness, missing Python imports, or scheduling requirements.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 6,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "005_ai-worker-paradigm_from-chatbots-to-ai-workers_where-the-work-runs.txt",
      "bloom_level": "Apply",
      "concept": "Execution Environment Persistence Across Follow-Up Revisions",
      "question": "During a single session, an operations lead uploads 12 regional CSV exports and has an AI generate a consolidated variance workbook. After opening the workbook, she asks the AI in the next turn to add a 90-day aging column and recompute every subtotal—without re-attaching any CSV files—and the AI returns an accurate updated file. What underlying mechanism makes this possible?",
      "options": {
        "A": "The platform automatically parses uploaded CSVs into persistent user memory vectors accessible across every turn",
        "B": "The conversation engine injects the full raw CSV text back into the model's context window",
        "C": "The desktop browser caches local input streams and re-transmits the original uploads silently per message",
        "D": "The session's temporary compute filesystem retains intermediate working files on disk while that environment stays active"
      },
      "correct": "D",
      "explanation": "Option D succeeds because when a task runs inside a dedicated compute environment with a filesystem, uploaded inputs and generated working files remain on disk while that environment persists, allowing follow-up revisions to build directly on earlier steps.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.3 Where the work runs",
        "source_file": "005_ai-worker-paradigm_from-chatbots-to-ai-workers_where-the-work-runs.txt",
        "core_concept": "While an execution environment remains active, files from earlier steps stay on disk so revisions build on them without re-uploading."
      },
      "why_incorrect": {
        "A": "Confuses active container filesystem state with long-term semantic/vector user memory.",
        "B": "Confuses workspace disk files with stuffing raw CSV payloads into the prompt context window.",
        "C": "Incorrectly attributes server-side workspace state to silent browser re-uploads."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 16w) because the active compute environment preserves working files on disk between turns so revisions do not require re-uploading inputs. Options A, B, and C confuse vector memory, raw context injection, or browser re-transmission.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 7,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "005_ai-worker-paradigm_from-chatbots-to-ai-workers_where-the-work-runs.txt",
      "bloom_level": "Evaluate",
      "concept": "Sandbox Code Isolation vs. Authorized Connector Reach",
      "question": "An enterprise security team authorizes an AI assistant to process sensitive compensation spreadsheets inside a vendor-hosted workspace after verifying that all Python scripts execute inside a network-restricted Linux microVM container. Why does container isolation alone fail to prevent the assistant from modifying unauthorized files in the company's Google Drive or sending sensitive figures through Slack?",
      "options": {
        "A": "Vendor microVM containers share a unified host kernel across sessions, allowing cross-tenant reads against mounted external drives",
        "B": "Python scripts executed inside ephemeral containers retain cached user passwords on disk until the session expires",
        "C": "Container boundaries restrict local code execution inside the runtime rather than actions performed through authorized app integrations",
        "D": "MicroVM isolation pauses automatically whenever an agent invokes file-editing tools, temporarily exposing external SaaS APIs to scripts"
      },
      "correct": "C",
      "explanation": "Option C succeeds because execution isolation restricts where generated code runs and what local container resources it can touch; it does not limit what the AI reads, alters, or transmits via authorized external app integrations and granted folders.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.3 What changes because work has one?",
        "source_file": "005_ai-worker-paradigm_from-chatbots-to-ai-workers_where-the-work-runs.txt",
        "core_concept": "Execution isolation limits where code runs and what that code reaches, not what the AI reads or does through connected apps and folders."
      },
      "why_incorrect": {
        "A": "Misattributes connector-level action scope to shared-kernel container escapes.",
        "B": "Incorrectly claims sandboxes store cached user passwords on disk.",
        "D": "Falsely asserts microVM isolation suspends itself during file-editing tool calls."
      },
      "full_justification": "Option C is correct (A: 17w | B: 16w | C: 17w | D: 17w) because container isolation constrains code execution locally, not actions taken through authorized external app integrations. Options A, B, and D invent shared-kernel leaks, disk-cached passwords, or paused isolation.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 8,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "006_ai-worker-paradigm_from-chatbots-to-ai-workers_continuity-execution-persistence.txt",
      "bloom_level": "Analyze",
      "concept": "Independence of Continuity, Execution Environment, and Persistence",
      "question": "On Wednesday, a manager uses an AI assistant to generate a supplier-aging spreadsheet, reviews the summary table pasted in chat, and closes the tab. The following Monday, she returns to the same conversation and asks for an updated column; the assistant accurately recalls the supplier anomalies from Wednesday, yet reports that the spreadsheet file cannot be found. Which architectural separation explains this outcome?",
      "options": {
        "A": "Artifact storage expires alongside the container whenever a generated file stays unopened in an external editor",
        "B": "Account continuity preserved the conversation history, while the unpersisted file vanished with its ephemeral execution runtime",
        "C": "Conversation transcripts replicate across browser storage, whereas binary spreadsheets persist locally unless cloud sync is enabled",
        "D": "Cross-week inactivity resets execution-container permissions, blocking the assistant from reading files saved inside the user's account"
      },
      "correct": "B",
      "explanation": "Option B succeeds because worker/conversation continuity, execution environment, and artifact persistence vary independently; remembering prior context in the account does not keep an unpersisted spreadsheet once its temporary execution runtime is reclaimed.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.4 Continuity, execution and persistence",
        "source_file": "006_ai-worker-paradigm_from-chatbots-to-ai-workers_continuity-execution-persistence.txt",
        "core_concept": "Remembering is not keeping: worker continuity, execution environment, and artifact persistence vary independently."
      },
      "why_incorrect": {
        "A": "Confuses explicitly persisted artifacts (which endure in the account) with undelivered files inside the temporary container.",
        "C": "Misattributes account-level transcript persistence and cloud artifact storage to browser/local sync behavior.",
        "D": "Invents cross-week permission resets blocking access to durable account files."
      },
      "full_justification": "Option B is correct (A: 16w | B: 16w | C: 16w | D: 16w) because account continuity kept the conversation summary while the ephemeral execution runtime wiped the unpersisted spreadsheet. Options A, C, and D confuse editor opening, browser/local sync, or permission resets.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 9,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "006_ai-worker-paradigm_from-chatbots-to-ai-workers_continuity-execution-persistence.txt",
      "bloom_level": "Apply",
      "concept": "Durable Account State vs. Ephemeral Sandbox Artifacts",
      "question": "During a cloud task, a manager uploads q3-invoices.csv, and the agent installs openpyxl, writes a helper script dedupe.py plus an intermediate file cleaned.csv in its workspace, and delivers final-audit.xlsx via a chat file card without delivering the helper files. Three weeks later, after the workspace resets, which items remain recoverable in the user's account?",
      "options": {
        "A": "Both the uploaded q3-invoices.csv source and the delivered final-audit.xlsx file card",
        "B": "Both the delivered final-audit.xlsx file card and the intermediate cleaned.csv file",
        "C": "Both the uploaded q3-invoices.csv source and the workspace dedupe.py helper script",
        "D": "Both the intermediate cleaned.csv file and the workspace dedupe.py helper script"
      },
      "correct": "A",
      "explanation": "Option A succeeds because uploaded inputs stay attached to the chat and delivered outputs persist as file cards or artifacts in durable account storage, whereas undelivered intermediate files (cleaned.csv) and workspace helper scripts (dedupe.py) vanish when the temporary sandbox resets.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.4 Where is each thing kept, and for how long?",
        "source_file": "006_ai-worker-paradigm_from-chatbots-to-ai-workers_continuity-execution-persistence.txt",
        "core_concept": "Uploaded attachments and delivered outputs persist in durable account storage; undelivered working files and tools vanish with the temporary execution environment."
      },
      "why_incorrect": {
        "B": "Assumes undelivered intermediate files (cleaned.csv) persist in account storage alongside delivered outputs.",
        "C": "Assumes undelivered workspace helper scripts (dedupe.py) survive sandbox teardown.",
        "D": "Selects two ephemeral sandbox files that disappear when the container is cleared."
      },
      "full_justification": "Option A is correct (A: 12w | B: 12w | C: 12w | D: 12w) because both chat uploads and delivered file cards remain durable in the account, while undelivered workspace files and scripts disappear at teardown. Options B, C, and D expect ephemeral sandbox artifacts to survive.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 10,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "006_ai-worker-paradigm_from-chatbots-to-ai-workers_continuity-execution-persistence.txt",
      "bloom_level": "Evaluate",
      "concept": "Durable Storage vs. Authoritative System of Record",
      "question": "An accounting team stores its vendor-approval policy inside a shared AI workspace project and exports weekly payout reconciliations to a shared team folder in cloud storage. A manager argues that because both the project instructions and shared folder outputs are backed up and durable, external auditors can treat them as the firm's official financial system of record. Why does this governance claim fail?",
      "options": {
        "A": "Shared AI workspace projects remain private to individual creators, preventing cross-team visibility during regulatory audits",
        "B": "Cloud-exported spreadsheets lose embedded formula metadata upon download, invalidating reconciliation totals for financial compliance reviews",
        "C": "AI workspace memory overrides uploaded project instructions whenever conflicting vendor rules appear across separate chat threads",
        "D": "Artifact durability ensures files remain retrievable over time, not that they constitute governed ledger truth"
      },
      "correct": "D",
      "explanation": "Option D succeeds because durable storage (files and project instructions that last over time) is distinct from authoritative truth (the company's governed policy repository and live accounting ledger).",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.4 Is a saved file the official record?",
        "source_file": "006_ai-worker-paradigm_from-chatbots-to-ai-workers_continuity-execution-persistence.txt",
        "core_concept": "Durable is not the same as authoritative: saved workspace artifacts and memories are not the organization's official policy record or live ledger."
      },
      "why_incorrect": {
        "A": "Confuses shared vs. personal workspace visibility with system-of-record governance.",
        "B": "Confuses spreadsheet formula export behavior with institutional record authority.",
        "C": "Invents memory precedence overrides as the reason saved outputs lack official authority."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 16w | D: 15w) because persistence guarantees retrievability over time without conferring official system-of-record authority. Options A, B, and C misattribute audit failure to visibility scope, formula metadata, or memory precedence.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 11,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
      "bloom_level": "Apply",
      "concept": "Cloud Execution vs. Local Folder Desktop Dependency",
      "question": "An analyst configures two recurring Monday 7:00 a.m. schedules in a cloud-capable AI platform: Schedule Alpha processes policy text embedded inside its saved brief and saves an artifact to the account; Schedule Beta reads raw CSVs directly from a mounted folder on the analyst's office laptop. Over a holiday weekend, the analyst shuts down the laptop completely. Checking from a phone Monday morning, what occurred?",
      "options": {
        "A": "Both schedules skipped execution because shutting down the desktop app suspends recurring account triggers",
        "B": "Both schedules completed remotely because cloud schedules snapshot mounted workstation directories prior to shutdown",
        "C": "Schedule Alpha completed in the cloud, while Schedule Beta waited for the laptop to wake",
        "D": "Schedule Beta completed remotely using cached drive tokens, while Schedule Alpha paused for confirmation"
      },
      "correct": "C",
      "explanation": "Option C succeeds because cloud-only scheduled tasks continue running when your laptop is off, whereas a scheduled task linked to a local computer folder requires that host computer to be awake with the desktop app open.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.5 Hand off a task in your own app",
        "source_file": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
        "core_concept": "Pure cloud scheduled tasks run while your computer is off; scheduled tasks accessing a local folder require the computer awake and Desktop open."
      },
      "why_incorrect": {
        "A": "Falsely assumes cloud schedules stop running when the desktop client closes.",
        "B": "Falsely assumes cloud schedules snapshot and mirror local workstation directories before shutdown.",
        "D": "Inverts the dependency by claiming local-folder tasks run remotely while pure cloud tasks pause."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 15w | D: 15w) because pure cloud schedules run independently of the user's laptop, while local-folder schedules require an awake machine running the desktop client. Options A, B, and D misstate desktop trigger dependencies or directory snapshotting.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 12,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
      "bloom_level": "Analyze",
      "concept": "Sandbox Credential Hygiene: Session Tokens vs. Passwords",
      "question": "An enterprise IT architect audits how a vendor's cloud sandbox interacts with connected company tools such as Drive and Slack during an AI task. Which security mechanism limits damage if untrusted code running inside that sandbox attempts to steal long-term credentials?",
      "options": {
        "A": "The sandbox injects encrypted user credentials into temporary environment variables cleared after container shutdown",
        "B": "The sandbox holds short-lived session tokens while vendor servers handle connected app calls outside",
        "C": "The sandbox isolates external integrations behind read-only proxy tokens unless manual approval is granted",
        "D": "The sandbox caches scoped OAuth refresh tokens on disk so scripts avoid repeated logins"
      },
      "correct": "B",
      "explanation": "Option B succeeds because properly isolated cloud sandboxes never store raw or long-term user credentials; they hold only short-lived session tokens expiring within hours, while actual calls to connected external services execute outside the sandbox from vendor servers.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.5 Product reference — Sandbox credentials",
        "source_file": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
        "core_concept": "The sandbox never holds user passwords—only short-lived session tokens—and external connected app calls execute from vendor servers outside the sandbox."
      },
      "why_incorrect": {
        "A": "Assumes raw or encrypted user credentials reside inside sandbox environment variables.",
        "C": "Confuses external server-side call execution with read-only proxy restrictions.",
        "D": "Assumes long-lived OAuth refresh tokens are cached on the sandbox disk."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 14w | D: 14w) because sandboxes limit exposure by holding only short-lived session tokens while external connector calls execute outside the sandbox on vendor servers. Options A, C, and D place credentials/refresh tokens inside the sandbox or misdescribe read-only proxies.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 13,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
      "bloom_level": "Analyze",
      "concept": "Scheduled Task Isolation: Fresh Sandbox Per Run",
      "question": "A finance lead sets up a recurring Monday task that builds a payment checklist and writes a running exception tally to tally.csv inside the task's working folder without exporting it externally. On the second Monday, the task reports that tally.csv does not exist when it tries to append new rows, even though it still follows every formatting rule from the original prompt. Why did tally.csv vanish while the rules persisted?",
      "options": {
        "A": "Recurring tasks automatically purge non-Markdown working files at teardown while preserving text instruction files locally",
        "B": "Recurring runs execute inside one shared container whose working directory resets whenever a file fails validation",
        "C": "Recurring schedules archive prior working folders to read-only storage, preventing subsequent runs from appending rows",
        "D": "Each scheduled run provisions a fresh sandbox, carrying forward just the saved brief and run history"
      },
      "correct": "D",
      "explanation": "Option D succeeds because every execution of a scheduled task provisions a fresh sandbox environment; what carries over across runs is the task's saved brief/instructions and run history, not unpersisted files from the prior working directory.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.5 Scheduling recurring tasks",
        "source_file": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
        "core_concept": "A scheduled task gets a fresh sandbox on every run; only saved instructions and run history carry over."
      },
      "why_incorrect": {
        "A": "Incorrectly attributes disappearance to file-extension filtering rather than full sandbox teardown.",
        "B": "Assumes scheduled executions reuse one persistent container instead of spinning up a fresh sandbox each run.",
        "C": "Falsely claims working folders are archived read-only across runs rather than wiped."
      },
      "full_justification": "Option D is correct (A: 15w | B: 16w | C: 15w | D: 16w) because scheduled tasks provision a clean sandbox on every execution, carrying over just the saved instructions and run history. Options A, B, and C invent extension-based purging, shared-container resets, or read-only folder archives.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 14,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
      "bloom_level": "Evaluate",
      "concept": "Always-On Background Agent Rules & Irreversible Action Gates",
      "question": "An operations team deploys an always-on background agent on a persistent cloud virtual machine to monitor a vendor inbox continuously, draft replies, and flag invoice discrepancies. Under safe unattended governance for background agents, which permission boundary should govern its autonomous behavior between live user sessions?",
      "options": {
        "A": "Restrict proactive background runs to read-only checks and require approval before paying, deleting, or sending",
        "B": "Permit automated email replies to known vendors while gating internal database edits behind human sign-off",
        "C": "Allow autonomous execution inside the vendor inbox whenever actions stay reversible within a 24-hour window",
        "D": "Grant the agent identical write permissions to its human owner so background escalations mirror live sessions"
      },
      "correct": "A",
      "explanation": "Option A succeeds because unattended background agents act between live conversations, so safe governance keeps proactive background monitoring read-only and requires explicit human approval before irreversible actions such as payments, deletions, document signing, or sending external messages.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.5 What may an always-on agent do alone?",
        "source_file": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
        "core_concept": "Always-on agents keep proactive background work read-only and require human approval before sending messages, making payments, signing documents, or deleting data."
      },
      "why_incorrect": {
        "B": "Permits unattended external messaging to vendors without human review, violating the send-message approval gate.",
        "C": "Replaces strict action-type boundaries (sending, paying, deleting) with a risky time-window reversibility assumption.",
        "D": "Extends full human write privileges directly to unattended background runs."
      },
      "full_justification": "Option A is correct (A: 16w | B: 15w | C: 15w | D: 16w) because safe background autonomy restricts proactive checks to read-only tools and pauses for human approval before payments, deletions, or external messages. Options B, C, and D permit unapproved external sends, loose reversibility windows, or mirrored human write authority.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 15,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
      "bloom_level": "Evaluate",
      "concept": "Hosted Vendor Cloud vs. Self-Hosted Open-Source Control Trade-Off",
      "question": "A healthcare startup evaluates replacing its hosted vendor AI worker with a self-hosted open-source runtime on its own servers, while still calling a commercial cloud LLM API for reasoning. What accurately describes the resulting privacy and operational trade-off?",
      "options": {
        "A": "Prompts stay completely offline, while the commercial vendor manages local server patches and firewall rules",
        "B": "Worker memory moves to the LLM vendor's cloud, eliminating internal security maintenance for the startup",
        "C": "Worker state and keys stay local, shifting security upkeep in-house while prompts still reach APIs",
        "D": "Open-source runtimes store session memory on vendor servers while keeping API prompt text strictly local"
      },
      "correct": "C",
      "explanation": "Option C succeeds because self-hosting an open-source runtime keeps worker state, memory, and credentials on company-controlled hardware (and shifts security maintenance onto the company), yet prompts still travel to the external model provider unless the model itself runs locally.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.5 What changes a step — Who holds your data",
        "source_file": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
        "core_concept": "Self-hosted open-source tools keep state, memory, and passwords on your hardware and shift security work to you, while prompts still go to the model provider unless the model runs locally."
      },
      "why_incorrect": {
        "A": "Reverses both prompt routing and infrastructure maintenance responsibility.",
        "B": "Assumes self-hosting still stores worker memory with the vendor and avoids security work.",
        "D": "Inverts where session memory lives versus where commercial API prompts are sent."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 15w | D: 15w) because open-source self-hosting keeps runtime state and credentials on company hardware and shifts security upkeep in-house, while commercial LLM API calls still send prompts externally. Options A, B, and D invert state custody, security ownership, or prompt flow.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 16,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
      "bloom_level": "Analyze",
      "concept": "In-File Sidebar Editing vs. Separate Temporary Workspace",
      "question": "An AP team stops uploading spreadsheets into standalone AI chat threads—where revised files were repeatedly lost after sandbox cleanup—and instead installs an AI sidebar inside their cloud spreadsheet suite. Beyond convenience, how does this architectural shift resolve the persistence trap while preserving auditability?",
      "options": {
        "A": "The sidebar exports each revision as a dated attachment inside the user's AI conversation history",
        "B": "The sidebar edits the open drive file in place, recording changes in native version history",
        "C": "The sidebar mounts the cloud folder into a persistent vendor container that survives session timeouts",
        "D": "The sidebar duplicates the workbook into a local workspace cache before syncing approved formula patches"
      },
      "correct": "B",
      "explanation": "Option B succeeds because embedding the AI sidebar inside the live cloud spreadsheet edits the durable file directly inside the user's drive—recording edits inside the spreadsheet's native version history rather than stranding deliverables inside a temporary sandbox.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.5 The text box moves into the file",
        "source_file": "007_ai-worker-paradigm_from-chatbots-to-ai-workers_both-ai-vendors.txt",
        "core_concept": "In-file sidebars edit the live cloud document or spreadsheet in place, preventing temporary-workspace file loss and preserving native version history."
      },
      "why_incorrect": {
        "A": "Confuses in-file collaborative editing with exporting separate chat attachments.",
        "C": "Confuses editing the live cloud document directly with mounting folders into a persistent vendor container.",
        "D": "Invents local workspace caching and patch syncing rather than direct in-place cloud edits."
      },
      "full_justification": "Option B is correct (A: 15w | B: 15w | C: 15w | D: 15w) because in-file sidebars modify the durable cloud file directly and log edits in native version history, eliminating temporary sandbox loss. Options A, C, and D describe chat exports, persistent vendor containers, or local patch caches.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 17,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "008_ai-worker-paradigm_from-chatbots-to-ai-workers_paradigm-and-products.txt",
      "bloom_level": "Evaluate",
      "concept": "Separating Paradigm Shift from Product Rollout & Preview Reality",
      "question": "After reading a vendor announcement showcasing an autonomous background agent in limited research preview, a consulting partner commits to deploying that exact feature for a regulated client's production billing next week without verifying tier access or geographic availability. Meanwhile, a skeptical colleague dismisses autonomous agents altogether as hype because the preview has rough edges. What distinct errors did these two practitioners commit?",
      "options": {
        "A": "The partner treated an early rollout as universally deployable, while the colleague dismissed the underlying shift",
        "B": "The partner ignored local hardware dependencies, while the colleague underestimated how rapidly cloud sandboxes eliminate runtime defects",
        "C": "The partner confused scheduled triggers with persistent agents, while the colleague confused role continuity with prompt engineering",
        "D": "The partner relied on unverified model weights, while the colleague confused vendor pricing tiers with technical feasibility"
      },
      "correct": "A",
      "explanation": "Option A succeeds because keeping the lasting AI Worker paradigm separate from unstable product rollouts prevents both opposite mistakes: building production promises on unverified preview claims versus dismissing the broader structural shift because an early preview is unfinished.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.6 Why keep the paradigm apart from the products?",
        "source_file": "008_ai-worker-paradigm_from-chatbots-to-ai-workers_paradigm-and-products.txt",
        "core_concept": "Keep the lasting shift toward AI Workers separate from unstable preview rollouts, plan tiers, and regional availability."
      },
      "why_incorrect": {
        "B": "Misattributes announcement-evaluation mistakes to local hardware and sandbox stability.",
        "C": "Substitutes scheduling vs. persistent-agent confusion for the rollout vs. paradigm distinction.",
        "D": "Substitutes model-weight and pricing-tier errors unrelated to preview readiness vs. structural dismissal."
      },
      "full_justification": "Option A is correct (A: 16w | B: 16w | C: 16w | D: 16w) because the partner over-promised on an unverified preview rollout while the colleague committed the opposite fallacy of dismissing the broader paradigm shift. Options B, C, and D introduce unrelated hardware, scheduling, or model-weight diagnoses.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 18,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "008_ai-worker-paradigm_from-chatbots-to-ai-workers_paradigm-and-products.txt",
      "bloom_level": "Apply",
      "concept": "Announcement Audit & Rented Platforms vs. Owned Records",
      "question": "A vendor announces a \"Team Memory Agent\" that retains project context across weeks and updates shared client proposals. Before piloting it in a regulated legal practice, an architect insists on verifying four details: whether it holds a true role or merely runs tasks, where final deliverables persist after runs end, whose identity signs outbound actions, and its general-availability status. Why is verifying where final deliverables persist vital even when the vendor guarantees continuous agent memory?",
      "options": {
        "A": "Vendor memory caches expire across major model upgrades, forcing teams to re-upload prompts after each release",
        "B": "Continuous agent memory grants the assistant implicit write authority across external repositories unless files stay local",
        "C": "Vendor compute and platforms are rented infrastructure, whereas durable records and governance controls must remain company-owned",
        "D": "Agent memory retains raw conversational metadata rather than tracking which individual human user initiated each proposal"
      },
      "correct": "C",
      "explanation": "Option C succeeds because platforms and vendor execution machines are rented infrastructure; even when an agent maintains memory continuity, organizations retain ownership only over the knowledge, records, and controls persisted in repositories they govern.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "1.6 What do the answers mean for a business worker?",
        "source_file": "008_ai-worker-paradigm_from-chatbots-to-ai-workers_paradigm-and-products.txt",
        "core_concept": "Platforms are rented; organizational knowledge, records, and governance controls must remain under company ownership."
      },
      "why_incorrect": {
        "A": "Focuses on hypothetical prompt re-uploads after model upgrades rather than record ownership and control.",
        "B": "Confuses memory continuity with granting implicit external write permissions.",
        "D": "Confuses persistence location with acting-identity attribution."
      },
      "full_justification": "Option C is correct (A: 16w | B: 16w | C: 16w | D: 16w) because vendor platforms and compute are rented, requiring companies to persist durable records and governance controls under their own ownership rather than relying on vendor-side agent continuity. Options A, B, and D confuse upgrade caches, implicit write authority, or identity attribution.",
      "category": "The AI Worker Paradigm"
    },
    {
      "id": 19,
      "chapter": "The AI Worker Paradigm",
      "chapterId": 17,
      "section": "From Chatbots to AI Workers",
      "sourceFile": "009_ai-worker-paradigm_from-chatbots-to-ai-workers_lab.txt",
      "bloom_level": "Apply",
      "concept": "Self-Contained Briefing Across Threads & Resetting Degraded Context",
      "question": "After 40 iterative turns tuning invoice-matching rules in a web chat, an analyst notices the AI begins overlooking constraints established in turn 3. To run the final job against a local folder, she opens a fresh desktop-app thread in the same account and pastes only her latest two-line correction, expecting the account's continuity to carry the rules forward. Why does the desktop run fail to follow the earlier rules, and what resolves both problems?",
      "options": {
        "A": "Desktop sessions inherit web thread rules automatically, so degraded outputs stem from conflicting local file permissions",
        "B": "Each new thread starts with an isolated context, requiring a self-contained brief that distills verified rules",
        "C": "Account memory syncs rules after a conversation closes cleanly, requiring a full session restart before branching",
        "D": "Forty-turn web histories exceed desktop token buffers silently, requiring an administrator to raise workspace context quotas"
      },
      "correct": "B",
      "explanation": "Option B succeeds because a fresh conversation thread starts without prior thread context—meaning every cross-surface handoff needs a self-contained brief (outcome, context, format, constraints)—and summarizing verified key facts into a fresh thread also cures context degradation in long sessions.",
      "source_reference": {
        "chapter": "Part I (1): From Chatbots to AI Workers",
        "sub_section": "Lab 1: Independent thread briefing & Exam notes (D-077)",
        "source_file": "009_ai-worker-paradigm_from-chatbots-to-ai-workers_lab.txt",
        "core_concept": "A new conversation knows nothing of earlier threads and needs a self-contained brief; summarizing and persisting key facts into a fresh conversation resolves long-thread degradation."
      },
      "why_incorrect": {
        "A": "Falsely assumes separate threads inherit active operational rules automatically across surfaces.",
        "C": "Misattributes context isolation to an account-memory sync timing delay.",
        "D": "Blames admin token quotas rather than normal thread isolation and long-context degradation."
      },
      "full_justification": "Option B is correct (A: 16w | B: 16w | C: 16w | D: 16w) because new threads start context-isolated—requiring a self-contained brief—and distilling verified rules into a fresh thread simultaneously eliminates 40-turn context degradation. Options A, C, and D blame local file permissions, sync timing delays, or workspace token quotas.",
      "category": "The AI Worker Paradigm"
    }
  ]
};
