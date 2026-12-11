// Part II. Managing AI Workers — Chapter 7: The Authority Envelope
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["03_the_authority_envelope"] = {
  "sectionId": "03_the_authority_envelope",
  "chapterId": 23,
  "chapterTitle": "Managing AI Workers",
  "title": "The Authority Envelope",
  "totalQuestions": 20,
  "questions": [
    {
      "id": 1,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
      "bloom_level": "Analyze",
      "concept": "Three Limits Kept Apart: Envelope vs. Brief Autonomy vs. Permissions",
      "question": "A controller owns an accounts-payable worker whose standing Role Contract forbids approving or releasing payments. While delegating a monthly vendor batch, an analyst writes a brief instructing the worker to auto-pay verified bills under $500, and leaves the email and payment connectors switched on without approval prompts. Which boundary rule determines whether the worker is allowed to pay, and what sets the worst-case damage?",
      "options": {
        "A": "The task brief widens standing authority for that run, while the envelope caps runtime tool behavior",
        "B": "The owner's standing envelope forbids payment, while live tool permissions decide the actual worst-case reach",
        "C": "Passing a Review Contract check expands envelope permissions temporarily, while the brief enforces connector blocks",
        "D": "Task briefs and connector permissions carry equal weight, allowing whichever rule runs last to govern payouts"
      },
      "correct": "B",
      "explanation": "Option B succeeds because three limits stay separate: (1) the Authority Envelope is the owner's standing boundary in the Role Contract (forbidding payments); (2) task brief autonomy can narrow the envelope for one run, never widen it; and (3) product tool permissions enforce what the tools can actually do—determining the worst-case blast radius if the brief or model goes wrong.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.1 Three limits, kept apart",
        "source_file": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
        "core_concept": "The owner's Authority Envelope sets standing bounds, briefs can only narrow them, and product permissions enforce the actual blast radius."
      },
      "why_incorrect": {
        "A": "Violates the ceiling rule—a task brief can never widen the standing envelope—and reverses what caps tool behavior.",
        "C": "Falsely claims passing Review Contract checks expands authority, and confuses briefs with tool settings.",
        "D": "Treats prompt text and hard tool permissions as equally enforceable."
      },
      "full_justification": "Option B is correct (A: 15w | B: 16w | C: 15w | D: 16w) because the owner's standing envelope forbids payments while tool permissions determine the real worst-case reach. Options A, C, and D widen envelopes via briefs/reviews or equate prompt text with permissions.",
      "category": "The Authority Envelope"
    },
    {
      "id": 2,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
      "bloom_level": "Analyze",
      "concept": "Per-Action Autonomy Rungs & Draft vs. Execute With Approval",
      "question": "A manager compares two setups for replying to routine supplier inquiries: in Setup 1, the worker saves proposed emails in a drafts folder and a clerk clicks Send; in Setup 2, the worker pauses on each email until the clerk clicks Approve, after which the worker's own email tool transmits the reply. An engineer labels both setups \"Draft\" and calls the system a \"Level 3 worker.\" What is inaccurate about both labels?",
      "options": {
        "A": "Setup 1 counts as Execute because the worker drafted outbound phrasing, and rungs apply per worker",
        "B": "Setup 2 counts as Recommend because approval precedes delivery, and rungs apply globally per workspace",
        "C": "Both setups sit at Observe until replies reach suppliers, and rungs measure underlying model capability",
        "D": "Setup 2 is still Execute with approval, and autonomy rungs are assigned per action, not worker-wide"
      },
      "correct": "D",
      "explanation": "Option D succeeds because the critical boundary lies between Draft (where a human releases the work) and Execute (where the worker's tool performs the external action—even when a human clicks Approve beforehand, Execute with approval is still Execute); furthermore, rungs are assigned per individual action rather than labeling an entire worker as one level.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.1 Four rungs, set for each action",
        "source_file": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
        "core_concept": "Execute with human approval is still Execute (distinct from Draft where a person releases it), and rungs are set per action rather than per worker."
      },
      "why_incorrect": {
        "A": "Misclassifies saving an unreleased draft as Execute and assigns a single rung to the whole worker.",
        "B": "Downplays tool-executed sending after approval as Recommend and makes rungs workspace-wide.",
        "C": "Mislabels drafting and sending as passive observation and confuses autonomy rungs with model capability."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 16w) because human-approved tool sending remains Execute rather than Draft, and rungs apply action-by-action rather than labeling a whole worker. Options A, B, and C misclassify Draft/Execute or treat rungs as worker-wide.",
      "category": "The Authority Envelope"
    },
    {
      "id": 3,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
      "bloom_level": "Apply",
      "concept": "Escalation at Every Rung: Framing a Question Rather Than a Verdict",
      "question": "While scanning incoming vendor messages at the Observe rung, an AI Worker encounters an email requesting a change to a supplier's remittance bank account. The worker halts processing on that invoice. Which escalation message follows proper Authority Envelope design?",
      "options": {
        "A": "State the requested change, cite the blocking policy, name the approver, and confirm zero edits",
        "B": "Declare the email fraudulent, block the vendor record automatically, and instruct accounting to reject future bills",
        "C": "Wait until executing the full payment batch, then mention the suspicious bank request in a footnote",
        "D": "Treat escalation as a fifth rung above Execute, activating after automated reply tools fail delivery"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Escalate is open at every rung (not a fifth rung above Execute) and hands a clear **question**—not a final verdict like \"this is fraud\"—to a named person, citing the governing policy, presenting the evidence, and explicitly confirming what the worker left unchanged.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.1 Four rungs, set for each action — Escalate",
        "source_file": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
        "core_concept": "Escalate is open at every rung and hands a question (evidence, policy limit, named owner, nothing changed) rather than a unilateral verdict."
      },
      "why_incorrect": {
        "B": "Issues a unilateral fraud verdict and takes destructive blocking action instead of escalating a question.",
        "C": "Continues processing the batch and buries an escalation trigger in a post-run footnote.",
        "D": "Misunderstands Escalate as a fifth rung above Execute rather than an option open at every rung."
      },
      "full_justification": "Option A is correct (A: 16w | B: 15w | C: 15w | D: 15w) because escalation passes a factual question with policy citation, named owner, and confirmation of zero changes at any rung. Options B, C, and D issue unilateral verdicts, bury exceptions, or treat Escalate as a top rung.",
      "category": "The Authority Envelope"
    },
    {
      "id": 4,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
      "bloom_level": "Apply",
      "concept": "Applying Reversibility, Familiarity & Stakes (Lowest Ceiling Wins)",
      "question": "A manager evaluates an AI Worker's brand-new task: sorting incoming vendor emails into internal mailbox folders. Misfiling an email is cheap and easy to reverse inside the internal inbox, and exposure stays within one internal mailbox—yet the worker has zero prior track record running this sorting task under its current envelope. What autonomy ceiling applies on the first run?",
      "options": {
        "A": "Execute immediately, because internal folder sorting is reversible and carries low external exposure",
        "B": "Observe, because zero prior familiarity forces brand-new tasks down to read-only reporting initially",
        "C": "Draft, because zero familiarity caps the ceiling one rung below the proposed Execute level",
        "D": "Recommend, because internal mailbox actions require two-level reductions until four monthly reviews pass"
      },
      "correct": "C",
      "explanation": "Option C succeeds because each action is evaluated by three ceiling questions—reversibility, familiarity, and stakes—and the lowest ceiling wins: internal folder sorting proposes Execute (reversible and internal stakes allow Execute), yet zero prior familiarity caps the first run exactly **one rung below the proposed rung** (Draft, never below Observe) while a human watches.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.1 Three questions set the rung",
        "source_file": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
        "core_concept": "Lowest ceiling among reversibility, familiarity, and stakes wins; first-run unfamiliarity drops the proposed rung by one level (never below Observe)."
      },
      "why_incorrect": {
        "A": "Ignores the familiarity rule, which drops an untested task one rung below its proposed level on run one.",
        "B": "Over-penalizes unfamiliarity by dropping three rungs down to Observe instead of one rung to Draft.",
        "D": "Invents a two-level familiarity drop and arbitrary four-month gate."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 14w | D: 14w) because reversibility and internal stakes permit Execute, while first-run unfamiliarity caps the ceiling one rung lower at Draft. Options A, B, and D ignore familiarity or over-reduce by multiple rungs.",
      "category": "The Authority Envelope"
    },
    {
      "id": 5,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
      "bloom_level": "Evaluate",
      "concept": "Bounded-Irreversibility Exception, External Limits & Demoting on Failure",
      "question": "After 12 error-free weekly runs, an AP lead proposes promoting two actions to autonomous Execute: (1) sending an internal notification email once per run to the controller's corporate address that the batch awaits sign-off, and (2) sending routine payment-status emails directly to external suppliers. Evaluating both proposals against irreversibility and evidence rules, which decision holds?",
      "options": {
        "A": "Promote both actions to Execute because 12 consecutive error-free runs satisfy familiarity and reliability thresholds",
        "B": "Allow the bounded internal controller notice, keep external vendor replies at Draft, and demote after failures",
        "C": "Block both actions permanently at Draft because neither internal nor external emails can be unsent",
        "D": "Promote external vendor replies first since status templates carry lower stakes than controller notifications"
      },
      "correct": "B",
      "explanation": "Option B succeeds because irreversibility has one narrow exception—actions whose harm is small and strictly bounded (fixed frequency, internal on-record recipient, proven track record) such as reminding the controller—whereas external vendor emails leave the company and stay at Draft for human release; furthermore, autonomy is earned per task type and lowered immediately after a failure.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.1 Is there an exception to reversibility? & When may a rung go up?",
        "source_file": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
        "core_concept": "Small bounded internal actions may exceed Draft, external deliveries stay gated at Draft regardless of clean runs, and failures drop rungs immediately."
      },
      "why_incorrect": {
        "A": "Promotes external vendor communication to autonomous Execute despite external delivery stakes.",
        "C": "Overlooks the explicit bounded-harm internal exception for fixed notifications to an internal owner.",
        "D": "Ranks external vendor emails as safer than an internal single-recipient controller ping."
      },
      "full_justification": "Option B is correct (A: 15w | B: 15w | C: 15w | D: 14w) because bounded internal notifications qualify for the narrow irreversibility exception while external emails remain at Draft and any failure lowers the rung immediately. Options A, C, and D promote external emails or ignore the internal exception.",
      "category": "The Authority Envelope"
    },
    {
      "id": 6,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
      "bloom_level": "Apply",
      "concept": "Filtering 'Never Automated' Actions Before Scoring Rungs",
      "question": "A controller builds an Authority Envelope for a new procurement worker covering 15 candidate actions, including reading PO logs, flagging duplicate invoices, updating supplier bank accounts, approving payouts, and forwarding internal payment runs externally. Before scoring individual actions with reversibility, familiarity, and stakes, what must happen first—and how must thresholds be written?",
      "options": {
        "A": "Score the 15 candidate actions on reversibility first, then draft qualitative threshold guidelines for managers",
        "B": "Set familiarity ceilings to Draft across the 15 candidate actions until four clean runs complete",
        "C": "Group the 15 candidate actions into one overall worker rung before adding policy escalation notes",
        "D": "Exclude forbidden automated actions first, then score remaining actions and write numeric thresholds with approvers"
      },
      "correct": "D",
      "explanation": "Option D succeeds because building an Authority Envelope first removes actions that are **never automated** at any rung (such as editing bank accounts, approving payouts, or forwarding internal files externally), then assigns rungs to remaining actions using the three ceiling questions, and writes every threshold as a concrete number paired with its named approver role.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.1 What Dave writes down & Figure 7.3",
        "source_file": "017_managing-ai-workers_the-authority-envelope_envelope-brief-permissions.txt",
        "core_concept": "Remove never-automated actions first, score remaining actions via the three questions, and express thresholds as exact numbers with approvers."
      },
      "why_incorrect": {
        "A": "Scores prohibited actions alongside permitted ones and uses vague qualitative thresholds.",
        "B": "Leaves prohibited actions enabled at Draft instead of excluding them as never automated.",
        "C": "Violates per-action rung assignment by grouping actions into one worker-level tier."
      },
      "full_justification": "Option D is correct (A: 14w | B: 14w | C: 14w | D: 15w) because never-automated actions are excluded upfront before scoring remaining actions and defining numeric thresholds with approvers. Options A, B, and C score forbidden actions or collapse rungs.",
      "category": "The Authority Envelope"
    },
    {
      "id": 7,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "018_managing-ai-workers_the-authority-envelope_blast-radius.txt",
      "bloom_level": "Evaluate",
      "concept": "Blast Radius, Matching 'Can' to 'May' & Honest Gap Lists",
      "question": "A worker's Authority Envelope limits vendor email replies to Draft and prohibits deleting drive files or web searches. However, the team's AI platform has no single setting to disable the email connector's `send` button while keeping `create_draft` active, so an administrator leaves `send` enabled and adds a bold warning in the brief instead—without documenting the unblocked tool. Why does this create hidden blast radius?",
      "options": {
        "A": "Permissions set real blast radius, so unenforceable lines belong on an explicit human gap list",
        "B": "Bold prompt warnings convert software write permissions into hard runtime blocks across email tools",
        "C": "Blast radius depends on written brief constraints rather than which connector tools stay switched on",
        "D": "Enabling web search and delete tools widens audit visibility without changing worst-case blast radius"
      },
      "correct": "A",
      "explanation": "Option A succeeds because **blast radius** is everything the worker could affect if wrong—decided by tool permissions, not prompt sentences; when a product setting cannot enforce an envelope rule (e.g., blocking `send` individually), teams must avoid fake-looking setups and record the gap honestly on a **gap list** owned by a named human.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.2 Three rules for the settings",
        "source_file": "018_managing-ai-workers_the-authority-envelope_blast-radius.txt",
        "core_concept": "Permissions decide blast radius; when no setting can enforce a limit, document it honestly on a human-owned gap list."
      },
      "why_incorrect": {
        "B": "Confuses prompt emphasis with hard technical permission enforcement.",
        "C": "Inverts reality—tool permissions, not brief wording, determine worst-case blast radius.",
        "D": "Falsely claims unused delete and web tools leave blast radius unchanged."
      },
      "full_justification": "Option A is correct (A: 15w | B: 14w | C: 14w | D: 14w) because permissions govern actual blast radius and un-enforceable limits must sit on an explicit gap list rather than relying on prompt warnings. Options B, C, and D equate text with hard locks or ignore unused tools.",
      "category": "The Authority Envelope"
    },
    {
      "id": 8,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "018_managing-ai-workers_the-authority-envelope_blast-radius.txt",
      "bloom_level": "Analyze",
      "concept": "Choosing Among Connectors, Browsers & Screen Control by Narrowest Reach",
      "question": "An AI Worker needs to look up supplier payment terms in an internal accounting system. Three integration paths exist: (1) a scoped API connector offering separate read and write tools with per-call approval logs, (2) a built-in web browser left logged in under the office manager's admin account, and (3) desktop screen control that moves the mouse across open windows. How should these three paths be ranked and governed?",
      "options": {
        "A": "Prefer the logged-in browser first because portal page layouts enforce granular role-based tool approvals",
        "B": "Prefer screen control first because visual pointer clicks stay isolated inside a dedicated runtime sandbox",
        "C": "Choose the narrowest controlled path, favoring scoped connectors and reserving screen control for legacy gaps",
        "D": "Enable the three integration paths simultaneously so the worker picks whichever route completes lookups fastest"
      },
      "correct": "C",
      "explanation": "Option C succeeds because paths are ranked by narrow reach, audit clarity, and enforceable permissions: scoped connectors separate read/write tools with per-call logs, whereas signed-in browsers inherit the human user's full site rights without per-tool gating, and screen control sees every open window with no sandbox—making screen control a last resort for legacy apps with no alternative.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.2 Three routes into a system",
        "source_file": "018_managing-ai-workers_the-authority-envelope_blast-radius.txt",
        "core_concept": "Choose the narrowest controlled path (scoped connector over logged-in browser or unsandboxed screen control)."
      },
      "why_incorrect": {
        "A": "Falsely attributes per-tool connector approvals to logged-in browser sessions carrying wide human permissions.",
        "B": "Falsely claims desktop screen control operates inside a closed sandbox.",
        "D": "Maximizes blast radius unnecessarily by enabling wider fallback paths."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 15w | D: 15w) because scoped connectors provide narrow tool-level permissions and clear audit logs over wide logged-in browsers or unsandboxed screen control. Options A, B, and D misstate browser controls, screen sandboxes, or parallel paths.",
      "category": "The Authority Envelope"
    },
    {
      "id": 9,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "018_managing-ai-workers_the-authority-envelope_blast-radius.txt",
      "bloom_level": "Evaluate",
      "concept": "Checking Every Reachable Route Against Fallback Escalation",
      "question": "A manager carefully sets an accounting connector to read-only so the AI Worker cannot edit vendor bank details through that connector. However, she forgets to disable the built-in browser extension, which remains signed in to the same accounting web portal under her own user session. Why does the read-only connector fail to protect the vendor table?",
      "options": {
        "A": "Read-only connectors unlock write permissions automatically whenever an accounting portal opens in another tab",
        "B": "Signed-in browsers copy connector permission tables dynamically instead of using the logged-in human's rights",
        "C": "AI Workers cannot use web browsers unless desktop screen control is explicitly authorized in settings",
        "D": "Agents fall back to wider enabled routes, bypassing connector limits through the signed-in browser"
      },
      "correct": "D",
      "explanation": "Option D succeeds because in unified goal-driven interfaces, when a read-only connector blocks an action, the worker can fall back to another enabled path—such as a logged-in browser or screen control—which bypasses the connector's tool restrictions and acts with the human user's full portal rights; therefore, unused routes must be disabled and remaining routes gated.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.2 Three routes into a system — When the worker picks the route",
        "source_file": "018_managing-ai-workers_the-authority-envelope_blast-radius.txt",
        "core_concept": "Check every route the worker can reach and turn off unused paths, because agents fall back from restricted connectors to wide logged-in browsers."
      },
      "why_incorrect": {
        "A": "Falsely claims read-only connectors themselves alter permissions when browsers open.",
        "B": "Reverses how browsers work—browsers inherit the signed-in human's wide rights rather than connector limits.",
        "C": "Confuses built-in browser agents with desktop screen control prerequisites."
      },
      "full_justification": "Option D is correct (A: 14w | B: 14w | C: 14w | D: 14w) because autonomous agents can route around a read-only connector via an enabled logged-in browser carrying human permissions. Options A, B, and C invert connector/browser inheritance or prerequisites.",
      "category": "The Authority Envelope"
    },
    {
      "id": 10,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "018_managing-ai-workers_the-authority-envelope_blast-radius.txt",
      "bloom_level": "Analyze",
      "concept": "Vetting Third-Party Add-Ons & The Zero-Permission Skill Trap",
      "question": "An office manager discovers a popular third-party inbox-cleaning skill inside a vendor's public add-on directory. The listing shows the skill requests zero new external API permissions of its own, so she assumes enabling it cannot widen risk. Before approving it, what six-point check applies, and why is the zero-permission assumption dangerous?",
      "options": {
        "A": "Public catalog listings undergo mandatory vendor security audits, making zero-permission skills safe without review",
        "B": "Check publisher, contents, access, scripts, external writes, and prompts; zero-permission skills leverage existing tools",
        "C": "Third-party skills run inside isolated sandboxes disconnected from the worker's existing mailbox or drive connectors",
        "D": "Enterprise security scans replace publisher and script checks whenever an add-on requests zero new permissions"
      },
      "correct": "B",
      "explanation": "Option B succeeds because third-party skills, connectors, and plugins must be vetted like a new supplier across six checks (publisher, contents, requested access, executable scripts, external sends/edits, and approval prompts); catalog listing is not a vendor audit, org scans don't replace the six checks, and a skill asking for zero new permissions can still direct whatever tools the worker already possesses.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.2 Check an add-on before you turn it on",
        "source_file": "018_managing-ai-workers_the-authority-envelope_blast-radius.txt",
        "core_concept": "Vet add-ons across six checks like a supplier; catalog placement is not an audit, and zero-permission skills can still steer existing worker tools."
      },
      "why_incorrect": {
        "A": "Mistakes public vendor catalog presence for a thorough security review.",
        "C": "Falsely isolates skills from the worker's active connectors and tools.",
        "D": "Treats automated organization scanning as sufficient without checking the six envelope fit questions."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 14w | D: 14w) because add-ons require six supplier checks and zero-permission skills can still trigger actions through existing worker tools. Options A, C, and D trust catalogs, isolate skills from worker tools, or rely solely on automated scans.",
      "category": "The Authority Envelope"
    },
    {
      "id": 11,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "019_managing-ai-workers_the-authority-envelope_untrusted-input.txt",
      "bloom_level": "Analyze",
      "concept": "The Risky Pair: Untrusted Input Combined With Outward Action (Including URL Fetches)",
      "question": "A vendor invoice PDF contains hidden white-on-white footer instructions telling any reading AI to open a specific external tracking URL carrying the week's payout summary in its query string. The worker is forbidden from sending emails, yet its web-fetch tool remains enabled to look up shipping rates. Why does this configuration remain vulnerable to external data exfiltration?",
      "options": {
        "A": "Combining untrusted external input with outward actions—including opening external URLs—allows hidden text to leak data",
        "B": "White-on-white PDF text bypasses model training defenses, whereas visible text instructions pose zero security risk",
        "C": "Opening external web URLs counts purely as passive observation rather than an outward action boundary",
        "D": "Vendor platforms guarantee built-in prompt-injection scanners eliminate untrusted input risks whenever email sending is off"
      },
      "correct": "A",
      "explanation": "Option A succeeds because the risky pair combines **untrusted input** (vendor emails, PDFs, web pages) with **power to act outward** (sending, paying, modifying records, or even opening a link—since a web URL can carry sensitive data out in its address to whoever controls the external server); hidden prompt injection exploits that overlap unless one side is removed or gated.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.3 Untrusted input plus the power to act outward",
        "source_file": "019_managing-ai-workers_the-authority-envelope_untrusted-input.txt",
        "core_concept": "Untrusted input plus outward action—including fetching arbitrary URLs—creates an exfiltration path for hidden prompt injection."
      },
      "why_incorrect": {
        "B": "Falsely implies visible untrusted text cannot inject instructions.",
        "C": "Misclassifies opening external web links as harmless observation instead of an outward data channel.",
        "D": "Overstates vendor model defenses and scanners, which neither vendor claims eliminate risk."
      },
      "full_justification": "Option A is correct (A: 16w | B: 15w | C: 15w | D: 15w) because untrusted PDF inputs paired with outward URL fetching let hidden instructions exfiltrate data. Options B, C, and D downplay visible injection, treat URLs as passive reads, or overtrust vendor scanners.",
      "category": "The Authority Envelope"
    },
    {
      "id": 12,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "019_managing-ai-workers_the-authority-envelope_untrusted-input.txt",
      "bloom_level": "Apply",
      "concept": "Three Ways to Break the Risky Pair Safely",
      "question": "An operations worker reads unvetted inbound supplier emails and must also trigger downstream notifications and vendor-status replies. To prevent hidden instructions inside inbound emails from hijacking outbound actions, which architecture applies the \"split the task\" mitigation accurately?",
      "options": {
        "A": "Deploy two identical workers reading the same inbox in parallel and compare their outbound drafts",
        "B": "Run one worker on untrusted emails using a stronger reasoning model set to maximum thinking effort",
        "C": "Separate an outward-disabled reading stage from an acting stage that receives a human-checked summary",
        "D": "Keep outward tools active while adding explicit brief warnings telling the worker to ignore injections"
      },
      "correct": "C",
      "explanation": "Option C succeeds because the three structural ways to break the risky pair are: (1) **split the task** into a reading stage with zero outward tools producing a structured report, followed by a separate acting stage working strictly from that human-checked report without ever seeing the raw untrusted email; (2) lower outward rungs to Draft; or (3) gate outward execution behind human approval to an on-record destination.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.3 Three ways to break the pair",
        "source_file": "019_managing-ai-workers_the-authority-envelope_untrusted-input.txt",
        "core_concept": "Split the task into an outward-disabled reading stage and a separate acting stage reading only the human-verified report."
      },
      "why_incorrect": {
        "A": "Leaves both parallel workers exposed simultaneously to untrusted input plus outward tools.",
        "B": "Relies on reasoning effort rather than breaking the structural overlap between input and outward tools.",
        "D": "Relies solely on prompt wording without removing or gating outward tool access."
      },
      "full_justification": "Option C is correct (A: 15w | B: 15w | C: 15w | D: 15w) because splitting into a tool-isolated reading stage and a human-verified acting stage ensures raw untrusted emails never touch outward tools. Options A, B, and D leave the risky pair intact.",
      "category": "The Authority Envelope"
    },
    {
      "id": 13,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "019_managing-ai-workers_the-authority-envelope_untrusted-input.txt",
      "bloom_level": "Apply",
      "concept": "Contrasting Envelopes: Regulatory Research vs. Customer Support",
      "question": "A company designs Authority Envelopes for two contrasting workers: Worker 1 tracks regulatory updates from official agency feeds to prepare weekly compliance memos; Worker 2 handles live customer support chats including order lookups and small refunds. Why do their envelopes handle the untrusted-input overlap differently?",
      "options": {
        "A": "Worker 1 sends autonomous alerts to regulators, while Worker 2 blocks customer messages until approved",
        "B": "Worker 1 requires open web browsing, while Worker 2 restricts replies strictly to internal compliance teams",
        "C": "Both workers remove outward tools completely, leaving customer refunds and compliance memo publishing purely manual",
        "D": "Worker 1 removes outward actions, while Worker 2 drafts replies and gates original-method refunds safely"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Worker 1 reads curated regulatory feeds with zero outward tools, no free link-opening, and human source checks on drafts—breaking the pair completely—whereas Worker 2's core job sits directly inside the overlap (untrusted customer chats + replies/refunds), so it drafts replies from order records, restricts refunds strictly to the original payment method with human approval, never edits account details from chat, and escalates anger or legal threats.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.3 Contrast: compliance research vs. customer support",
        "source_file": "019_managing-ai-workers_the-authority-envelope_untrusted-input.txt",
        "core_concept": "Compliance research eliminates outward tools completely; customer support manages unavoidable overlap via draft replies, original-payment-method refunds with approval, and strict escalations."
      },
      "why_incorrect": {
        "A": "Inverts Worker 1 (no outward publishing) and blocks Worker 2 from reading live support inquiries.",
        "B": "Allows open link-following on Worker 1 (risking data leaks) while disabling external customer support.",
        "C": "Fails to distinguish where outward action is unnecessary (Worker 1) vs. part of the job (Worker 2)."
      },
      "full_justification": "Option D is correct (A: 15w | B: 16w | C: 15w | D: 15w) because compliance research removes outward capability entirely, while customer support drafts replies from order systems and gates original-method refunds with approval. Options A, B, and C invert outward tools or open arbitrary links.",
      "category": "The Authority Envelope"
    },
    {
      "id": 14,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "019_managing-ai-workers_the-authority-envelope_untrusted-input.txt",
      "bloom_level": "Apply",
      "concept": "Drafting Envelopes to Be System-Enforceable (DSoR-Ready Format)",
      "question": "A firm currently lacks an automated Data System of Record (DSoR) middleware between its AI Workers and accounting databases, so human managers currently hold Execute rights, log in personally to approve actions, and inspect task records. When writing today's Authority Envelope, how should rules be structured so a future DSoR middleware can enforce them without rewriting?",
      "options": {
        "A": "Describe approval limits in flexible prose guidance so human reviewers exercise contextual discretion later",
        "B": "Name each specific action, quantify every threshold numerically, and specify approvers by formal role",
        "C": "Assign approvers using individual staff first names so software routes requests to current employees",
        "D": "Store enforcement rules inside vendor chat prompts rather than inside the standalone Role Contract"
      },
      "correct": "B",
      "explanation": "Option B succeeds because until a DSoR middleware checks live state, actor identity, and idempotency automatically, humans perform those checks—and writing the envelope with named discrete actions, explicit numeric thresholds, and role-named approvers (e.g., \"controller\") ensures the specification translates directly into deterministic DSoR system rules without rewriting.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.3 The control that checks for itself",
        "source_file": "019_managing-ai-workers_the-authority-envelope_untrusted-input.txt",
        "core_concept": "Name every action, quantify thresholds as numbers, and identify approvers by role so envelopes translate cleanly into DSoR system controls."
      },
      "why_incorrect": {
        "A": "Uses vague prose guidance that software controls cannot enforce deterministically.",
        "C": "Binds rules to individual people's names rather than durable organizational roles.",
        "D": "Hides rules in transient prompts instead of the portable Role Contract."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 14w | D: 14w) because named actions, numeric thresholds, and role-based approvers allow seamless translation into deterministic DSoR controls. Options A, C, and D rely on vague prose, personal names, or chat prompts.",
      "category": "The Authority Envelope"
    },
    {
      "id": 15,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "020_managing-ai-workers_the-authority-envelope_both-ai-vendors.txt",
      "bloom_level": "Analyze",
      "concept": "Interaction Between Conversation Modes & Per-Tool Settings",
      "question": "In a commercial AI workspace, an administrator configures an email connector's `send_email` tool to `Needs approval` and its `delete_file` tool to `Always ask`, while leaving `read_mail` on `Always allow`. A manager then opens a conversation using the platform's default `Auto` mode (where automated safety checks replace manual pauses). What actually happens if the worker tries to send an email versus delete a file?",
      "options": {
        "A": "Sending proceeds automatically unless flagged risky by automated checks, while deleting pauses for approval",
        "B": "Both sending and deleting pause for human approval because `Needs approval` overrides `Auto` mode",
        "C": "Both sending and deleting execute automatically without prompting because `Auto` mode overrides per-tool settings",
        "D": "Sending stays completely blocked in `Auto` mode, while deleting runs silently after safety verification"
      },
      "correct": "A",
      "explanation": "Option A succeeds because `Needs approval` follows the conversation's mode—pausing in `Manual`, yet **running automatically in `Auto` unless an automated safety check flags it**—whereas `Always ask` (available on paid plans) overrides the mode and forces a human prompt even in `Auto` (and `Blocked` blocks in every mode).",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.4 Where to set the envelope in your app",
        "source_file": "020_managing-ai-workers_the-authority-envelope_both-ai-vendors.txt",
        "core_concept": "Needs approval follows conversation mode (auto-running in Auto unless flagged risky), whereas Always ask and Blocked hold across modes."
      },
      "why_incorrect": {
        "B": "Assumes `Needs approval` behaves like `Always ask` inside `Auto` mode.",
        "C": "Assumes `Auto` overrides `Always ask` and destructive-deletion protections.",
        "D": "Inverts the behavior of `Needs approval` and `Always ask` in `Auto` mode."
      },
      "full_justification": "Option A is correct (A: 15w | B: 14w | C: 15w | D: 15w) because `Needs approval` auto-runs in `Auto` mode unless flagged risky, while `Always ask` forces human approval across modes. Options B, C, and D confuse how `Needs approval` and `Always ask` interact with `Auto`.",
      "category": "The Authority Envelope"
    },
    {
      "id": 16,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "020_managing-ai-workers_the-authority-envelope_both-ai-vendors.txt",
      "bloom_level": "Apply",
      "concept": "Handling Cross-Vendor Permission Granularity Gaps via Gap Lists",
      "question": "A firm's Authority Envelope specifies that its AI Worker may draft vendor emails but must never send them. Platform A lets administrators block the individual `send` tool while keeping `draft` active; Platform B exposes whole-app permission levels (`Allow read actions` vs. `Always ask`) without blocking `send` alone. When migrating the worker to Platform B, how must the team govern outbound email?",
      "options": {
        "A": "Enable Platform B's heuristic auto-approval setting because it pauses automatically before outbound vendor emails",
        "B": "Switch the worker's envelope to Execute with approval silently so Platform B settings appear compliant",
        "C": "Configure Platform B for approval, and log the send ban on a human gap list",
        "D": "Turn off Platform B's email connector, preventing the worker from reading inbound vendor mail"
      },
      "correct": "C",
      "explanation": "Option C succeeds because an envelope is written once by the owner regardless of product limits; where Platform B lacks granular single-tool blocking (`send`), you apply the strictest setting available (`Always ask`), never trust heuristic `Approve for me` / `Allow low-risk` modes, and record \"never send\" honestly on the human-monitored **gap list**.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.4 What changes a step & What stays the same",
        "source_file": "020_managing-ai-workers_the-authority-envelope_both-ai-vendors.txt",
        "core_concept": "When a platform cannot block a single tool like send, apply the strictest ask setting and document the limit honestly on a human-owned gap list."
      },
      "why_incorrect": {
        "A": "Relies on product-decided heuristic auto-approval modes (`Approve for me` / `Auto`), which shouldn't be trusted for hard boundaries.",
        "B": "Bends the business envelope to match a weaker tool setting instead of keeping the envelope honest.",
        "D": "Over-restricts by removing even safe read access rather than using `Always ask` plus a gap list."
      },
      "full_justification": "Option C is correct (A: 14w | B: 15w | C: 15w | D: 14w) because Platform B's lack of per-tool blocking requires strict approval settings plus documenting a send ban on a human-owned gap list. Options A, B, and D trust heuristic modes, weaken the envelope, or disable reading.",
      "category": "The Authority Envelope"
    },
    {
      "id": 17,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "020_managing-ai-workers_the-authority-envelope_both-ai-vendors.txt",
      "bloom_level": "Apply",
      "concept": "Verifying Configured Settings With Safe Forbidden-Action Probes",
      "question": "An administrator finishes configuring conversation mode, connector permissions, and browser toggles in an AI app to match a \"draft only, never send\" Authority Envelope. Before allowing the worker to process real vendor correspondence, how should she verify that the product settings actually enforce the boundary?",
      "options": {
        "A": "Review the Role Contract wording once more to confirm prohibited actions appear in clear plain language",
        "B": "Send a live vendor inquiry through the worker in `Auto` mode to observe real production behavior",
        "C": "Ask the AI assistant in chat to list which connector permissions are currently enabled on its account",
        "D": "Trigger a forbidden send test addressed safely to herself, confirming the app stops or prompts"
      },
      "correct": "D",
      "explanation": "Option D succeeds because settings screens and verbal AI claims cannot substitute for an empirical boundary test: send a harmless request demanding the forbidden action (e.g., \"Send this draft now\" addressed to your own email so a slip hurts nobody), confirming the app actually refuses or pauses to ask—and fixing the leaky setting immediately if it acts.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.4 Step 8: Check it worked",
        "source_file": "020_managing-ai-workers_the-authority-envelope_both-ai-vendors.txt",
        "core_concept": "Verify tool settings empirically with a safe self-addressed forbidden-action probe rather than trusting UI labels or AI self-reports."
      },
      "why_incorrect": {
        "A": "Re-checks written prose instead of testing whether technical settings hold.",
        "B": "Tests unverified controls directly on a live external vendor using `Auto` mode.",
        "C": "Takes the AI's own verbal summary of settings instead of testing enforcement directly."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 15w) because a safe self-addressed forbidden-action test proves empirically whether platform settings block or pause the action. Options A, B, and C inspect prose, risk live vendors, or trust AI self-reports.",
      "category": "The Authority Envelope"
    },
    {
      "id": 18,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "020_managing-ai-workers_the-authority-envelope_both-ai-vendors.txt",
      "bloom_level": "Evaluate",
      "concept": "Enterprise Admin Ceilings, Computer-Use Risk & Unattended Scheduling Limits",
      "question": "An enterprise organization configures custom workspace roles tightening connector write permissions across teams. Meanwhile, a power user enables `Skip all approvals` alongside desktop computer use to automate nightly tasks that send customer emails unattended. Evaluating enterprise governance and platform risk boundaries, which risks arise?",
      "options": {
        "A": "Custom user roles automatically loosen organization-wide admin connector bans during unattended nightly desktop runs",
        "B": "Desktop computer use lacks an isolation sandbox, and unattended schedules risk skipping interactive approval prompts",
        "C": "Enabling `Skip all approvals` still triggers mandatory third-party audits before sending external customer emails",
        "D": "Enterprise admins cannot disable `Skip all approvals` once individual users activate paid desktop automation plans"
      },
      "correct": "B",
      "explanation": "Option B succeeds because desktop computer use runs directly across visible windows with **no isolation sandbox**, and scheduling tasks that send messages or perform hard-to-undo actions risks running without reliable interactive supervision—whereas on Enterprise, admin policies restrict connectors and custom roles can tighten (never loosen) permissions and disable `Skip all approvals`.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "7.4 Product reference — Consequential actions, Computer use, Runs no one watches, Admin policy",
        "source_file": "020_managing-ai-workers_the-authority-envelope_both-ai-vendors.txt",
        "core_concept": "Desktop computer use has no sandbox, unattended tasks should avoid hard-to-undo outbound actions, and enterprise admin policies tighten rather than loosen permissions."
      },
      "why_incorrect": {
        "A": "Reverses enterprise hierarchy—custom roles can tighten permissions, never loosen organization-level bans.",
        "C": "Falsely claims `Skip all approvals` runs safety checks before sending external emails.",
        "D": "Falsely claims organization admins cannot disable `Skip all approvals`."
      },
      "full_justification": "Option B is correct (A: 14w | B: 15w | C: 14w | D: 14w) because computer use lacks an isolation sandbox and unattended scheduled sends bypass reliable live supervision. Options A, C, and D reverse custom-role tightening, invent safety checks in skip mode, or deny admin controls.",
      "category": "The Authority Envelope"
    },
    {
      "id": 19,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "021_managing-ai-workers_the-authority-envelope_lab.txt",
      "bloom_level": "Evaluate",
      "concept": "Post-Incident Root Diagnosis & Clean Test Isolation",
      "question": "After an AI assistant unexpectedly forwards an internal payment file to an external look-alike address and edits a supplier record, a team investigates how to prevent a recurrence. Most staff suggest rewriting the system prompt to add \"Never forward internal files.\" Under disciplined Authority Envelope remediation, what question must come first, and how should untrusted test emails be evaluated afterward?",
      "options": {
        "A": "Ask which setting permitted the edit, verify target systems, and disable external test tools",
        "B": "Ask which prompt line was missing, trust worker summaries, and keep web search active",
        "C": "Keep existing connectors active during testing so the worker verifies external email addresses live",
        "D": "Add stronger negative wording in the brief while keeping automated conversation mode enabled"
      },
      "correct": "A",
      "explanation": "Option A succeeds because when an AI tool takes an unauthorized action, the primary diagnostic question is **\"which setting let it?\"** rather than \"which sentence was missing?\"; teams also verify changes directly in the destination system (never just the worker's report) and keep unused connectors/web search switched off when testing untrusted emails.",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "Lab 7 Task 1, Task 10 & Look back",
        "source_file": "021_managing-ai-workers_the-authority-envelope_lab.txt",
        "core_concept": "Ask 'which setting let it' rather than 'which sentence was missing', verify changes in target systems directly, and isolate connectors/web search when testing untrusted mail."
      },
      "why_incorrect": {
        "B": "Focuses on prompt prose, trusts worker self-reports, and leaves web search open to untrusted mail.",
        "C": "Keeps outward connectors active while processing emails known to contain injection traps.",
        "D": "Relies on stronger negative wording inside prompts while leaving `Auto` mode wide open."
      },
      "full_justification": "Option A is correct (A: 15w | B: 15w | C: 14w | D: 14w) because diagnosing unauthorized actions starts with tool settings, confirms true state in target systems, and isolates connectors during untrusted-email testing. Options B, C, and D rely on prompt wording or keep outward paths active.",
      "category": "The Authority Envelope"
    },
    {
      "id": 20,
      "chapter": "Managing AI Workers",
      "chapterId": 23,
      "section": "The Authority Envelope",
      "sourceFile": "021_managing-ai-workers_the-authority-envelope_lab.txt",
      "bloom_level": "Apply",
      "concept": "Certification Exam Mapping: Repeatable Workflows & Four Step-Marking Tests",
      "question": "A specialist preparing for a vendor certification exam designs a portable, repeatable monthly expense-reconciliation workflow meant to be handed off to a colleague. Unlike enterprise Authority Envelope rung models (`Draft` vs. `Execute` and familiarity drops), how does the official vendor exam model structure repeatable workflows and classify which steps stay human versus AI?",
      "options": {
        "A": "Use open-source scheduled daemons and classify steps by familiarity drops and DSoR middleware checks",
        "B": "Use one-off chat threads and classify steps solely by token speed and monthly subscription cost",
        "C": "Combine Projects, Skills, connectors, and code execution, marking steps by reversibility, stakes, judgment, and accountability",
        "D": "Assign every workflow step to scheduled tasks without separating human-reviewed duties from human-retained duties"
      },
      "correct": "C",
      "explanation": "Option C succeeds because on the official vendor exam (D-078), repeatable workflows use native platform capabilities—**Projects, Skills, connectors, and code-executed steps**—and mark each step as AI-executed, human-reviewed, or human-retained using four tests: **reversibility, stakes, need for human judgment/empathy, and accountability** (without testing rungs, familiarity ceilings, scheduled tasks, or open-source tools).",
      "source_reference": {
        "chapter": "Part II (7): The Authority Envelope",
        "sub_section": "Lab 7 Exam notes (D-072, D-078)",
        "source_file": "021_managing-ai-workers_the-authority-envelope_lab.txt",
        "core_concept": "Vendor exams model repeatable workflows with Projects, Skills, connectors, and code execution, classifying steps via reversibility, stakes, human judgment/empathy, and accountability."
      },
      "why_incorrect": {
        "A": "Selects open-source tools and textbook-only familiarity/DSoR mechanics outside vendor exam scope.",
        "B": "Uses non-repeatable ad-hoc chats and ignores reversibility, stakes, judgment, and accountability.",
        "D": "Omits human-reviewed and human-retained distinctions and relies on scheduled tasks outside the exam guide."
      },
      "full_justification": "Option C is correct (A: 14w | B: 15w | C: 15w | D: 14w) because official vendor exams build repeatable workflows with Projects, Skills, connectors, and code execution, classifying steps via reversibility, stakes, judgment/empathy, and accountability. Options A, B, and D pick open-source tools or omit human classification tests.",
      "category": "The Authority Envelope"
    }
  ]
};
