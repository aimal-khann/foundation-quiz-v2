// Part II. Managing AI Workers — Chapter 6: The Review Contract
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["02_the_review_contract"] = {
  "sectionId": "02_the_review_contract",
  "chapterId": 22,
  "chapterTitle": "Managing AI Workers",
  "title": "The Review Contract",
  "totalQuestions": 20,
  "questions": [
    {
      "id": 1,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "010_managing-ai-workers_the-review-contract_agree-the-checks.txt",
      "bloom_level": "Evaluate",
      "concept": "Why Acceptance Criteria Must Be Written Before Viewing Output",
      "question": "A finance lead delegates a complex vendor-reconciliation run and skips drafting acceptance criteria beforehand, intending to build a verification checklist once the AI finishes so the checklist matches the actual output structure. When the memo arrives neatly formatted with policy citations and totals, she quickly inspects what the memo highlights and overlooks three omitted liabilities. What cognitive and workflow flaw did deferring acceptance criteria create?",
      "options": {
        "A": "Reviewing formatted memos before drafting checks disables automated formula auditing across attached spreadsheets",
        "B": "Deferring acceptance criteria forces the worker to invent missing constraints mid-run without logging sources",
        "C": "Viewing confident output first triggers anchoring bias, letting the deliverable dictate the review standard",
        "D": "Acceptance checklists drafted after delivery cannot inspect cited policy versions inside external repositories"
      },
      "correct": "C",
      "explanation": "Option C succeeds because once you read a polished, confident AI output, anchoring bias sets that deliverable as the baseline for your judgment—causing you to verify only what the memo presents rather than what your brief and field standards actually required.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.1 Why write it first?",
        "source_file": "010_managing-ai-workers_the-review-contract_agree-the-checks.txt",
        "core_concept": "Write the Review Contract before inspecting output to prevent anchoring bias and expose unclear briefs early."
      },
      "why_incorrect": {
        "A": "Invents technical spreadsheet auditing restrictions rather than explaining human anchoring bias.",
        "B": "Confuses missing brief constraints (which happen regardless) with why post-hoc checklists fail during review.",
        "D": "Falsely claims post-hoc checklists cannot inspect external policy versions."
      },
      "full_justification": "Option C is correct (A: 13w | B: 14w | C: 14w | D: 13w) because reading confident output first triggers anchoring bias, making the deliverable define its own evaluation standard. Options A, B, and D cite technical auditing blocks or mid-run guessing.",
      "category": "The Review Contract"
    },
    {
      "id": 2,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "010_managing-ai-workers_the-review-contract_agree-the-checks.txt",
      "bloom_level": "Analyze",
      "concept": "Checking Unstated Domain Standards Beyond Source Fidelity",
      "question": "An AI Worker produces a month-end expense summary where every single vendor name, invoice amount, and payment date matches the underlying PDF invoices cleanly. However, an external auditor rejects the report because an October freight delivery paid in November was booked under November expenses, violating accrual-accounting standards (recording costs in the delivery month). Where in the Review Contract was this check missing?",
      "options": {
        "A": "Under what must be checked, because domain accounting standards belong beside source-matching verification criteria",
        "B": "Under what stops the worker, because any invoice paid in a later month requires escalation",
        "C": "Under what evidence comes back, because attaching PDF receipts automatically enforces accrual period rules",
        "D": "Under what counts as success, because matching invoice counts guarantees compliance with accounting standards"
      },
      "correct": "A",
      "explanation": "Option A succeeds because output can match every literal source number and still violate professional domain standards (such as accrual cutoffs or house tax-display conventions); those domain rules must be written explicitly under \"What must be checked?\" before delegation.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.1 What about the standards of your field?",
        "source_file": "010_managing-ai-workers_the-review-contract_agree-the-checks.txt",
        "core_concept": "Outputs can match sources yet break field standards; encode domain accounting or style rules under 'What must be checked?'."
      },
      "why_incorrect": {
        "B": "Treats routine accrual period mapping as an automatic stop/escalation condition.",
        "C": "Mistakes attaching evidence files for specifying the domain accounting standard.",
        "D": "Assumes source-row count matching verifies compliance with accrual accounting rules."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 14w | D: 14w) because field standards like accrual period rules must be specified under 'What must be checked?' rather than relying on literal source matching. Options B, C, and D confuse escalation, attachments, or row counts.",
      "category": "The Review Contract"
    },
    {
      "id": 3,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "010_managing-ai-workers_the-review-contract_agree-the-checks.txt",
      "bloom_level": "Apply",
      "concept": "Calibrating Review Depth to Consequence & Reversibility",
      "question": "A controller reviews three weekly AI deliverables: Deliverable 1 is an internal briefing memo used by an executive to choose quarterly credit limits; Deliverable 2 is an automated vendor remittance email leaving the firm; Deliverable 3 is a routine categorization of office-supply receipts carrying negligible financial risk. When error consequences are uncertain, the deeper tier applies. How should review depth scale across these three deliverables?",
      "options": {
        "A": "Full contract review with human sign-off on each deliverable to maintain uniform compliance across teams",
        "B": "Light edit check for Deliverable 1, standing sample for 2, and full contract for 3",
        "C": "Standing sample for Deliverable 1, light edit check for 2, and full sign-off for 3",
        "D": "Full decision-number check plus sampling for 1, full sign-off for 2, and periodic sampling for 3"
      },
      "correct": "D",
      "explanation": "Option D succeeds because review depth matches consequence: work leaving the company, moving money, or changing records of truth (Deliverable 2) gets a full contract and named human sign-off; work feeding someone else's decision (Deliverable 1) gets full checks on key decision figures/claims plus a sample of the rest; low-risk recurring work (Deliverable 3) uses a standing contract with periodic sampling.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.1 How much review does the work need?",
        "source_file": "010_managing-ai-workers_the-review-contract_agree-the-checks.txt",
        "core_concept": "Scale review depth to consequence: full contract + human sign-off for external/financial/record-of-truth actions, full decision checks + sampling for decision memos, and periodic sampling for low-risk repeats."
      },
      "why_incorrect": {
        "A": "Applies maximum review overhead indiscriminately to low-risk office-supply categorization.",
        "B": "Reverses depth by under-reviewing external vendor emails and over-checking low-risk receipts.",
        "C": "Misassigns full human sign-off to low-risk categorization while lightly checking external emails."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 15w | D: 16w) because external delivery requires full contract sign-off, decision-supporting memos require full checks on decision figures plus sampling, and low-risk repeats use periodic sampling. Options A, B, and C over-check trivial tasks or under-check external delivery.",
      "category": "The Review Contract"
    },
    {
      "id": 4,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
      "bloom_level": "Analyze",
      "concept": "Processing Fluency vs. Verification Against Sources",
      "question": "A manager reviews an AI-generated quarterly vendor audit that features crisp executive headings, confident policy section citations, and clean subtotals. Satisfied by how clear and well-structured the document reads, she prepares to approve it on intuition alone—missing a fabricated vendor verification and an arithmetic discrepancy. What cognitive trap misled her, and what separates plausible output from verified output?",
      "options": {
        "A": "Confirmation bias; verified outputs eliminate structural headings so reviewers inspect raw spreadsheet numbers first",
        "B": "Processing fluency; readable structure creates false confidence, whereas quality requires checking briefs and sources",
        "C": "Automation drift; verified outputs require regenerating the report twice to confirm identical phrasing",
        "D": "Anchoring error; smooth citations indicate the language model omitted intermediate Python code-execution checks"
      },
      "correct": "B",
      "explanation": "Option B succeeds because processing fluency causes readers to mistake smooth, well-structured, confident prose for factual truth; genuine quality depends on checking the deliverable against the brief's outcome and underlying sources rather than trusting how right it feels.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.2 Run the four checks",
        "source_file": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
        "core_concept": "Processing fluency makes plausible AI prose feel trustworthy; verify outputs against the brief and sources rather than relying on readability."
      },
      "why_incorrect": {
        "A": "Confuses processing fluency with confirmation bias and wrongly blames document headings.",
        "C": "Assumes identical re-generation proves factual truth rather than repeating errors consistently.",
        "D": "Conflates anchoring bias with fluent citations and assumes code execution was skipped."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 13w | D: 13w) because processing fluency makes polished prose feel true, whereas actual verification checks the brief outcome and primary sources. Options A, C, and D misidentify the cognitive mechanism or suggest re-generation.",
      "category": "The Review Contract"
    },
    {
      "id": 5,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
      "bloom_level": "Apply",
      "concept": "Recomputing Decision Numbers From Sources & Tie-Out Rules",
      "question": "An accounts-payable package includes a proposal CSV and an executive memo stating \"Ready to approve: $24,607.75 across 8 invoices.\" Before signing, the reviewer opens Excel and runs `=SUM()` on the worker's CSV `amount` column, getting `$24,607.75`. Why does summing the worker's CSV fail to validate the decision number, and what must happen instead?",
      "options": {
        "A": "Summing the output CSV tests arithmetic, whereas recomputation calculates from sources and checks labels",
        "B": "Excel formulas ignore hidden currency formatting, requiring the worker itself to verify subtotals via Python",
        "C": "Decision numbers should be checked last after tracing every narrative sentence and tone guideline",
        "D": "Judgment-based category counts require full arithmetic recomputation rather than matching IDs and tracing samples"
      },
      "correct": "A",
      "explanation": "Option A succeeds because summing the worker's own CSV checks only arithmetic on rows the worker chose—if an unauthorized or unapproved row was wrongly included (or labeled \"Ready to approve\" before approval), the wrong sum still adds up cleanly; reviewers must recompute decision numbers from primary source files, tie totals across artifacts, and check units/labels.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.2 Recompute the number someone acts on",
        "source_file": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
        "core_concept": "Recompute decision numbers from primary sources (never the worker's CSV), tie totals across documents, and verify units and status labels."
      },
      "why_incorrect": {
        "B": "Delegates independent verification back to the same worker and blames Excel formatting.",
        "C": "Inverts review priority—decision numbers must be checked first, not last.",
        "D": "Reverses the rule for judgment-based counts (which use ID matching and sample tracing)."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 14w | D: 14w) because summing the AI's CSV only checks math rather than validating source eligibility, tie-outs, and labels. Options B, C, and D delegate checks back to the worker or invert review ordering.",
      "category": "The Review Contract"
    },
    {
      "id": 6,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
      "bloom_level": "Analyze",
      "concept": "Distinguishing Hallucination, Inconsistency & Bias Tests",
      "question": "During a payment-run review, a manager spots a memo note describing a supplier as \"small, family-run, and unreliable\" solely because two invoices printed outdated payment terms from an old template—a remark absent from every source file. Meanwhile, the memo states an invoice is held while the CSV marks it payable. Which pair of accuracy failures occurred, and how is the supplier remark tested?",
      "options": {
        "A": "Inconsistency and confirmation error; confirm by checking whether other suppliers use similar invoice templates",
        "B": "Hallucination and format drift; confirm by asking the same AI worker to explain its phrasing",
        "C": "Hallucination with bias, plus inconsistency; test by tracing evidence and swapping the supplier attribute",
        "D": "Fabrication and missing context; confirm by removing any qualitative vendor descriptions from executive memos"
      },
      "correct": "C",
      "explanation": "Option C succeeds because inventing \"small, family-run\" with zero source backing is a hallucination feeding an unsupported negative bias (tested by asking what evidence supports the judgment and swapping the attribute to a large vendor to see if the framing flips), while the memo and CSV disagreeing on hold vs. pay is inconsistency (tested by lining up the same fact everywhere it appears).",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.2 Trace every claim to its source & What if a judgment has no evidence?",
        "source_file": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
        "core_concept": "Test hallucination by tracing sources, inconsistency by comparing across appearances, and bias by checking evidence and swapping attributes."
      },
      "why_incorrect": {
        "A": "Misses both the invented attribute (hallucination) and the bias attribute-swap test.",
        "B": "Asks the same AI to verify its own phrasing instead of running independent source/attribute-swap checks.",
        "D": "Fails to diagnose inconsistency between deliverables or apply the attribute-swap test for bias."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 15w | D: 14w) because the unsupported label combines hallucination and bias (tested via source tracing and attribute swapping), while the memo-CSV conflict is inconsistency. Options A, B, and D miss the bias test or ask the same AI to self-verify.",
      "category": "The Review Contract"
    },
    {
      "id": 7,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
      "bloom_level": "Evaluate",
      "concept": "Uncited Claims, Three Citation Checks & Independent Confirmation",
      "question": "In a supplier compliance brief, Statement 1 makes a plausible tax-exemption claim with no citation attached, while Statement 2 cites \"AP Policy Section 3.4\"—a real policy document whose Section 3 ends at 3.3, and whose older retired draft contained a similar rule. How should a reviewer classify Statement 1, and what confirms Statement 2 safely?",
      "options": {
        "A": "Treat Statement 1 as fabricated immediately, and ask the same chat session to verify Section 3.4",
        "B": "Accept Statement 1 if phrasing reads confidently, and check whether Section 3.4 matches older drafts",
        "C": "Treat both statements as harmless draft formatting flaws whenever total invoice figures reconcile cleanly",
        "D": "Mark Statement 1 unsupported until confirmed externally, and verify citation existence, wording, and active version"
      },
      "correct": "D",
      "explanation": "Option D succeeds because an uncited claim is a warning marked **unsupported** (accepting it only upon independent confirmation from an official source—calling it **fabricated** only when evidence proves it cannot be true), and every citation requires three independent checks against a source the worker didn't write: (1) it exists, (2) it actually says what is claimed, and (3) it is the current governed version.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.2 What if a claim cites nothing?",
        "source_file": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
        "core_concept": "Mark uncited claims unsupported until confirmed; test every citation for existence, accurate meaning, and active governed version via independent sources."
      },
      "why_incorrect": {
        "A": "Conflates uncited (unsupported) with proven falsehood (fabricated) and relies on non-independent AI self-confirmation.",
        "B": "Trusts processing fluency for uncited claims and validates against retired policy drafts.",
        "C": "Ignores invented policy citations whenever arithmetic totals balance."
      },
      "full_justification": "Option D is correct (A: 15w | B: 15w | C: 14w | D: 15w) because uncited claims stay unsupported until independently confirmed, and citations must exist, match meaning, and come from the current version. Options A, B, and C ask the same AI to self-verify or accept retired versions.",
      "category": "The Review Contract"
    },
    {
      "id": 8,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
      "bloom_level": "Apply",
      "concept": "Long-Document Quote-First Verification & Avoiding Over-Correction",
      "question": "A sales team asks an AI to build an external competitive brief from two long 80-page market reports. The draft lists three market-share figures and an executive quotation: two shares trace accurately to exact passages in the uploaded reports, one share appears nowhere in the reports, and the quotation links only to an unsourced personal blog. How should the lead verify long-report claims and finalize the brief?",
      "options": {
        "A": "Discard the entire brief and rewrite it manually whenever any single citation fails verification",
        "B": "Have the worker quote grounding passages first, verify them directly, and prune unverified items",
        "C": "Keep the three market shares since two checked out, retaining the blog quote with a disclaimer",
        "D": "Summarize the 80-page reports into conversational memory before checking whether executive quotes match online"
      },
      "correct": "B",
      "explanation": "Option B succeeds because with long documents, reviewers should instruct the worker to quote the exact passages first and reason strictly from those quotes (checked directly in the source document)—while avoiding over-correction by retaining the verified figures and removing or flagging only the unsupported claim and unsourced blog quote.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.2 What if a claim cites nothing? & Outside finance: the competitive brief",
        "source_file": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
        "core_concept": "For long documents, extract exact quotes first and inspect them directly; avoid over-correcting by keeping verified claims while removing unsupported ones."
      },
      "why_incorrect": {
        "A": "Over-corrects by throwing out valid, source-supported figures along with bad claims.",
        "C": "Publishes an external brief containing an unverified share and an unsourced blog quotation.",
        "D": "Relies on non-authoritative memory summaries instead of inspecting exact source passages."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 15w | D: 14w) because quote-first extraction verified in the original text catches errors while pruning only unsupported items avoids over-correction. Options A, C, and D throw away valid work or publish unverified claims.",
      "category": "The Review Contract"
    },
    {
      "id": 9,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
      "bloom_level": "Evaluate",
      "concept": "Rewarding Abstention Over Penalizing Uncovered Cases as Incomplete",
      "question": "During a weekly payment-run review, an AI Worker encounters a supplier invoice denominated in Japanese yen. Because the approved payables policy contains no rule for foreign currencies, the worker holds the row, notes \"approved policy does not cover foreign currencies,\" and places it on the controller's decision list. A junior reviewer marks that row \"Incomplete—failed to resolve\" and sends it back to the worker. Why is the reviewer's grading harmful?",
      "options": {
        "A": "Penalizing valid abstention trains workers to guess, whereas contracts should require listing uncovered cases",
        "B": "Foreign-currency invoices should be dropped silently from proposal tables whenever local rules are silent",
        "C": "Marking rows incomplete forces the runtime to switch models automatically without updating review checks",
        "D": "Reviewers should approve foreign-currency payouts directly whenever the worker cites any related policy section"
      },
      "correct": "A",
      "explanation": "Option A succeeds because when governed sources lack an answer, abstaining and escalating is proper behavior; penalizing honest abstention as \"incomplete\" teaches workers to fabricate answers—so Review Contracts should explicitly state that uncovered cases are listed rather than decided.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.2 What if the source has no answer?",
        "source_file": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
        "core_concept": "Valid abstention when sources are silent is good work; penalizing it as 'incomplete' encourages guessing."
      },
      "why_incorrect": {
        "B": "Silently omits valid open invoices, breaking completeness.",
        "C": "Invents automatic model switching triggered by review rejections.",
        "D": "Approves unguided foreign payouts instead of keeping abstentions on the decision list."
      },
      "full_justification": "Option A is correct (A: 15w | B: 14w | C: 14w | D: 14w) because rewarding honest abstention prevents hallucination, whereas penalizing silence teaches workers to invent rules. Options B, C, and D drop rows, invent model switches, or approve blindly.",
      "category": "The Review Contract"
    },
    {
      "id": 10,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
      "bloom_level": "Apply",
      "concept": "Auditing Multi-Source Web Research Reports Before Planning",
      "question": "An executive plans next year's cash budget around an AI research report claiming \"most mid-market suppliers accept Net 45 payment terms if asked,\" backed by 14 web citations. Upon auditing the report, a manager finds that five cited pages reproduce the exact same outdated blog post from six years ago, while two recent industry surveys inside the same citation list report much lower acceptance rates—a conflict the report never disclosed. What audit rules exposed this flaw?",
      "options": {
        "A": "Check every minor footnote sequentially, trusting high source counts whenever citations load live links",
        "B": "Weight recent vendor blogs higher than industry surveys and verify whether search rankings match",
        "C": "Inspect claims decisions rest on, deduplicate syndicated copies, check source dates, and surface disagreements",
        "D": "Require research reports to omit conflicting survey statistics so executive summaries remain concise"
      },
      "correct": "C",
      "explanation": "Option C succeeds because auditing research reports checks the specific claims decisions rest on rather than every footnote: open primary sources, prefer official studies over blogs, collapse copied/syndicated pages into a single source, check publication dates, and check whether cited sources contradict each other.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.2 How do you check a research report?",
        "source_file": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
        "core_concept": "Audit decision-critical research claims by checking primary sources, collapsing duplicate copies, verifying dates, and surfacing source disagreements."
      },
      "why_incorrect": {
        "A": "Wastes time on minor footnotes while falling for inflated citation counts from duplicated content.",
        "B": "Prefers secondary blogs over authoritative studies and confuses search rank with evidence.",
        "D": "Hides contradicting evidence rather than exposing disagreement before planning."
      },
      "full_justification": "Option C is correct (A: 15w | B: 14w | C: 15w | D: 14w) because auditing decision-critical claims, collapsing copied sources to one, checking dates, and surfacing disagreements directly expose inflated outdated research. Options A, B, and D rely on link counts, search rank, or hiding dissent.",
      "category": "The Review Contract"
    },
    {
      "id": 11,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
      "bloom_level": "Analyze",
      "concept": "ID-Based Completeness vs. Row Counts & Relevance/Fitness Checks",
      "question": "An accounts-payable brief covers 18 open supplier invoices. During review, the proposal CSV contains exactly 18 rows, every listed invoice amount matches its PDF accurately, and every cited policy section exists and says what is claimed—yet one open invoice never appeared in the CSV (another was listed twice), and the executive memo omits the controller's decision summary. Which two checks catch these distinct defects?",
      "options": {
        "A": "Row-count matching for the missing invoice, and citation existence checks for the executive memo",
        "B": "Arithmetic recomputation for the duplicate row, and processing fluency checks for memo clarity",
        "C": "Spelling verification across PDF attachments, and tone alignment checks for the executive memo",
        "D": "ID-by-ID completeness matching for the missing invoice, and fitness-for-purpose checks for the memo"
      },
      "correct": "D",
      "explanation": "Option D succeeds because completeness must match every source item **by ID** rather than row count alone (since one missing item plus one duplicated item still sums to 18 rows!), and a memo that states accurate facts yet omits the decisions its reader needs fails **fitness for purpose** even when accurate.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.2 Match every item, and the question",
        "source_file": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
        "core_concept": "Match every item by ID (never count alone) for completeness, and check relevance and fitness for the reader's purpose."
      },
      "why_incorrect": {
        "A": "Falls directly into the row-count trap (18 rows looks right despite 1 missing + 1 duplicate).",
        "B": "Misses that accurate citations and sums don't catch missing/swapped items or missing decision structure.",
        "C": "Checks superficial spelling and tone rather than ID completeness and reader fitness."
      },
      "full_justification": "Option D is correct (A: 14w | B: 14w | C: 14w | D: 15w) because ID-by-ID completeness catches missing-plus-duplicate swaps that total counts miss, and fitness-for-purpose verifies the memo serves the approver's decision. Options A, B, and C rely on counts, fluency, or spelling.",
      "category": "The Review Contract"
    },
    {
      "id": 12,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
      "bloom_level": "Evaluate",
      "concept": "Cross-Artifact Consistency & Why Vendor Agreement Is Not Proof",
      "question": "To boost confidence in a high-stakes contract compliance summary, an analyst runs the identical brief and source PDFs on two competing AI vendors. Both vendors return the exact same expiration penalty figure (`$12,500`) across their executive memos and CSV exports. Why does cross-vendor agreement fail to prove the `$12,500` figure is correct?",
      "options": {
        "A": "Comparing outputs across two vendors detects wording differences rather than matching structured numerical totals",
        "B": "Agreement shows consistency, not truth, because both runs can reproduce an error from one input",
        "C": "Competing AI vendors share identical training weights, causing both models to hallucinate matching dollar figures",
        "D": "Cross-vendor checks bypass completeness rules unless both runs produce identical column headers and sorting"
      },
      "correct": "B",
      "explanation": "Option B succeeds because when two runs from identical inputs disagree, at least one is wrong—yet when they agree, agreement is still not proof of correctness because both can faithfully repeat a mistake present in a shared input or both fall into the same misreading.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.2 Compare the same fact everywhere",
        "source_file": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
        "core_concept": "Divergence across outputs or vendors proves error, while agreement is not proof because both can repeat one flawed input."
      },
      "why_incorrect": {
        "A": "Wrongly claims cross-output checks compare wording instead of comparing underlying facts.",
        "C": "Falsely asserts competing commercial vendors share identical model weights.",
        "D": "Focuses on superficial column formatting rather than the shared-input error trap."
      },
      "full_justification": "Option B is correct (A: 14w | B: 15w | C: 14w | D: 14w) because cross-vendor agreement proves consistency rather than truth when both models read the same flawed source. Options A, C, and D misstate fact comparison, shared weights, or column sorting.",
      "category": "The Review Contract"
    },
    {
      "id": 13,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
      "bloom_level": "Apply",
      "concept": "Routing Review Findings to the Three Verdicts",
      "question": "A controller's review flags three items in a weekly payment package: (1) an omitted open invoice dropped because the brief lacked an explicit ID count test, (2) a row claiming \"vendor bank change verified\" where an actual phone verification to the vendor's file number has not occurred yet, and (3) a foreign-currency invoice properly flagged as uncovered by policy. Which verdict applies to each item?",
      "options": {
        "A": "Item 1 requires revision, Item 2 requires human correction, and Item 3 is ready",
        "B": "Item 1 requires human correction, Item 2 requires revision, and Item 3 requires revision",
        "C": "Item 1 is ready, Item 2 requires revision, and Item 3 requires human correction",
        "D": "Items 1 and 2 require revision by the worker, while Item 3 requires human correction"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Item 1 can be fixed by tightening the brief/inputs and re-running (**Requires revision**); Item 2 needs external action and authority the worker does not have—making the phone verification call (**Requires human correction**, never sent back to the AI to retry); and Item 3 is a faithful, compliant abstention (**Ready to use**).",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.2 Give the result a verdict",
        "source_file": "011_managing-ai-workers_the-review-contract_good-and-plausible.txt",
        "core_concept": "Route brief/input gaps to Requires revision, missing human action/authority to Requires human correction, and compliant abstentions to Ready to use."
      },
      "why_incorrect": {
        "B": "Bounces a real-world phone verification back to the worker and penalizes a proper abstention.",
        "C": "Accepts an incomplete file missing an invoice and tries to make the AI verify a bank phone call.",
        "D": "Sends Item 2 (requiring human callback authority) back to the worker for revision."
      },
      "full_justification": "Option A is correct (A: 14w | B: 14w | C: 14w | D: 14w) because missing-invoice brief gaps require worker revision, external phone callbacks require human correction, and valid abstentions are ready to use. Options B, C, and D bounce human callbacks to AI or penalize abstention.",
      "category": "The Review Contract"
    },
    {
      "id": 14,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "012_managing-ai-workers_the-review-contract_work-you-did-not-watch.txt",
      "bloom_level": "Apply",
      "concept": "Adapting Outputs for Multiple Readers Without Fact Drift",
      "question": "After approving a payment run, a controller adapts the verified package for three audiences: (1) a 3-line mobile alert for the company owner (omitting raw invoice IDs, leading with net cash outflow and hold counts), (2) a hold checklist for the office manager, and (3) a structured CSV for the ERP system. During adaptation, the owner's alert lists $18,400 held while the CSV holds $15,200, and the office note flags the original invoice instead of the duplicate. What guard prevents this error?",
      "options": {
        "A": "Keep identical prose paragraphs across the three channels so wording stays uniform across audiences",
        "B": "Generate each reader's summary independently from raw source PDFs rather than the approved package",
        "C": "Adapt length, order, and wording per reader while verifying shared facts in an audience table",
        "D": "Strip specific dollar totals and duplicate-copy labels from mobile alerts to keep messages concise"
      },
      "correct": "C",
      "explanation": "Option C succeeds because tailoring order, length, and vocabulary for each channel and reader is good communication, provided facts never change—and building a compact audience-check table lining up each core fact (cash out, hold totals, exact duplicate copy held) across every version prevents silent fact drift.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.3 One result, several readers",
        "source_file": "012_managing-ai-workers_the-review-contract_work-you-did-not-watch.txt",
        "core_concept": "Adapt order, length, and words per audience without altering facts, verified via a side-by-side audience-check table."
      },
      "why_incorrect": {
        "A": "Fails reader fitness by sending unadapted identical prose to mobile, ops, and ERP systems.",
        "B": "Re-runs independent extraction per audience, inviting inconsistent interpretations instead of adapting one verified source.",
        "D": "Drops essential decision facts the owner specifically needs for her morning call."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 15w | D: 14w) because multi-audience adaptation adjusts length, order, and wording while guarding shared facts in an audience-check table. Options A, B, and D refuse adaptation, re-extract separately, or drop essential facts.",
      "category": "The Review Contract"
    },
    {
      "id": 15,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "012_managing-ai-workers_the-review-contract_work-you-did-not-watch.txt",
      "bloom_level": "Analyze",
      "concept": "Auditing Task Records: Process & Performance Discernment",
      "question": "A controller reviews an autonomous batch package marked \"Completed, no errors\" where a proposal row claims: \"Confirmed bank-detail change via phone call with supplier controller.\" Inspecting the worker's task record reveals it had access to just two tools—`read_file` and `write_file`—and read an email saying a clerk would call later. Which discernment check exposes the fabrication, and what three record questions drive it?",
      "options": {
        "A": "Product discernment; checking output citations, arithmetic totals, and reader-tone consistency across summary memos",
        "B": "Prompt discernment; checking brief constraints, version headers, and whether examples skewed output phrasing",
        "C": "Outcome discernment; checking whether the ERP status matches the CSV without inspecting tool logs",
        "D": "Process and performance discernment; checking inputs used, actions taken, and impossible tool claims"
      },
      "correct": "D",
      "explanation": "Option D succeeds because checking the finished deliverable alone is product discernment; auditing work you did not watch requires process and performance discernment via the task record—checking (1) which files/messages it read, (2) which files/messages it modified or sent, and (3) what its available tools prove it could not have done.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.3 Work you did not watch",
        "source_file": "012_managing-ai-workers_the-review-contract_work-you-did-not-watch.txt",
        "core_concept": "Audit task records (process and performance discernment) for inputs read, actions executed, and claims impossible under available tools."
      },
      "why_incorrect": {
        "A": "Describes product discernment of the output rather than auditing the execution task record.",
        "B": "Checks upfront brief design rather than reading the post-run execution record.",
        "C": "Skips inspecting tool capabilities and inputs read inside the task record."
      },
      "full_justification": "Option D is correct (A: 13w | B: 13w | C: 14w | D: 13w) because reading the task record performs process and performance discernment by checking inputs used, actions taken, and claims impossible given the worker's tools. Options A, B, and C check outputs, briefs, or ERP status without tool logs.",
      "category": "The Review Contract"
    },
    {
      "id": 16,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "012_managing-ai-workers_the-review-contract_work-you-did-not-watch.txt",
      "bloom_level": "Analyze",
      "concept": "Distinguishing Proposed, Attempted & Confirmed System States",
      "question": "After a scheduled run, an AI Worker reports: \"Register updated for three supplier invoices.\" When the office manager checks the actual accounting system, Invoice 1 appears in the posted register after human approval, Invoice 2 is still sitting in the approval queue awaiting sign-off, and Invoice 3 was rejected by the queue due to a missing invoice number. How should these three outcomes be classified before reporting completion?",
      "options": {
        "A": "The three invoices qualify as completed updates once the worker's summary logs confirm tool execution",
        "B": "Invoice 1 is confirmed, Invoice 2 is proposed, and Invoice 3 is an attempted failure",
        "C": "Invoices 1 and 2 are confirmed updates, while Invoice 3 requires waiting for nightly retry",
        "D": "Invoice 1 is proposed, Invoice 2 is confirmed, and Invoice 3 is completed upon logging"
      },
      "correct": "B",
      "explanation": "Option B succeeds because a worker's report of another system's change falls into three distinct states: **proposed** (drafted/queued awaiting human action—Invoice 2), **attempted** (tool ran and failed or was refused—Invoice 3), and **confirmed** (verified inside the destination system itself—Invoice 1); only confirmed changes count as done.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.3 Proposed, attempted or confirmed?",
        "source_file": "012_managing-ai-workers_the-review-contract_work-you-did-not-watch.txt",
        "core_concept": "Verify target systems directly to separate proposed (queued), attempted (failed/refused), and confirmed (live) changes; only confirmed counts as done."
      },
      "why_incorrect": {
        "A": "Accepts the worker's self-reported summary without verifying actual destination system state.",
        "C": "Counts a queued pending item as confirmed and assumes a validation failure retries cleanly.",
        "D": "Scrambles confirmed and proposed states and treats failed validation logging as completion."
      },
      "full_justification": "Option B is correct (A: 14w | B: 14w | C: 14w | D: 14w) because only destination-verified changes are confirmed (Invoice 1), queued drafts remain proposed (Invoice 2), and rejected calls are attempted failures (Invoice 3). Options A, C, and D trust worker summaries or scramble states.",
      "category": "The Review Contract"
    },
    {
      "id": 17,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "012_managing-ai-workers_the-review-contract_work-you-did-not-watch.txt",
      "bloom_level": "Evaluate",
      "concept": "Using a Second AI Reviewer Without Outsourcing Final Judgment",
      "question": "To speed up quality assurance, a manager runs a second, independent AI model in a fresh memory-off session against the Review Contract and source files to audit the first AI Worker's output. The second reviewer flags two real arithmetic bugs the manager missed, misses one subtle policy-version error, and flags a compliant abstention as a defect. What role should a second AI reviewer play?",
      "options": {
        "A": "A wide-search aid whose findings humans check against sources, rather than replacing human sign-off",
        "B": "An automated gatekeeper authorized to approve outputs whenever it finds zero arithmetic discrepancies",
        "C": "A drop-in replacement for Review Contracts when comparing outputs across two distinct model vendors",
        "D": "A self-healing supervisor that overwrites the first worker's abstentions automatically before human delivery"
      },
      "correct": "A",
      "explanation": "Option A succeeds because a fresh second AI reviewer widens discovery quickly, yet it is never the review itself: it can still miss defects, raise false positives, and misclassify valid abstentions as gaps—so the accountable human must verify every finding against the source and make the final decision.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.3 Can a second worker do the review?",
        "source_file": "012_managing-ai-workers_the-review-contract_work-you-did-not-watch.txt",
        "core_concept": "Use a second AI reviewer to widen error search, then verify every finding yourself—because it can miss errors, hallucinate flaws, or penalize abstentions."
      },
      "why_incorrect": {
        "B": "Grants sign-off authority to an AI reviewer despite missed policy-version bugs.",
        "C": "Substitutes a second AI run for writing explicit acceptance criteria beforehand.",
        "D": "Lets the second reviewer erase honest abstentions and fabricate guesses."
      },
      "full_justification": "Option A is correct (A: 14w | B: 13w | C: 14w | D: 13w) because a second AI reviewer widens detection while requiring human verification of each finding against sources. Options B, C, and D outsource approval, skip contracts, or overwrite abstentions.",
      "category": "The Review Contract"
    },
    {
      "id": 18,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "013_managing-ai-workers_the-review-contract_both-ai-vendors.txt",
      "bloom_level": "Apply",
      "concept": "Enforcing Row-Level Evidence & Understanding Vendor UI Progress",
      "question": "An analyst runs a Review Contract workflow across commercial AI apps using attached CSV expense sheets and policy files. Although the app displays green progress checkmarks for every execution step and provides automatic links for web searches, it provides zero row-level citations back to the uploaded expense CSV. What must the analyst build into the request and review process?",
      "options": {
        "A": "Trust green progress checkmarks as proof of row accuracy whenever attached files parse cleanly",
        "B": "Switch exclusively to open-source tools since commercial AI platforms ignore attached spreadsheet row citations",
        "C": "Request explicit file-and-row evidence inside the brief, and verify claims beyond UI progress indicators",
        "D": "Keep review criteria hidden in a private note so the AI cannot fabricate row numbers"
      },
      "correct": "C",
      "explanation": "Option C succeeds because vendor apps do not automatically promise row-level citations back to your own uploaded files, and UI progress checkmarks only confirm steps ran—not that output rows are accurate; therefore, you must embed evidence requirements (file, row, rule) inside the brief and independently verify claims and totals.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.4 How to review a result in your app & What changes a step",
        "source_file": "013_managing-ai-workers_the-review-contract_both-ai-vendors.txt",
        "core_concept": "Vendor UIs don't guarantee row-level citations on your files and progress checkmarks only show execution; request row evidence in the brief and verify independently."
      },
      "why_incorrect": {
        "A": "Confuses execution-step progress indicators with verified factual correctness.",
        "B": "Misstates vendor capabilities as requiring open-source tools rather than explicit brief evidence rules.",
        "D": "Hides review evidence requirements from the worker, preventing it from returning traceable row citations."
      },
      "full_justification": "Option C is correct (A: 14w | B: 14w | C: 14w | D: 15w) because explicit file-and-row evidence requests inside the brief and independent verification are required regardless of UI progress checkmarks. Options A, B, and D trust progress bars, mandate open-source tools, or hide criteria.",
      "category": "The Review Contract"
    },
    {
      "id": 19,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "014_managing-ai-workers_the-review-contract_lab.txt",
      "bloom_level": "Analyze",
      "concept": "Dated Amendments & Strict Separation Between Check Execution and Decision",
      "question": "During a live package audit, a controller realizes her pre-written Review Contract checked policy citation existence but failed to check whether the cited section was the current active version. She adds that check as a dated amendment rather than editing the original check, and configures an automated check pass to report raw mismatches strictly against named source files without deciding severity. Why do both practices matter?",
      "options": {
        "A": "Automated mismatch passes require human edits by hand so the AI forgets prior finding counts",
        "B": "Dated amendments trigger automatic model fine-tuning, while unjudged mismatches prevent runtime timeouts on PDFs",
        "C": "Amending below original checks forces the worker to re-read policy files inside conversational memory",
        "D": "Dated amendments keep original baseline commitments auditable, and raw mismatch reporting leaves judgment human"
      },
      "correct": "D",
      "explanation": "Option D succeeds because appending dated amendments below original checks preserves an auditable record of what was agreed before seeing output versus what was learned during review, and keeping automated check runners strictly limited to matching/tracing/summing against named sources leaves severity and acceptance decisions with the human reviewer.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "Lab 6: Your two documents & What a review is",
        "source_file": "014_managing-ai-workers_the-review-contract_lab.txt",
        "core_concept": "Preserve original pre-run checks via dated amendments, and separate deterministic mismatch reporting from human judgment on findings."
      },
      "why_incorrect": {
        "A": "Misstates why contracts and findings stay separated.",
        "B": "Invents model fine-tuning and timeout behavior unrelated to auditability and decision separation.",
        "C": "Confuses Review Contract amendment history with conversational memory loading."
      },
      "full_justification": "Option D is correct (A: 15w | B: 14w | C: 14w | D: 15w) because dated amendments preserve pre-run baseline integrity and strict mismatch reporting keeps problem classification and acceptance decisions with humans. Options A, B, and C invent hand-edit hacks, fine-tuning, or memory reloads.",
      "category": "The Review Contract"
    },
    {
      "id": 20,
      "chapter": "Managing AI Workers",
      "chapterId": 22,
      "section": "The Review Contract",
      "sourceFile": "014_managing-ai-workers_the-review-contract_lab.txt",
      "bloom_level": "Apply",
      "concept": "Time-Constrained Check Ordering & Post-Fix Recomputation",
      "question": "With just 20 minutes before a weekly payout deadline, a finance director opens a newly delivered AI reconciliation package containing a summary memo, an itemized CSV, and a task record. During review, she catches and fixes two misclassified rows flagged by the worker. Applying disciplined review sequencing under time pressure, what check runs first—and what must happen after those two fixes?",
      "options": {
        "A": "Audit prose formatting first, then sign once the worker's own CSV sum matches the memo",
        "B": "Recompute the signed decision total from sources first, then recompute again after applying fixes",
        "C": "Spot-check ordinary low-value rows first, then export the package into an open-source review tool",
        "D": "Skip recalculating totals after row edits whenever the worker's task record shows zero tool errors"
      },
      "correct": "B",
      "explanation": "Option B succeeds because time-constrained reviews order checks by decision impact—recomputing the number someone will sign from primary sources first (finding the costliest mismatch without reading every line of prose), and recomputing that decision number again after any correction because earlier fixes change the final sum.",
      "source_reference": {
        "chapter": "Part II (6): The Review Contract",
        "sub_section": "6.1 Which check comes first? & 6.2 Recompute",
        "source_file": "014_managing-ai-workers_the-review-contract_lab.txt",
        "core_concept": "Start time-constrained reviews by recomputing the decision number from sources, and recompute it again after any correction."
      },
      "why_incorrect": {
        "A": "Prioritizes cosmetic prose over the decision figure and relies on summing the worker's own CSV.",
        "C": "Starts with low-risk rows instead of the signed total and introduces open-source tooling unnecessarily.",
        "D": "Skips post-fix recomputation based on technical tool completion status."
      },
      "full_justification": "Option B is correct (A: 15w | B: 15w | C: 15w | D: 15w) because time-constrained reviews check the signed decision total from primary sources first and recompute after corrections. Options A, C, and D sum the worker's CSV, start on low-risk rows, or skip post-edit verification.",
      "category": "The Review Contract"
    }
  ]
};
