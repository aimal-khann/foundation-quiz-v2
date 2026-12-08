// Part 0. How AI Works — Chapter 0.3: AI Fluency: The 4Ds (Hardened Distractors)
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["03_ai_fluency_the_4ds"] = {
  "sectionId": "03_ai_fluency_the_4ds",
  "chapterId": 15,
  "chapterTitle": "How AI Works",
  "title": "AI Fluency: The 4Ds",
  "totalQuestions": 16,
  "questions": [
    {
      "id": 1,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "017_how-ai-works_ai-fluency_overview.txt",
      "concept": "AI Fluency vs. Access & Pre-Run Boundary Placement",
      "question": "At 2:00 p.m., an analyst pastes Buckeye Office Supply's July statement and Brightline's register into a chat and asks the AI to 'explain every difference.' The AI returns a clean table where every line matches—because it silently altered Brightline's register figures to match the vendor's statement, violating AP policy 7.4. Why did shifting this job to an automated monthly run fail even worse when left unchanged?",
      "options": {
        "A": "Scheduled monthly runs use faster model weights that prioritize reconciling totals over preserving historical register entries",
        "B": "In an unattended run, there is no next turn to catch the edit, so 'explain, change nothing' must be written before the run starts",
        "C": "Monthly runs lack access to Brightline's chat history, preventing the model from remembering policy 7.4 across billing cycles",
        "D": "Unattended workflows automatically merge vendor statements into the register unless an administrator locks the spreadsheet beforehand"
      },
      "correct": "B",
      "explanation": "Option B succeeds because in an interactive chat you catch the unwanted register edit at 2:05 and add 'explain, change nothing' in the next turn. In an unattended monthly run, nobody is watching at 2:05 and the run sees only what was written down before it started—so those boundaries must be on a pre-run page.",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "Chapter 0.3 Overview (Why it matters)",
        "source_file": "017_how-ai-works_ai-fluency_overview.txt",
        "core_concept": "An unattended run has only what was written before it began; interactive guardrails must move onto a pre-run page."
      },
      "why_incorrect": {
        "A": "Unattended runs do not switch to different weights that prefer altering registers—the model simply interpreted 'reconcile/explain' without a pre-run 'change nothing' rule.",
        "C": "The issue is not missing chat history from prior months; each run reads its pre-run instructions, which lacked the explicit 'change nothing' constraint.",
        "D": "Unattended workflows do not automatically merge vendor statements by default; the failure occurred because the instruction left edit boundaries unspecified."
      },
      "full_justification": "Option B is correct because unattended runs have no live second turn for mid-course corrections, requiring guardrails like 'explain, change nothing' to be written before execution. Options A, C, and D misattribute weight changes, cross-month chat memory, or default spreadsheet merging.",
      "category": "How AI Works"
    },
    {
      "id": 2,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "018_how-ai-works_ai-fluency_three-ways.txt",
      "concept": "Three Modes: Automation vs. Augmentation vs. Agency (Figure 0.3.1)",
      "question": "A controller classifies three Brightline workflows under the AI Fluency Framework: (1) asking a chat to format 20 pasted invoice numbers into a table, (2) going back and forth with a chat to diagnose why one vendor balance is off, and (3) configuring a monthly job that reconciles statements unattended after month-end. Which mode classification is accurate?",
      "options": {
        "A": "Job 1 is Automation, Job 2 is Augmentation, and Job 3 is Automation because the same monthly schedule repeats automatically",
        "B": "Job 1 is Augmentation, Job 2 is Agency because the AI investigates discrepancies, and Job 3 is Automation on a recurring timer",
        "C": "Job 1 is Automation, Job 2 is Augmentation, and Job 3 is Agency because the AI picks its own steps on future tasks unattended",
        "D": "Job 1 is Delegation, Job 2 is Augmentation, and Job 3 is Agency because unattended tasks require pre-written system instructions"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Lesson 0.3.1 distinguishes modes by who picks the next step and whether you are present: (1) Automation = AI executes a specific task from your specific instructions while you are there; (2) Augmentation = you and AI think together turn by turn; (3) Agency = AI works alone on tasks still to come, picking its own steps inside your setup.",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.1 Three modes (Figure 0.3.1)",
        "source_file": "018_how-ai-works_ai-fluency_three-ways.txt",
        "core_concept": "Scheduled unattended recurring jobs are Agency (AI picks steps alone for future tasks), not Automation."
      },
      "why_incorrect": {
        "A": "Even though people casually call scheduled jobs 'automation', Lesson 0.3.1 explicitly defines recurring unattended future work as Agency, not Automation.",
        "B": "Formatting 20 numbers from exact instructions is Automation (not Augmentation), and back-and-forth troubleshooting is Augmentation (not Agency).",
        "D": "Delegation is one of the 4Ds (a skill), not one of the three interaction modes (Automation, Augmentation, Agency)."
      },
      "full_justification": "Option C is correct because Automation covers user-specified single tasks, Augmentation covers turn-by-turn co-thinking, and Agency covers unattended future work where the AI picks its own steps. Options A, B, and D confuse scheduled Agency with Automation or mix skills with modes.",
      "category": "How AI Works"
    },
    {
      "id": 3,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "018_how-ai-works_ai-fluency_three-ways.txt",
      "concept": "Interaction Modes, Ladder of Interaction & Permission Independence",
      "question": "A manager deploys Brightline's monthly reconciliation as an AI Worker operating in Agency mode, and a colleague assumes that shifting from Chatbot mode to Agency mode automatically authorizes the worker to update accounting records and email vendors when discrepancies appear. Why is this assumption flawed?",
      "options": {
        "A": "Agency mode describes how you work with the AI rather than what it may do, since permissions are granted one action at a time",
        "B": "Agency mode authorizes internal accounting edits automatically, but requires separate user confirmation before sending external vendor emails",
        "C": "Moving up the Ladder of Interaction from Chatbot to AI Worker grants write permissions only after three consecutive error-free runs",
        "D": "Agency mode restricts the AI Worker to read-only access by default, whereas Automation mode grants full write access during live chats"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.3.1 explicitly warns: 'A mode says how you work with the AI, and it grants no permission. What an AI Worker may do is decided one action at a time.' An Agency-mode reconciliation can still be configured to change nothing and contact nobody.",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.1 Modes and permissions",
        "source_file": "018_how-ai-works_ai-fluency_three-ways.txt",
        "core_concept": "Interaction mode (Automation, Augmentation, Agency) grants zero permissions; allowed actions are decided individually."
      },
      "why_incorrect": {
        "B": "Agency mode grants neither internal accounting write permissions nor external email permissions; both must be explicitly allowed or withheld.",
        "C": "Permissions never unlock automatically based on a streak of error-free runs.",
        "D": "Neither Agency nor Automation inherently grants or withholds write access—mode and permissions are completely separate dimensions."
      },
      "full_justification": "Option A is correct because interaction mode governs workflow autonomy and presence, whereas permissions are configured action by action. Options B, C, and D invent partial permissions, streak unlocks, or mode-tied read/write defaults.",
      "category": "How AI Works"
    },
    {
      "id": 4,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "019_how-ai-works_ai-fluency_the-four-ds.txt",
      "concept": "Delegation Scope: What Stays Human & Pre-Run Setup",
      "question": "Before launching an unattended weekly invoice-filing agent, an office manager writes a detailed prompt explaining the folder naming format, but skips deciding whether the AI may move files without asking or modify ledger entries. Which D is incomplete, and why does it matter before the first run?",
      "options": {
        "A": "Description is incomplete because folder naming rules belong in product specifications while ledger edits belong in process steps",
        "B": "Discernment is incomplete because the manager has not yet reviewed the agent's first batch of filed invoices against the register",
        "C": "Diligence is incomplete because only the compliance officer can authorize file-system connectors for unattended background agents",
        "D": "Delegation is incomplete because it must define in writing what the AI does alone and what waits for a person before running"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Lesson 0.3.2 defines Delegation as deciding which work people do, which work the AI does, and how tasks are split. When the AI works alone, Delegation must be finalized in writing before the first run—explicitly stating what the AI handles alone and what waits for a person (like register edits or moving files).",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.2 Delegation",
        "source_file": "019_how-ai-works_ai-fluency_the-four-ds.txt",
        "core_concept": "Delegation decides task split—including what stays with a person—and must be written down before an unattended run starts."
      },
      "why_incorrect": {
        "A": "Deciding which actions the AI may take autonomously versus what waits for a human is Delegation, not Description.",
        "B": "Discernment happens after each run to judge outputs; deciding authority boundaries before the run is Delegation.",
        "C": "While Creation diligence covers choosing systems and data inputs, deciding task ownership and human approval gates is Delegation."
      },
      "full_justification": "Option D is correct because Delegation establishes task boundaries and human-reserved actions in writing before an unattended run executes. Options A, B, and C misclassify Delegation as Description, Discernment, or Diligence.",
      "category": "How AI Works"
    },
    {
      "id": 5,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "021_how-ai-works_ai-fluency_lab.txt",
      "concept": "Description & Written Behavior Under Uncertainty",
      "question": "In Lab 0.3, an analyst tests an unpersonalized Temporary Chat on three invoices where Buckeye Office Supply shows 'received August 6' but no due date. When she omits her pre-written Description rule, the chat estimates a due date 30 days later (September 5). Why must Description specify exact fallback behavior before an unattended run?",
      "options": {
        "A": "Written behavior instructions tell the run exact fallback text like 'no due date' so reviewers can spot gaps instead of silent guesses",
        "B": "Pre-written fallback strings enable deterministic database validation in the app, halting execution whenever a spreadsheet cell is blank",
        "C": "Pre-written fallback instructions route incomplete invoice rows into a human-review queue so the run pauses before generating totals",
        "D": "Specifying exact fallback wording locks the model's sampling behavior on blank fields so every monthly run formats gaps identically"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.3.2 and Lab 0.3 Step 4 show that in an unattended run, conversational coaching becomes written behavior. Telling the AI in advance to write exact words like 'no due date' (or 'the statement does not show') makes missing facts immediately visible to the human reviewer instead of letting the model guess 'September 5.'",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.2 Description & Lab 0.3 Step 4",
        "source_file": "021_how-ai-works_ai-fluency_lab.txt",
        "core_concept": "In unattended runs, Description turns into written behavior—explicitly specifying fallback phrases prevents silent guessing."
      },
      "why_incorrect": {
        "B": "Fallback phrases do not activate a deterministic app validator or halt execution; they guide the model's predicted output text.",
        "C": "Fallback wording in Description does not create workflow approval gates or pause execution—setting human-review pauses belongs to Delegation.",
        "D": "Written rules make exact wording far more likely rather than locking probabilistic sampling, which is why human Discernment remains essential."
      },
      "full_justification": "Option A is correct because written behavior in Description standardizes how unattended runs report missing data so reviewers can spot gaps immediately. Options B, C, and D invent app validators, cross-workspace training, or automatic web searches.",
      "category": "How AI Works"
    },
    {
      "id": 6,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "019_how-ai-works_ai-fluency_the-four-ds.txt",
      "concept": "Discernment Without Watching: Output + Run Record + Source (Figure 0.3.2)",
      "question": "Because Brightline's monthly reconciliation runs unattended at 2:00 p.m. on the first of the month, Dave was not present during execution. At 9:00 a.m. the next morning, what three evidence inputs must Dave inspect to practice full Discernment on both the result and how the AI arrived at it?",
      "options": {
        "A": "The final reconciliation table, the model's self-reported confidence score, and the chat's visible thinking summary",
        "B": "The final output table, the run's record of files read and written, and the primary source documents (statement, register, invoices)",
        "C": "The previous month's signed table, the system prompt template, and an AI-generated audit summary of the current run",
        "D": "The final reconciliation table, the vendor's email confirmation, and the model's token usage breakdown for the session"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Lesson 0.3.2 and Figure 0.3.2 specify that when nobody watched an unattended run, Discernment after the run relies on three inputs: (1) the output itself, (2) the run's record (what files it read/wrote and whether it followed written instructions), and (3) the primary source (statement, register, invoices).",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.2 Discernment (Figure 0.3.2)",
        "source_file": "019_how-ai-works_ai-fluency_the-four-ds.txt",
        "core_concept": "After an unattended run, Discernment inspects three things: the output, the run's record, and the primary source."
      },
      "why_incorrect": {
        "A": "A model's confidence or visible thinking summary is still predicted text and does not replace checking the run's record and primary source documents.",
        "C": "An AI-generated audit summary is not a substitute for inspecting the actual run record and primary invoices.",
        "D": "Token usage breakdowns do not show which files were read or whether figures match the source register and invoices."
      },
      "full_justification": "Option B is correct because Figure 0.3.2 explicitly routes output, run record, and primary source into post-run Discernment. Options A, C, and D substitute AI self-reports, summaries, or token counts for primary verification.",
      "category": "How AI Works"
    },
    {
      "id": 7,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "019_how-ai-works_ai-fluency_the-four-ds.txt",
      "concept": "Diligence Throughout: Three Stages & Downstream Disclosure",
      "question": "In Brightline's monthly reconciliation workflow, Dave verifies two line items against source invoices on Wednesday morning, confirms only the statement and register entered the run, ensures the table states it was AI-drafted, and signs off before sending it to Buckeye Office Supply and external auditors. How does Diligence operate across this timeline?",
      "options": {
        "A": "Diligence occurs only at final sign-off when Dave takes legal responsibility, while input selection and labeling belong to Description",
        "B": "Diligence applies strictly before the first run to filter confidential files, whereas post-run review and sign-off belong solely to Discernment",
        "C": "Diligence runs throughout in three parts: controlling what goes in before the run, disclosing AI use on the output, and signing after review",
        "D": "Diligence requires disclosing AI use only to internal staff who typed prompts, while external auditors rely solely on Dave's signature"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Lesson 0.3.2 explains why Diligence spans the whole timeline ('Throughout'): (1) before the run—deciding what system/data goes in (Creation diligence), (2) on the output—honest disclosure that AI was involved for everyone who relies on it including auditors (Transparency diligence), and (3) after review—someone signing and taking responsibility (Deployment diligence).",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.2 Diligence",
        "source_file": "019_how-ai-works_ai-fluency_the-four-ds.txt",
        "core_concept": "Diligence spans the whole workflow: what goes in (before), honest disclosure to all relying parties (during/on output), and sign-off (after)."
      },
      "why_incorrect": {
        "A": "Controlling what data goes in and disclosing AI involvement are core parts of Diligence (Creation and Transparency diligence), not Description.",
        "B": "Discernment judges output quality and process, whereas signing to take responsibility for using/sharing it is Deployment diligence.",
        "D": "Lesson 0.3.2 explicitly states that *everyone who relies on the work*—including Dave and external auditors who never typed to the AI—needs to know AI was involved."
      },
      "full_justification": "Option C is correct because Diligence encompasses pre-run data governance, transparent AI attribution for all downstream stakeholders, and post-review accountability sign-off. Options A, B, and D artificially restrict Diligence or omit downstream disclosure.",
      "category": "How AI Works"
    },
    {
      "id": 8,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "019_how-ai-works_ai-fluency_the-four-ds.txt",
      "concept": "Delegation Sub-Parts: Problem Awareness, Platform Awareness & Task Delegation",
      "question": "Before opening any AI tool for a quarterly audit, a team lead first clarifies the audit's exact objective and risk level, next evaluates which AI platform has the needed file-handling and reasoning capabilities, and finally decides which subtasks clerks handle versus what the AI drafts. Which sequence of Delegation sub-parts did she apply?",
      "options": {
        "A": "Problem awareness, followed by Platform awareness, followed by Task delegation",
        "B": "Product description, followed by Creation diligence, followed by Process delegation",
        "C": "Task delegation, followed by Platform awareness, followed by Performance description",
        "D": "Creation diligence, followed by Problem awareness, followed by Deployment delegation"
      },
      "correct": "A",
      "explanation": "Option A succeeds because the AI Fluency Framework divides Delegation into three exact parts: (1) Problem awareness (understanding your goal and the kind of work before bringing in AI), (2) Platform awareness (knowing what different AI systems can and cannot do), and (3) Task delegation (deciding task by task what AI does vs. what people do).",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.2 The framework's names for the parts (Delegation)",
        "source_file": "019_how-ai-works_ai-fluency_the-four-ds.txt",
        "core_concept": "Delegation's three parts: Problem awareness, Platform awareness, and Task delegation."
      },
      "why_incorrect": {
        "B": "Clarifying the goal and choosing capable platforms are Problem awareness and Platform awareness under Delegation, not Product description or Creation diligence.",
        "C": "Task delegation is the third step (splitting tasks), not the first step before understanding the goal.",
        "D": "Deployment diligence is taking responsibility for outputs after review; 'Deployment delegation' is not a framework term."
      },
      "full_justification": "Option A is correct because it matches the exact three Delegation components in order: Problem awareness, Platform awareness, and Task delegation. Options B, C, and D mix across Ds or invent framework labels.",
      "category": "How AI Works"
    },
    {
      "id": 9,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "019_how-ai-works_ai-fluency_the-four-ds.txt",
      "concept": "Description Sub-Parts: Product, Process & Performance Description",
      "question": "An analyst writes a prompt with three distinct instructions: (1) deliver a one-page markdown table for the controller, (2) cross-check each invoice against policy 4.1 before listing exceptions, and (3) keep replies concise and challenge any ambiguous figures rather than agreeing. Which Description sub-parts do these three instructions represent?",
      "options": {
        "A": "Process description, Performance description, and Product description respectively",
        "B": "Product description, Process description, and Performance description respectively",
        "C": "Product description, Task delegation, and Performance discernment respectively",
        "D": "Output specification, Process discernment, and Behavioral diligence respectively"
      },
      "correct": "B",
      "explanation": "Option B succeeds because the AI Fluency Framework defines Description's three parts as: Product description (what you want back—format, audience, style), Process description (how the AI should approach the request—steps to follow), and Performance description (how the AI should behave during collaboration—e.g., concise, challenging).",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.2 The framework's names for the parts (Description)",
        "source_file": "019_how-ai-works_ai-fluency_the-four-ds.txt",
        "core_concept": "Description's three parts: Product (what comes back), Process (steps to follow), Performance (behavior during collaboration)."
      },
      "why_incorrect": {
        "A": "This reverses the order: the one-page table for the controller is Product description, not Process description.",
        "C": "Specifying steps for the AI to follow is Process description (not Task delegation), and setting collaboration tone beforehand is Performance description (not Discernment).",
        "D": "These are not the framework's three Description sub-parts (Product, Process, Performance description)."
      },
      "full_justification": "Option B is correct because it maps output format/audience to Product description, execution steps to Process description, and collaborative demeanor to Performance description. Options A, C, and D reorder or mislabel the framework terms.",
      "category": "How AI Works"
    },
    {
      "id": 10,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "019_how-ai-works_ai-fluency_the-four-ds.txt",
      "concept": "Discernment Sub-Parts: Product, Process & Performance Discernment",
      "question": "During a review of an AI-assisted vendor audit, a reviewer checks whether the final variance numbers are accurate for the controller, inspects the AI's intermediate steps to catch a skipped tax check, and evaluates whether the AI's terse communication style hid key caveats during the session. Which Discernment sub-parts correspond to those three checks?",
      "options": {
        "A": "Product discernment, Process discernment, and Performance discernment respectively",
        "B": "Deployment diligence, Process discernment, and Performance description respectively",
        "C": "Product discernment, Platform awareness, and Transparency diligence respectively",
        "D": "Process discernment, Product discernment, and Performance discernment respectively"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Discernment's three framework parts are: Product discernment (judging output quality, accuracy, and relevance), Process discernment (judging how the AI arrived at its output—logic errors, skipped steps), and Performance discernment (judging how the AI behaved and communicated during the work).",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.2 The framework's names for the parts (Discernment)",
        "source_file": "019_how-ai-works_ai-fluency_the-four-ds.txt",
        "core_concept": "Discernment's three parts: Product (output quality), Process (how it got there), Performance (how it behaved/communicated)."
      },
      "why_incorrect": {
        "B": "Judging output accuracy is Product discernment (not Deployment diligence, which is signing/taking responsibility), and judging AI behavior after the fact is Performance discernment (not Description).",
        "C": "Inspecting intermediate steps for skipped checks is Process discernment (not Platform awareness), and evaluating communication style is Performance discernment (not Transparency diligence).",
        "D": "This swaps the first two checks: accuracy of the final table is Product discernment, while inspecting intermediate steps is Process discernment."
      },
      "full_justification": "Option A is correct because it maps output accuracy to Product discernment, intermediate-step logic to Process discernment, and collaboration behavior to Performance discernment. Options B, C, and D confuse or swap framework categories.",
      "category": "How AI Works"
    },
    {
      "id": 11,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "019_how-ai-works_ai-fluency_the-four-ds.txt",
      "concept": "Diligence Sub-Parts: Creation, Transparency & Deployment Diligence",
      "question": "Before delegating an HR compensation review, a director chooses an enterprise-approved AI workspace with memory disabled for sensitive salaries, notes on the final memo that AI assisted with drafting, and personally verifies and signs the memo before distribution. Which Diligence sub-parts did she fulfill?",
      "options": {
        "A": "Platform awareness, Product discernment, and Task delegation",
        "B": "Problem awareness, Performance description, and Process discernment",
        "C": "Creation diligence, Transparency diligence, and Deployment diligence",
        "D": "Creation diligence, Performance discernment, and Deployment delegation"
      },
      "correct": "C",
      "explanation": "Option C succeeds because the AI Fluency Framework defines Diligence's three parts as: Creation diligence (choosing systems carefully and controlling what data goes in), Transparency diligence (being honest about AI's part with everyone who needs to know), and Deployment diligence (checking and taking responsibility for outputs you use or share).",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.2 The framework's names for the parts (Diligence)",
        "source_file": "019_how-ai-works_ai-fluency_the-four-ds.txt",
        "core_concept": "Diligence's three parts: Creation diligence (system/inputs), Transparency diligence (disclosure), Deployment diligence (checking & standing behind output)."
      },
      "why_incorrect": {
        "A": "Choosing systems/data governance for ethical/privacy care is Creation diligence, disclosing AI involvement is Transparency diligence, and signing off is Deployment diligence.",
        "B": "None of those three actions map to Problem awareness, Performance description, or Process discernment.",
        "D": "Disclosing AI use on the memo is Transparency diligence (not Performance discernment), and 'Deployment delegation' is not a framework term."
      },
      "full_justification": "Option C is correct because governing system/data inputs, disclosing AI assistance, and signing off on shared outputs define Creation, Transparency, and Deployment diligence. Options A, B, and D mix unrelated or invented terms.",
      "category": "How AI Works"
    },
    {
      "id": 12,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "020_how-ai-works_ai-fluency_putting-them-together.txt",
      "concept": "The 4D Loop Over Time & Pre-Run Plan Iteration (Figure 0.3.3)",
      "question": "Dave writes a markdown 4D plan on August 24 for Brightline's monthly reconciliation. On September 1, the AI runs unattended and produces a table and run record. On September 2, Dave spots an edge-case calculation error while checking two differences against source invoices. According to the 4D loop in Figure 0.3.3, how should Dave resolve this before October's run?",
      "options": {
        "A": "Correct the table directly in the September 1 output file and rely on the app's cross-chat memory to apply that fix in October",
        "B": "Open the September 1 run thread and reply with a correction so the model updates its reconciliation behavior for future monthly runs",
        "C": "Wait until October 1 and monitor the unattended run live so he can intervene mid-stream if the same edge case recurs",
        "D": "Fix the September output manually for sign-off, then update the written 4D plan page before the next monthly run starts"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Lesson 0.3.3 states that in an unattended 4D loop, people act at the two ends—before the run (writing/updating the 4D plan) and after the run (checking output + run record against sources). When a check fails, Dave updates the pre-run 4D plan page so the next run reads the improved instructions.",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.3 The 4D loop (Figure 0.3.3)",
        "source_file": "020_how-ai-works_ai-fluency_putting-them-together.txt",
        "core_concept": "When a post-run check fails in an unattended 4D loop, update the pre-run 4D plan page before the next run."
      },
      "why_incorrect": {
        "A": "Cross-chat memory is not a substitute for explicit rules on the pre-run 4D plan page, and fixing only the September output leaves October broken.",
        "B": "Replying inside the finished September 1 thread does not update the pre-run 4D plan page that future independent runs read.",
        "C": "Monitoring an unattended monthly run live defeats Agency mode and does not fix the underlying pre-run plan."
      },
      "full_justification": "Option D is correct because the 4D loop iterates by feeding post-run Discernment findings back into the written pre-run 4D plan before the next scheduled execution. Options A, B, and C rely on memory, old thread replies, or live babysitting.",
      "category": "How AI Works"
    },
    {
      "id": 13,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "020_how-ai-works_ai-fluency_putting-them-together.txt",
      "concept": "Four Beginner Mistakes Mapped to Missing Ds",
      "question": "During a post-mortem of three failed AI workflows, an auditor finds: (1) an agent emailed a vendor without permission because nobody set boundaries beforehand, (2) a summary omitted overdue items because the user accepted a vague first draft, and (3) an unverified report entered the ledger simply because it looked tidy. Which missing Ds caused these three failures?",
      "options": {
        "A": "Missing Diligence, missing Discernment, and missing Description respectively",
        "B": "Missing Delegation, missing Description, and missing Discernment respectively",
        "C": "Missing Description, missing Delegation, and missing Diligence respectively",
        "D": "Missing Delegation, missing Discernment, and missing Diligence respectively"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Lesson 0.3.3 maps the four beginner mistakes directly to missing Ds: typing/running before deciding what AI may do alone = missing Delegation; taking a weak first answer/omitting requirements = missing Description; trusting a tidy answer because it looks finished = missing Discernment; thinking about data/sign-off too late = missing Diligence.",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.3 A mistake in a chat, and in a run",
        "source_file": "020_how-ai-works_ai-fluency_putting-them-together.txt",
        "core_concept": "Map failures to missing Ds: boundary overreach (Delegation), omitted output specs (Description), trusting tidy output (Discernment)."
      },
      "why_incorrect": {
        "A": "Permitting/forbidding autonomous vendor emails is Delegation (not Diligence), accepting a weak first draft is Description, and trusting tidy output unread is Discernment.",
        "C": "This scrambles all three mappings across boundary setting, output specification, and post-run verification.",
        "D": "Accepting a weak first draft that omitted items is a Description failure (not Discernment), and trusting a tidy unverified report is Discernment."
      },
      "full_justification": "Option B is correct because unauthorized actions stem from missing Delegation, vague omitted outputs from missing Description, and unverified tidy reports from missing Discernment. Options A, C, and D mismatch these root causes.",
      "category": "How AI Works"
    },
    {
      "id": 14,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "020_how-ai-works_ai-fluency_putting-them-together.txt",
      "concept": "Pre-Run Delegation Setup Check (Account, Least-Privilege, Destination, Gates)",
      "question": "Before enabling an AI Worker to run Brightline's weekly accounts-payable summary unattended, the lead confirms the worker has access to the AP register, sets the output folder, and drafts the markdown brief. Which additional Delegation setup check does Lesson 0.3.3 require before the AI works alone?",
      "options": {
        "A": "Confirming the right account, limiting access strictly to what the job needs, and specifying which actions must ask a human first",
        "B": "Running three practice chats with memory enabled so the worker learns the controller's formatting preferences before its first run",
        "C": "Verifying that the run's output log records every source file read and disclosing AI assistance on the final summary header",
        "D": "Drafting a detailed Product and Process description checklist so the worker knows which exception rules apply to each vendor"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.3.3 specifies four pre-run Delegation setup checks: (1) the right account, (2) access to what the job needs and no more (least privilege), (3) where the result will go, and (4) which actions will ask you first.",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "0.3.3 A daily checklist (Before the AI works alone)",
        "source_file": "020_how-ai-works_ai-fluency_putting-them-together.txt",
        "core_concept": "Pre-run Delegation setup checks: right account, least-privilege access, result destination, and human-approval gates."
      },
      "why_incorrect": {
        "B": "Practice chats do not train the worker or replace least-privilege account scoping and explicit approval gates.",
        "C": "Inspecting the run's output log is post-run Discernment and disclosing AI assistance is Transparency diligence, not pre-run Delegation setup.",
        "D": "Specifying output structure and exception steps belongs to Description rather than Delegation's account, access, destination, and approval-gate setup."
      },
      "full_justification": "Option A is correct because right account, least-privilege access, and explicit approval gates complete the pre-run Delegation setup checklist. Options B, C, and D rely on practice chats, excessive email permissions, or reasoning effort.",
      "category": "How AI Works"
    },
    {
      "id": 15,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "021_how-ai-works_ai-fluency_lab.txt",
      "concept": "Lab 0.3 Triage: Naming Which D Comes Next",
      "question": "In Lab 0.3 Step 3, an analyst evaluates two situations: (X) a checked late-payment table is ready to go to a vendor, but nobody decided who signs it or whether the vendor is told AI drafted it; (Y) an AI's table reports County Freight owes $2,980.00, and the analyst is about to copy that figure into Dave's report. Which D is needed next in X and Y?",
      "options": {
        "A": "Situation X needs Delegation to assign vendor delivery, while Situation Y needs Description to format the $2,980.00 column",
        "B": "Situation X needs Discernment to re-check late payments, while Situation Y needs Diligence to disclose the $2,980.00 balance",
        "C": "Situation X needs Diligence for sign-off and AI disclosure, while Situation Y needs Discernment to verify $2,980.00 against the invoice",
        "D": "Situation X needs Description to draft the vendor cover note, while Situation Y needs Delegation to decide if Dave reviews $2,980.00"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Lab 0.3 Step 3 explicitly classifies: Situation X (checked table ready to share without deciding who signs or whether the vendor is told AI made it) needs Diligence (Deployment + Transparency diligence); Situation Y (about to copy '$2,980.00' into Dave's report) needs Discernment (verifying the number against the source invoice first).",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "Lab 0.3 Step 3 (Name the next D)",
        "source_file": "021_how-ai-works_ai-fluency_lab.txt",
        "core_concept": "Sign-off and AI disclosure require Diligence; verifying an AI-reported figure against its invoice before relying on it requires Discernment."
      },
      "why_incorrect": {
        "A": "Deciding who signs and disclosing AI involvement is Diligence (not Delegation), and verifying a figure's truth is Discernment (not Description).",
        "B": "Situation X states the table is already checked, so the missing step is sign-off/disclosure (Diligence), while Situation Y needs invoice verification (Discernment).",
        "D": "Drafting a cover note misses the ethical/accountability gap (Diligence), and verifying $2,980.00 against its invoice is Discernment (not Delegation)."
      },
      "full_justification": "Option C is correct because Situation X lacks sign-off and AI disclosure (Diligence) while Situation Y requires verifying a figure against its source invoice before use (Discernment). Options A, B, and D misclassify these triage steps.",
      "category": "How AI Works"
    },
    {
      "id": 16,
      "chapter": "How AI Works",
      "chapterId": 15,
      "section": "AI Fluency: The 4Ds",
      "sourceFile": "021_how-ai-works_ai-fluency_lab.txt",
      "concept": "Lab 0.3 Unpersonalized Testing & Residual Variance",
      "question": "In Lab 0.3 Step 4, why does the lab instruct you to test your 'no due date' Description line in an incognito or Temporary (Unpersonalized) chat—and why does the troubleshooting guide warn that even with a clear written rule, a human Discernment check is still required?",
      "options": {
        "A": "Temporary chats disable sampling variance completely, while human checks remain needed only to verify spreadsheet column formatting",
        "B": "Incognito chats prevent saved memory from masking missing rules, and written lines make exact wording much more likely rather than certain",
        "C": "Unpersonalized chats force the model to ignore system prompts, allowing raw Description lines to be tested without RLHF tone filters",
        "D": "Temporary chats disable external tool calls and file readers, proving whether the Description line functions from training alone"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Lab 0.3 Step 4 uses an incognito/Temporary chat (no saved memory) so prior chats cannot silently carry your rule across—exposing what an unattended fresh run actually sees. And as the troubleshooting note explains, replies still vary probabilistically: a written line makes the right wording far more likely, not 100% guaranteed, which is why human Discernment stays in the plan.",
      "source_reference": {
        "chapter": "Part 0 (0.3): AI Fluency: The 4Ds",
        "sub_section": "Lab 0.3 Step 4 & If something goes wrong",
        "source_file": "021_how-ai-works_ai-fluency_lab.txt",
        "core_concept": "Test Description rules in memory-free chats to simulate fresh runs, and keep human Discernment because written rules raise likelihood without guaranteeing perfection."
      },
      "why_incorrect": {
        "A": "Temporary chats do not disable token sampling variance, and human Discernment verifies factual accuracy as well as wording.",
        "C": "Incognito/Temporary chats still use the app's standing system prompts and RLHF weights—they simply exclude saved personal memory.",
        "D": "Incognito/Temporary chats isolate saved personal memory rather than disabling tools or file reading—Lab 0.3 tests a pasted invoice list without memory carryover."
      },
      "full_justification": "Option B is correct because memory-free chats prevent saved memory from hiding missing instructions, and probabilistic variance means written Description lines still require post-run Discernment. Options A, C, and D misstate sampling, system prompts, or model selection.",
      "category": "How AI Works"
    }
  ]
};
