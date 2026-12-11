// Part II. Managing AI Workers — Chapter 10: Governance and Responsible Use
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["06_governance_and_responsible_use"] = {
  "sectionId": "06_governance_and_responsible_use",
  "chapterId": 26,
  "chapterTitle": "Managing AI Workers",
  "title": "Governance and Responsible Use",
  "totalQuestions": 20,
  "questions": [
    {
      "id": 1,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "041_managing-ai-workers_governance-and-responsible-use_overview.txt",
      "bloom_level": "Analyze",
      "concept": "Three Pillars of Diligence: Creation, Transparency, and Deployment",
      "question": "During a turbulent month, three incidents hit an accounting team: (1) raw contractor tax IDs are uploaded into a personal workspace that allows model training, (2) an AI-drafted balance schedule reaches external auditors with zero notice that AI generated it, and (3) a supervisor's signature goes onto an unreviewed output containing currency errors. Which specific diligence breakdown matches each incident?",
      "options": {
        "A": "Creation diligence on upload, Transparency diligence on notice, and Deployment diligence on sign-off",
        "B": "Deployment diligence on upload, Creation diligence on notice, and Transparency diligence on sign-off",
        "C": "Transparency diligence on upload, Deployment diligence on notice, and Creation diligence on sign-off",
        "D": "Creation diligence on upload, Deployment diligence on notice, and Transparency diligence on sign-off"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Creation diligence governs what data enters an AI route and where (incident 1), Transparency diligence governs telling recipients when AI was involved (incident 2), and Deployment diligence governs standing behind and verifying what is sent under your name (incident 3).",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "Overview — Three parts of Diligence",
        "source_file": "041_managing-ai-workers_governance-and-responsible-use_overview.txt",
        "core_concept": "Diligence splits into Creation (data inputs/routes), Transparency (disclosing AI involvement), and Deployment (verifying outputs you stand behind)."
      },
      "why_incorrect": {
        "B": "Scrambles Deployment, Creation, and Transparency across upload, notice, and sign-off.",
        "C": "Mislabels personal-account uploads as Transparency and missed human sign-off as Creation.",
        "D": "Swaps Transparency and Deployment between undisclosed AI output and unread executive sign-off."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 14w | D: 14w) because upload controls belong to Creation, AI disclosure belongs to Transparency, and standing behind verified work belongs to Deployment. Options B, C, and D permute those three diligence pillars.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 2,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "042_managing-ai-workers_governance-and-responsible-use_appropriate-use.txt",
      "bloom_level": "Evaluate",
      "concept": "Classifying Specific Activities Across Three Governance Answers & Deciding Factor",
      "question": "An operations director insists an AI Worker must remain barred from supplier termination workflows because ending major contracts is irreversible. A governance lead counters that drafting a termination recommendation memo differs from issuing the decision itself, and argues against assigning numerical weights across the five risk screens. Which evaluation aligns with responsible use classification?",
      "options": {
        "A": "Score every risk screen numerically and block drafting whenever subject matter involves supplier contracts",
        "B": "Classify the delegated activity separately and name the single deciding screen that shifts categories",
        "C": "Classify drafting as freely appropriate whenever internal employees promise to glance over outgoing mail",
        "D": "Treat supplier termination research as forbidden under vendor policies rather than human-owned work"
      },
      "correct": "B",
      "explanation": "Option B succeeds because governance classifies the specific delegated activity (drafting a recommendation can be appropriate with review/safeguards, whereas making the final termination decision remains inappropriate/human-owned) and picks the deciding factor—the single screen whose change moves the category—rather than summing five arbitrary scores.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.1 Three answers & Five screens",
        "source_file": "042_managing-ai-workers_governance-and-responsible-use_appropriate-use.txt",
        "core_concept": "Classify the exact delegated activity—not the broad topic—by identifying the single deciding screen rather than totaling numeric screen scores."
      },
      "why_incorrect": {
        "A": "Sums numeric scores and conflates the broad subject with the specific support activity.",
        "C": "Downgrades a high-consequence memo to unrestricted use based on informal glancing.",
        "D": "Confuses inappropriate human-owned decisions with policy-forbidden activities where AI takes zero part."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 14w | D: 14w) because governance classifies each concrete activity and relies on the single deciding screen rather than numeric scoring or topic-wide bans. Options A, C, and D total scores, drop safeguards, or misclassify forbidden uses.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 3,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "042_managing-ai-workers_governance-and-responsible-use_appropriate-use.txt",
      "bloom_level": "Analyze",
      "concept": "Excluded-Item Blind Spots & Prompt-Induced Bias in Shortlists",
      "question": "A manager briefs an AI Worker to list vendors worth paying early, requesting \"strategic partners prioritized first.\" Every row on the 14-vendor shortlist checks out accurately during human review—yet small regional suppliers owed timely 15-day payouts are pushed overdue another week. What created this blind spot, and what stops it?",
      "options": {
        "A": "Small model context limits dropped tail rows, fixed by switching to a larger model",
        "B": "Connector folder sorting hid small vendors, fixed by alphabetical spreadsheet sorting before output",
        "C": "Unstated brief criteria biased selection, fixed by sampling excluded rows and stating explicit priorities",
        "D": "Automated approval bypassed human review, fixed by reading included vendor names twice more"
      },
      "correct": "C",
      "explanation": "Option C succeeds because shortlists create the easiest harm to miss when reviewers check what was included without checking what was left out, and vague brief phrasing like \"strategic partners\" introduces size bias—requiring sampling excluded records and explicitly encoding company commitments (such as 15-day due dates first) directly in the brief.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.1 Who the list left out",
        "source_file": "042_managing-ai-workers_governance-and-responsible-use_appropriate-use.txt",
        "core_concept": "Sample what shortlists exclude as well as include, and eliminate vague brief phrasing that introduces unstated selection bias."
      },
      "why_incorrect": {
        "A": "Misattributes brief-driven selection bias to model window size instead of missing priority rules.",
        "B": "Blames alphabetical sorting rather than sampling excluded records and fixing brief criteria.",
        "D": "Re-checking included names misses excluded vendors entirely."
      },
      "full_justification": "Option C is correct (A: 14w | B: 13w | C: 14w | D: 13w) because vague brief criteria created selection bias that escaped included-only review, requiring excluded-row sampling and explicit rules. Options A, B, and D blame context limits, sort order, or re-reading included rows.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 4,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "042_managing-ai-workers_governance-and-responsible-use_appropriate-use.txt",
      "bloom_level": "Apply",
      "concept": "When to Disclose AI Involvement and Escalate Governance Questions",
      "question": "Where internal policies stay silent on disclosure, an operations lead evaluates three AI-assisted outputs: (1) reformatting an internal inventory table, (2) drafting a liabilities exhibit for external auditors, and (3) filtering hundreds of seasonal warehouse job applicants. How should disclosure and escalation be handled across these three cases?",
      "options": {
        "A": "Skip disclosure on internal tables and auditor exhibits, while disclosing silently inside employment logs",
        "B": "Disclose uniformly across internal table edits, withhold auditor notices, and decide screening rules locally",
        "C": "Let each reviewer opt out of disclosure whenever external auditors sign confidentiality agreements",
        "D": "Omit internal table notices, disclose on auditor exhibits, and disclose plus escalate hiring use"
      },
      "correct": "D",
      "explanation": "Option D succeeds because when explicit laws/rules do not mandate disclosure, ask whether knowing AI participated changes the reader's understanding—usually unnecessary for routine internal table formatting, usually expected for external auditor schedules, and mandatory (with qualified human review + clear disclosure + escalation above team authority) for broad high-stakes employment screening.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.1 Disclosure & Escalation",
        "source_file": "042_managing-ai-workers_governance-and-responsible-use_appropriate-use.txt",
        "core_concept": "Disclose when AI involvement changes reader understanding (e.g., external audit schedules); disclose clearly and escalate high-impact employment uses."
      },
      "why_incorrect": {
        "A": "Withholds meaningful disclosure from external auditors and hides hiring notifications in backend logs.",
        "B": "Adds noise to trivial internal formatting while hiding material AI drafting from auditors and failing to escalate hiring.",
        "C": "Treats NDAs as erasing reader-understanding transparency obligations."
      },
      "full_justification": "Option D is correct (A: 14w | B: 14w | C: 13w | D: 14w) because disclosure follows reader impact and high-stakes employment screening requires transparent notice plus senior escalation. Options A, B, and C hide external notices or keep high-risk hiring local.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 5,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "042_managing-ai-workers_governance-and-responsible-use_appropriate-use.txt",
      "bloom_level": "Evaluate",
      "concept": "Outer Policy Boundaries: High-Risk Regulated Domains vs. Forbidden Uses",
      "question": "A compliance lead compares two requests: (1) ranking rental housing applications and drafting rejection summaries, and (2) scraping private personal records without consent to build hidden behavioral profiles of contractors. How do vendor usage policies distinguish these two boundaries from standard organizational risk classification?",
      "options": {
        "A": "Housing requires qualified review with disclosure, whereas non-consensual private profiling permits zero participation",
        "B": "Both tasks sit inside standard review tiers provided an operations manager checks final summaries",
        "C": "Rental screening allows unreviewed automation locally, while private profiling stays permissible behind internal accounts",
        "D": "Both uses count as ordinary inappropriate tasks where AI drafts background notes for managers"
      },
      "correct": "A",
      "explanation": "Option A succeeds because vendor usage policies establish an outer boundary: high-risk regulated domains like housing require a qualified human to review recommendations with override authority plus clear applicant disclosure, whereas forbidden uses (such as building private profiles without consent, scams, or cyberattacks) permit zero participation—not even supportive drafting under \"inappropriate.\"",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.1 The outer edge",
        "source_file": "042_managing-ai-workers_governance-and-responsible-use_appropriate-use.txt",
        "core_concept": "High-risk domains (housing, employment, credit) require qualified human review and disclosure; forbidden uses (non-consensual profiling) bar any AI participation."
      },
      "why_incorrect": {
        "B": "Treats a usage-policy forbidden activity as reviewable through internal management checks.",
        "C": "Violates high-risk housing review mandates and confuses private workspace scope with consent.",
        "D": "Fails to distinguish human-owned inappropriate tasks (which AI may support) from strictly forbidden tasks."
      },
      "full_justification": "Option A is correct (A: 13w | B: 14w | C: 14w | D: 14w) because housing mandates human review and notice while non-consensual profiling crosses the forbidden edge prohibiting any participation. Options B, C, and D permit forbidden or unreviewed high-risk use.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 6,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "043_managing-ai-workers_governance-and-responsible-use_can-this-data-go-in.txt",
      "bloom_level": "Apply",
      "concept": "Data Classification Tiers, Purpose Limitation & Route-Specific Approval",
      "question": "A coordinator has company authorization to use a vendor's workspace tool, and prepares a benefits spreadsheet containing employee payroll tax IDs alongside unfamiliar compliance fields she suspects fall between medium and high sensitivity. The organization originally collected these records strictly for statutory tax withholding rather than analytics. How must she govern this upload?",
      "options": {
        "A": "Default uncertain fields upward to restricted handling, verify the route, and ask data owners",
        "B": "Classify ambiguous fields at the lower tier temporarily so routine internal analysis moves smoothly",
        "C": "Upload directly because the AI product holds enterprise approval and totals hide individual patterns",
        "D": "Replace vendor product checks with prompt reminders instructing the tool to ignore sensitive columns"
      },
      "correct": "A",
      "explanation": "Option A succeeds because data classification requires defaulting uncertain boundary fields to the higher protection tier until the policy owner decides, evaluating the specific route + data tier rather than assuming blanket AI-product approval covers everything, and consulting the data owner whenever data is repurposed beyond its original collection reason.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.2 What the task needs & What was the data collected for?",
        "source_file": "043_managing-ai-workers_governance-and-responsible-use_can-this-data-go-in.txt",
        "core_concept": "Default unclear data tiers upward, evaluate specific routes rather than products broadly, and get data-owner approval for secondary purposes."
      },
      "why_incorrect": {
        "B": "Inverts the safety default by downgrading ambiguous sensitive data.",
        "C": "Conflates general product permission with route-specific and purpose-specific data approval.",
        "D": "Relies on non-binding prompt instructions instead of data governance permissions."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 14w | D: 14w) because uncertain tiers default upward, route and tier must match, and secondary purposes require data-owner sign-off. Options B, C, and D assume broad product clearance or downgrade ambiguous fields.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 7,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "043_managing-ai-workers_governance-and-responsible-use_can-this-data-go-in.txt",
      "bloom_level": "Analyze",
      "concept": "Redaction vs. Pseudonymization vs. De-Identification & Free-Text Risks",
      "question": "Before uploading an attrition CSV under a policy requiring de-identified records, an analyst strips the Name column and swaps Employee IDs for sequential labels (`E-01` through `E-90`), keeping the linking key on her laptop. However, she retains exact job titles, site locations, exact hire dates, and unscreened free-text exit notes naming managers and medical leave. What broke de-identification?",
      "options": {
        "A": "Sequential labels qualify as fully anonymous provided the linking file stays outside vendor storage",
        "B": "Linked codes merely pseudonymize, while indirect attributes and unscreened free text expose individual identities",
        "C": "Prompting the AI to scrub exit notes immediately after upload satisfies pre-upload policy rules",
        "D": "Removing full names automatically drops a spreadsheet file from restricted status to public green"
      },
      "correct": "B",
      "explanation": "Option B succeeds because replacing IDs with codes while a linking key exists produces pseudonymized (not anonymous) data, combinations like exact job title + site + start date still single out individuals (requiring widening dates to years, etc.), and free-text comment fields often carry names or health details that must be screened and stripped BEFORE upload—plus redacted files should be tested against known cases to confirm usefulness wasn't broken.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.2 How do you cut a file down before it goes in?",
        "source_file": "043_managing-ai-workers_governance-and-responsible-use_can-this-data-go-in.txt",
        "core_concept": "Codes with a lookup key are pseudonymization, not anonymization; widen indirect identifiers and screen free-text notes before uploading."
      },
      "why_incorrect": {
        "A": "Confuses pseudonymization (coded records with a lookup key) with true irreversible anonymization.",
        "C": "Uploading unscreened notes to let the AI clean them discloses sensitive details first.",
        "D": "Misunderstands tier reduction—indirect identifiers keep data identifiable rather than public green."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 14w | D: 14w) because coded IDs remain pseudonymized while job+site+hire-date combinations and unscreened free-text notes re-identify workers. Options A, C, and D confuse pseudonymization, post-upload scrubbing, or green classification.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 8,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "043_managing-ai-workers_governance-and-responsible-use_can-this-data-go-in.txt",
      "bloom_level": "Evaluate",
      "concept": "Why Incognito Chats and Deletion Promises Fail De-Identification Mandates",
      "question": "Pressed for time, a specialist skips removing customer phone numbers from an external vendor export, opens an incognito chat with memory off, writes \"Do not retain or train on this spreadsheet,\" and runs Python code analysis on the raw file. Why does this configuration fail both policy compliance and input security?",
      "options": {
        "A": "Code tools analyze summary totals locally without sending raw file columns to vendor servers",
        "B": "Turning memory off converts sensitive customer exports into compliant de-identified workplace analysis records",
        "C": "Deleting the active incognito session immediately reverses prior disclosure of unredacted personal identifiers",
        "D": "Retention switches cannot undo disclosure, chat promises lack enforcement, and external files carry injections"
      },
      "correct": "D",
      "explanation": "Option D succeeds because incognito/temporary chats and file deletions limit future retention rather than whether identifiable data was sent (failing policies requiring de-identification prior to upload), natural-language requests like \"do not keep this\" are wishes rather than technical controls, and code-execution uploads transmit the entire file—including hidden prompt-injection risks inside external spreadsheets.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.2 Is a file for analysis different? & The way in",
        "source_file": "043_managing-ai-workers_governance-and-responsible-use_can-this-data-go-in.txt",
        "core_concept": "Incognito chats limit retention rather than pre-upload disclosure; prompt wishes are not controls, and code uploads send full untrusted files."
      },
      "why_incorrect": {
        "A": "Incorrectly claims Python code execution keeps raw columns off vendor servers—the full upload enters the runtime.",
        "B": "Confuses disabling memory with satisfying de-identification rules.",
        "C": "Assumes post-upload deletion cancels an unauthorized data transmission."
      },
      "full_justification": "Option D is correct (A: 14w | B: 14w | C: 13w | D: 14w) because private retention settings cannot substitute for pre-upload de-identification, prompt wishes lack enforcement, and untrusted uploads pose injection hazards. Options A, B, and C claim local execution or retroactive compliance.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 9,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "044_managing-ai-workers_governance-and-responsible-use_ownership-and-takedown.txt",
      "bloom_level": "Analyze",
      "concept": "Knowledge Ownership Roles plus Deprecation vs. Formal Takedown",
      "question": "An audit reveals two distinct knowledge issues: (1) an outdated 2024 shipping table was smoothly superseded by a 2026 edition, and (2) an old vendor-onboarding memo advising insecure email confirmations remains discoverable and actively misled staff. How must governance handle deprecation versus takedown, and who exercises each authority?",
      "options": {
        "A": "Deprecation hides old rules silently while takedown removes unsafe items with logged verification checks",
        "B": "Knowledge owners order emergency takedowns unilaterally while incident owners manage routine policy version updates",
        "C": "Deprecate safe superseded guides with successor links, and execute logged cross-store takedown for unsafe notes",
        "D": "Leave both documents inside shared folders with date banners so workers pick newer records"
      },
      "correct": "C",
      "explanation": "Option C succeeds because deprecation (ordered by an owner or takedown authority) stops serving an older rule to workers while leaving it visible to humans with a pointer to its successor, whereas takedown (ordered by a named takedown authority) removes unsafe/wrong/unlicensed material from every reachable place—logging who withdrew it, when, and why, stripping every served copy, querying to prove unfindability, and notifying affected staff.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.3 Who owns knowledge? & Deprecated vs. Taken down",
        "source_file": "044_managing-ai-workers_governance-and-responsible-use_ownership-and-takedown.txt",
        "core_concept": "Deprecate superseded valid guides with successor pointers; formally take down unsafe/wrong knowledge with logs, complete copy removal, query verification, and user notice."
      },
      "why_incorrect": {
        "A": "Inaccurately claims deprecation hides superseded rules silently rather than keeping them visible with successor pointers.",
        "B": "Swaps takedown-authority and incident-owner responsibilities against knowledge-owner maintenance.",
        "D": "Leaves unsafe guidance readable by workers and connectors based on passive date banners."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 15w | D: 14w) because deprecation leaves successor pointers for humans while takedown logs removal of unsafe records across every store and verifies unfindability. Options A, B, and D hide superseded guides, swap roles, or leave unsafe memos searchable.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 10,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "044_managing-ai-workers_governance-and-responsible-use_ownership-and-takedown.txt",
      "bloom_level": "Apply",
      "concept": "Unlinked Uploaded Copies During Takedowns & Third-Party Licensing Limits",
      "question": "After withdrawing a flawed policy guide from the central knowledge repository, a compliance lead discovers an AI workspace project still cites the defective text. Separately, a team proposes pasting a paid industry benchmark report licensed for human reading into the project files so the worker references current figures. What explains both situations?",
      "options": {
        "A": "Central takedowns automatically purge uploaded project files, and paid subscriptions allow internal project redistribution",
        "B": "Uploaded files operate as live projections, and licensed reports require removing author attribution blocks",
        "C": "Uploaded files act like unlinked photocopies needing manual deletion, and reading licenses forbid ingestion",
        "D": "Moving the flawed guide into an archived folder blocks retrieval, while paid reports stay fair use"
      },
      "correct": "C",
      "explanation": "Option C succeeds because centrally linked projections close together upon withdrawal, whereas files uploaded manually into workspace projects or copied into shared folders act like physical photocopies—requiring manual deletion, restricted evidence-only archival if needed, and query tests—and third-party paid reports licensed strictly for reading may not be copied into AI projects.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.3 How do you take knowledge down everywhere? & May you use any material you have?",
        "source_file": "044_managing-ai-workers_governance-and-responsible-use_ownership-and-takedown.txt",
        "core_concept": "Manually uploaded project files behave like unlinked photocopies needing manual removal; third-party reading licenses prohibit pasting into AI projects."
      },
      "why_incorrect": {
        "A": "Incorrectly assumes central deletions propagate into manual uploads and ignores copyright/license scope.",
        "B": "Reverses projections vs. manual photocopies and misstates licensing requirements.",
        "D": "Leaves connector-accessible archived folders searchable and misapplies copyright permissions."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 14w | D: 14w) because manual project uploads act as unlinked photocopies needing individual cleanup while reading-licensed reports violate usage terms inside AI projects. Options A, B, and D assume auto-purging or permissive copying.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 11,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "045_managing-ai-workers_governance-and-responsible-use_when-a-human-must-sign.txt",
      "bloom_level": "Apply",
      "concept": "Defined Human Gates, Accountability Sign-Offs & Deadline Safeguards",
      "question": "A workflow policy states broadly, \"A human will review high-impact finance deliverables,\" before issuing external vendor dispute positions and auditor liability schedules. Facing a tight quarter-end deadline, the controller asks a clerk to trust automated column totals and sign off quickly without opening source ledgers. Why does this violate signature governance?",
      "options": {
        "A": "Informal spot-checks replace written gates whenever quarter-end deadlines create urgent financial reporting pressure",
        "B": "Workers hold delegated signing authority once numerical reconciliation formulas pass automated spreadsheet verification",
        "C": "Defined gates list broad department names rather than specifying risks checked before external release",
        "D": "Defined gates name who, what risk, and when, and accountable signatures require source review"
      },
      "correct": "D",
      "explanation": "Option D succeeds because \"a human will review it\" is a vague wish rather than a control—a defined gate specifies WHO signs, WHAT specific risk they inspect, and WHEN prior to irreversible release; external dispute statements and auditor schedules mandate personal signature backed by source access, sufficient time, a specific risk check, and rejection authority (never bypassed for a deadline).",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.4 What does a real check name? & Which outputs must a person sign?",
        "source_file": "045_managing-ai-workers_governance-and-responsible-use_when-a-human-must-sign.txt",
        "core_concept": "Replace vague intentions with defined gates (who, what risk, when), and back personal signatures on external/audit outputs with source verification—never skipped for deadlines."
      },
      "why_incorrect": {
        "A": "Violates the explicit rule that deadline pressure justifies skipping source verification.",
        "B": "Falsely transfers human legal/audit accountability to automated calculations.",
        "C": "Rejects specific risk targeting in favor of vague department-level ownership."
      },
      "full_justification": "Option D is correct (A: 14w | B: 13w | C: 14w | D: 14w) because valid gates name a specific reviewer, risk, and pre-release timing, and signatures require source checks rather than deadline shortcuts. Options A, B, and C waive review under pressure or shift accountability.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 12,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "045_managing-ai-workers_governance-and-responsible-use_when-a-human-must-sign.txt",
      "bloom_level": "Evaluate",
      "concept": "Release Integrity: Accountable Signer Controls vs. Live Working Document Links",
      "question": "To govern external financial schedules, an office manager keeps the worker's email-send tool set to \"Needs approval\"—clicking Approve herself inside her chat session—and attaches a live share link pointing to the working cloud spreadsheet so external auditors open the latest tab directly. Which two structural flaws defeat release integrity?",
      "options": {
        "A": "Tool approvals require global admin rights, while live links disable audit spreadsheet formula viewing",
        "B": "Proxy approvals fail signer identity, and live document links permit post-approval silent edits",
        "C": "Baseline workflows permit external link sharing provided managers enable manual tool prompts locally",
        "D": "Recipient-level tool rules let chat approvals block auditors automatically while permitting routine vendor replies"
      },
      "correct": "B",
      "explanation": "Option B succeeds because tool approval in someone else's session is not the accountable signer's signature (plus vendor send-tool toggles block or allow per tool rather than per recipient), and sending a link to a live working doc exposes subsequent connector edits—so baseline designs disable sending so the signer sends a fixed PDF or read-only snapshot.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.4 Release only what was approved",
        "source_file": "045_managing-ai-workers_governance-and-responsible-use_when-a-human-must-sign.txt",
        "core_concept": "Ensure the accountable signer personally releases the output (not a proxy's session prompt) as a fixed, non-editable copy rather than a live document link."
      },
      "why_incorrect": {
        "A": "Misidentifies tool permission mechanics and formula visibility as the core governance defect.",
        "C": "Approves live working-doc link sharing inside baseline workflows where post-approval drift occurs.",
        "D": "Incorrectly assumes vendor send-tool toggles filter permissions granularly by recipient."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 14w | D: 14w) because a proxy's session click lacks signer accountability and live document links allow unapproved edits after review. Options A, C, and D misstate tool toggles or permit live links.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 13,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "045_managing-ai-workers_governance-and-responsible-use_when-a-human-must-sign.txt",
      "bloom_level": "Analyze",
      "concept": "Controlling Audience Expansion Through Folders, Connectors & Share Expirations",
      "question": "Without sending an email, an analyst saves a redacted duplicate-vendor sheet through her workspace connector into a department close folder accessible to five colleagues, then changes link sharing to \"anyone with the link\" so her supervisor can view it on mobile. Why did restricted findings leak, and how should sharing be corrected?",
      "options": {
        "A": "Files inherit folder permissions and connector ownership, requiring scoped folders plus time-bound named shares",
        "B": "Connector outputs take the supervisor's restricted folder permissions automatically unless manually forwarded externally",
        "C": "Removing colleagues permanently from the shared close folder fixes exposure without relocating the file",
        "D": "Un-sent files remain strictly inside chat logs rather than expanding audience via folder inheritance"
      },
      "correct": "A",
      "explanation": "Option A succeeds because an output spreads whenever more people can open it—connector writes inherit the connector owner's identity and the destination folder's broader/future access list, while \"anyone with the link\" allows unlogged forwarding; fix it by classifying the output tier, defining named viewers plus a share expiration upfront, moving the file (rather than breaking colleagues' close access), and verifying old links fail.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.4 Who can open the result",
        "source_file": "045_managing-ai-workers_governance-and-responsible-use_when-a-human-must-sign.txt",
        "core_concept": "Files inherit destination folder access and connector identity; classify outputs, set named audiences with end dates, and move restricted files rather than disrupting team folders."
      },
      "why_incorrect": {
        "B": "Falsely claims connector writes inherit a non-connected supervisor's tighter access.",
        "C": "Disrupts teammates who legitimately need the close folder instead of relocating the sensitive file.",
        "D": "Ignores folder-level exposure when nothing was emailed."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 14w | D: 14w) because destination folders and open links expand access without sending, requiring upfront named audiences, scoped storage, and verified revocation. Options B, C, and D disrupt colleagues or misread permission inheritance.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 14,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "046_managing-ai-workers_governance-and-responsible-use_organizational-policy.txt",
      "bloom_level": "Apply",
      "concept": "First-Hour Incident Response & Near-Miss Reporting Without Blame",
      "question": "Discovering she accidentally pasted sensitive contractor tax numbers into a personal AI thread with training enabled, an office manager considers deleting the thread quietly. Separately, a clerk decides against logging a procedural bank-change email slip because another callback control caught it before money moved. Which first-hour actions and reporting rules apply?",
      "options": {
        "A": "Delete the personal thread immediately to purge vendor copies, and skip harmless near-miss paperwork",
        "B": "Wait until root cause is proven before alerting owners, and log strictly finalized monetary losses",
        "C": "Halt spread, record facts, report both incidents promptly, and let incident owners manage deletion",
        "D": "Rephrase the prompt in chat to scrub history, and issue formal warnings for near misses"
      },
      "correct": "C",
      "explanation": "Option C succeeds because deleting a personal chat can destroy audit context without erasing vendor training copies—the first hour requires stopping spread, documenting exact facts (what data, route, account, time), reporting promptly to the incident owner without guessing/defending, and following the owner's deletion/notification decisions; near misses must also be reported blame-free because they expose weak spots at zero cost.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.5 The first hour & Near misses",
        "source_file": "046_managing-ai-workers_governance-and-responsible-use_organizational-policy.txt",
        "core_concept": "In the first hour, stop spread, log facts, report quickly without deleting evidence, follow incident-owner decisions, and report near misses without blame."
      },
      "why_incorrect": {
        "A": "Destroys incident records without guaranteeing personal-plan deletion and wastes free warnings from near misses.",
        "B": "Delays time-sensitive reporting and ignores zero-loss near misses.",
        "D": "Relies on chat prompts for cleanup and punishes near-miss reporters (discouraging future reports)."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 14w | D: 14w) because rapid fact preservation, owner-led deletion decisions, and blame-free near-miss reporting contain exposure early. Options A, B, and D erase evidence, delay escalation, or silence future reports.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 15,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "046_managing-ai-workers_governance-and-responsible-use_organizational-policy.txt",
      "bloom_level": "Analyze",
      "concept": "Diagnosing Policy Gaps, Training Gaps & Diligence Lapses (Plus Shadow AI Causes)",
      "question": "An internal audit uncovers three compliance events: (1) staff used shadow AI personal accounts when the company lacked written rules and its approved portal lagged severely; (2) a new associate broke an approved rule she had not been shown; and (3) a trained clerk skipped a phone callback while rushing, after finding an outdated supplier number on file. How should these be diagnosed and fixed?",
      "options": {
        "A": "Treat every breach as a personal diligence lapse requiring mandatory reminder emails across departments",
        "B": "Classify case 1 as a training gap and disable workspace portals during peak audit quarters",
        "C": "Blame shadow AI exclusively on clerk laziness while skipping repairs to outdated vendor phone files",
        "D": "Fix policy/portal friction for case 1, train case 2, and gate case 3 plus data"
      },
      "correct": "D",
      "explanation": "Option D succeeds because compliance diagnostics match fixes to root causes: case 1 combines a missing policy and high workspace friction causing shadow AI (policy gap -> write policy + make the approved route fast/easy); case 2 is a training gap (teach with worked examples + recheck); case 3 pairs a diligence lapse with broken master data (enforce an unavoidable gate + logged sign-off AND fix the stale vendor phone number).",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.5 The policy & Policy gap, training gap or Diligence lapse?",
        "source_file": "046_managing-ai-workers_governance-and-responsible-use_organizational-policy.txt",
        "core_concept": "Separate policy gaps (missing rules or unusable approved routes driving shadow AI), training gaps (unfamiliar staff), and diligence lapses (skipped known rules + underlying record errors)."
      },
      "why_incorrect": {
        "A": "Relies on generic reminder emails instead of fixing unusable tools, onboarding gaps, and missing gates.",
        "B": "Misdiagnoses a missing-policy/friction issue as training and worsens shadow AI by removing approved tools.",
        "C": "Ignores the structural workspace lag and stale vendor records behind the lapses."
      },
      "full_justification": "Option D is correct (A: 13w | B: 14w | C: 14w | D: 15w) because each gap gets its matching fix: fix policy/portal friction, coach unfamiliar staff, and add hard gates alongside phone-record repairs. Options A, B, and C rely on reminders or ignore root friction.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 16,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "046_managing-ai-workers_governance-and-responsible-use_organizational-policy.txt",
      "bloom_level": "Apply",
      "concept": "Governance Record Triggers & Quarterly Process Audits",
      "question": "Six months after documenting a workflow's one-page Governance Record, the operations team upgrades to a newer foundation model and expands output distribution to external logistics partners, leaving an unresolved compliance question unanswered for now. To run the quarterly governance audit cleanly afterward, what updates and sampling method should the team apply?",
      "options": {
        "A": "Estimate the unresolved field provisionally, skip re-checking on model changes, and ask staff for exemplary chats",
        "B": "Leave unknown fields marked open, trigger Governance Record re-checks, and sample actual uncurated process usage",
        "C": "Keep the initial record untouched across audience growth, and audit top managers rather than workflow steps",
        "D": "Wait twelve months before re-checking model swaps, and grade staff individually using self-selected clean runs"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Governance Records require marking unknown fields explicitly open rather than guessing, re-checking whenever the model, features/connectors, data/audience, policy/vendor terms, or business consequence change, and auditing a small sample of actual uncurated usage every three months—auditing the process rather than the person so staff do not cherry-pick cleanest runs.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.5 The Governance Record",
        "source_file": "046_managing-ai-workers_governance-and-responsible-use_organizational-policy.txt",
        "core_concept": "Mark unknowns open (never guess), re-check Governance Records on model/audience/feature/policy shifts, and run quarterly uncurated process audits."
      },
      "why_incorrect": {
        "A": "Guesses missing answers, misses model-change re-checks, and encourages cherry-picked audit samples.",
        "C": "Skips audience-expansion re-checks and audits people rather than real process habits.",
        "D": "Delays required change reviews and biases samples by auditing people via self-selected clean outputs."
      },
      "full_justification": "Option B is correct (A: 15w | B: 15w | C: 15w | D: 15w) because unknowns remain marked open, model and audience shifts trigger re-checks, and quarterly audits examine uncurated process samples. Options A, C, and D guess fields or invite cherry-picking.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 17,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "047_managing-ai-workers_governance-and-responsible-use_both-ai-vendors.txt",
      "bloom_level": "Analyze",
      "concept": "Cross-Vendor Governance Differences: Domains, Log Retention & Policy Visibility",
      "question": "Rolling out AI governance across vendor Enterprise tiers, an admin assumes: (1) verifying the corporate email domain closes prior personal workspaces identically across vendors, (2) compliance logs remain stored indefinitely everywhere, and (3) organization instructions educate staff visually while policy pop-ups enforce rules inside the model. Which platform realities overturn those assumptions?",
      "options": {
        "A": "Domain verification deletes external Gmail accounts, compliance logs last indefinitely, and pop-ups train models",
        "B": "Both vendors hide logs on Enterprise plans while blocking personal email logins globally after domain checks",
        "C": "Vendor domain migration and log windows differ (180 vs 30 days), and notices reach different audiences",
        "D": "Personal workspaces lock automatically on both vendors, while organization instructions display as 30-day staff banners"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Claude Enterprise lets Owners migrate domain accounts whereas ChatGPT domain verification leaves pre-existing personal workspaces intact (and neither controls non-corporate personal email accounts); Claude Enterprise exports 180 days of logs while ChatGPT Enterprise keeps compliance logs 30 days (requiring scheduled downloads); and Claude organization instructions reach the model unseen by staff while ChatGPT's 30-day pop-up reaches staff rather than constraining the worker.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.6 What changes a step",
        "source_file": "047_managing-ai-workers_governance-and-responsible-use_both-ai-vendors.txt",
        "core_concept": "Know vendor differences: domain migration vs. intact personal workspaces, 180-day vs. 30-day audit log windows, and unseen org instructions vs. staff pop-up reminders."
      },
      "why_incorrect": {
        "A": "Misstates vendor reach over external personal emails, log windows, and pop-up behavior.",
        "B": "Inverts Enterprise audit log availability and overstates corporate domain control over personal emails.",
        "D": "Attributes ChatGPT 30-day staff banners to Claude instructions and claims uniform auto-locking."
      },
      "full_justification": "Option C is correct (A: 14w | B: 15w | C: 15w | D: 15w) because vendors differ in domain workspace migration, audit-log retention (180 vs. 30 days), and whether policy settings reach models or humans. Options A, B, and D erase vendor distinctions.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 18,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "047_managing-ai-workers_governance-and-responsible-use_both-ai-vendors.txt",
      "bloom_level": "Evaluate",
      "concept": "Approval Mode Enforcement, Role-Based Testing & External Residency Limits",
      "question": "An Enterprise workspace Owner configures connector write tools as \"Needs approval,\" switches conversations into Auto approval mode to reduce interruptions, validates blocked tools exclusively from her Owner login, and enables regional data residency expecting third-party connected apps to store forwarded records under identical regional contracts. Which security gaps remain?",
      "options": {
        "A": "Auto mode bypasses manual sign-offs, Owner tests miss member limits, and residency skips external apps",
        "B": "Manual mode disables connectors completely, member roles inherit Owner overrides, and residency governs third-party apps",
        "C": "Needs-approval tools force manual clicks regardless of Auto mode, while Owner accounts face stricter caps",
        "D": "Third-party connectors obey workspace regional contracts automatically, and Auto mode logs formal executive signatures"
      },
      "correct": "A",
      "explanation": "Option A succeeds because in Auto mode an automated check can execute \"Needs approval\" tools without asking you (requiring Manual mode when human sign-off is mandatory), Owner accounts may bypass stricter custom-role blocks applied to regular members (so test with a member account), and workspace data-residency settings do not govern downstream connected apps handling forwarded data under their own terms.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "10.6 Connector approval modes, Check it worked & Product reference",
        "source_file": "047_managing-ai-workers_governance-and-responsible-use_both-ai-vendors.txt",
        "core_concept": "Keep human-signed tool chats on Manual (not Auto), test blocked tools from member roles, and remember residency settings exclude external connected apps."
      },
      "why_incorrect": {
        "B": "Misdescribes Manual mode, role inheritance, and third-party residency boundaries.",
        "C": "Assumes Auto mode still pauses for humans and reverses Owner vs. member restrictions.",
        "D": "Overclaims external app compliance with workspace residency and treats Auto mode as human signature."
      },
      "full_justification": "Option A is correct (A: 15w | B: 14w | C: 15w | D: 15w) because Auto mode can run Needs-approval tools unprompted, Owner verification hides member limits, and regional storage stops at connected third-party apps. Options B, C, and D reverse those boundaries.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 19,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "048_managing-ai-workers_governance-and-responsible-use_lab.txt",
      "bloom_level": "Evaluate",
      "concept": "Certification Privacy Controls: Pre-Upload De-Identification vs. Incognito Chats",
      "question": "Evaluating privacy requirements for two scenarios on a vendor associate exam: (1) an analyst needs trend analysis on customer tickets containing full names and account numbers where company policy mandates de-identified records, and (2) an analyst must discuss sensitive yet permitted internal notes without leaving anything in chat history or saved memory. Which controls match each scenario?",
      "options": {
        "A": "Run scenario 1 inside a private Project, and run scenario 2 via local open-source tools",
        "B": "Use incognito chat for scenario 1, and ask the assistant to forget names in scenario 2",
        "C": "Upload scenario 1 intact with post-upload redaction prompts, and enable team memory for scenario 2",
        "D": "De-identify names, numbers, and free text before scenario 1, and use incognito chat for scenario 2"
      },
      "correct": "D",
      "explanation": "Option D succeeds because under certification rules, when policy mandates de-identified data you must strip or anonymize personal details (including screening free-text fields) BEFORE uploading—incognito chats, private projects, post-upload prompts, or open-source local runners never satisfy a de-identification policy; conversely, when permitted data simply must leave zero history or memory trace, an incognito chat is the right control.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "Lab 10 Exam notes (D-072 & D-080)",
        "source_file": "048_managing-ai-workers_governance-and-responsible-use_lab.txt",
        "core_concept": "De-identify identifiers and free text before upload for de-identification policies; reserve incognito chats for permitted data requiring zero history/memory."
      },
      "why_incorrect": {
        "A": "Fails de-identification in scenario 1 and selects open-source tooling outside vendor exam expectations.",
        "B": "Swaps privacy controls—incognito fails pre-upload de-identification, and forget-prompts fail zero-history guarantees.",
        "C": "Transmits identifiable records prior to scrubbing and enables memory where zero persistence is required."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 15w) because policy-mandated de-identification requires stripping identifiers pre-upload while incognito chats prevent history/memory persistence for permitted topics. Options A, B, and C misuse incognito, open-source tools, or post-upload prompts.",
      "category": "Governance and Responsible Use"
    },
    {
      "id": 20,
      "chapter": "Managing AI Workers",
      "chapterId": 26,
      "section": "Governance and Responsible Use",
      "sourceFile": "046_managing-ai-workers_governance-and-responsible-use_organizational-policy.txt",
      "bloom_level": "Apply",
      "concept": "Drafting an Interim AI Policy & Updating the Role Contract",
      "question": "Discovering the organization lacks a formal written AI policy while workflows are already running, a manager avoids declaring an unofficial rule on her own. Instead, she drafts a one-page interim policy proposal for the risk owner to approve and updates the worker's Role Contract accordingly. What belongs in that interim proposal and Role Contract update?",
      "options": {
        "A": "Vendor marketing terms, unconstrained personal workspace permissions, silent error handling, and unreviewed contractor connectors",
        "B": "Approved routes, check-first tiers, review rules, add-on gates, incident contact, plus knowledge owners and signers",
        "C": "Full legal disclaimers, blanket bans on automated runs, unowned draft folders, and shared personal logins",
        "D": "Informal team chat pledges, post-upload privacy prompts, broad drive connectors, and undefined executive sign-off"
      },
      "correct": "B",
      "explanation": "Option B succeeds because an interim one-page policy proposal specifies approved AI products/routes, data tiers needing review, review rules for external/people-affecting outputs, rules for new connectors/skills/approval-skipping toggles, and one named contact for questions and incidents (stored in KSoR once approved), while the Role Contract gains an owner for every knowledge source plus never-automated / human-signed acts.",
      "source_reference": {
        "chapter": "Part II (10): Governance and Responsible Use",
        "sub_section": "Overview & 10.5 The policy",
        "source_file": "046_managing-ai-workers_governance-and-responsible-use_organizational-policy.txt",
        "core_concept": "Draft a one-page interim policy covering routes, check-first data, outbound/add-on rules, and a single contact; assign knowledge owners and human-signed limits in the Role Contract."
      },
      "why_incorrect": {
        "A": "Replaces active controls with unapproved personal routes, silent errors, and unchecked connectors.",
        "C": "Replaces actionable 'yes, on these terms' governance with blanket bans and shared logins.",
        "D": "Substitutes informal wishes and broad unowned permissions for enforceable governance."
      },
      "full_justification": "Option B is correct (A: 14w | B: 15w | C: 14w | D: 14w) because the interim policy defines concrete routes, checks, add-on controls, and incident ownership alongside Role Contract knowledge owners and signers. Options A, C, and D rely on bans, wishes, or unsafe access.",
      "category": "Governance and Responsible Use"
    }
  ]
};
