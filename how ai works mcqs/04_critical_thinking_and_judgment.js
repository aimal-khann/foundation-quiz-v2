// Part 0. How AI Works — Chapter 0.4: Critical Thinking and Judgment in the AI Era (Hardened Distractors)
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["04_critical_thinking_and_judgment"] = {
  "sectionId": "04_critical_thinking_and_judgment",
  "chapterId": 16,
  "chapterTitle": "How AI Works",
  "title": "Critical Thinking and Judgment in the AI Era",
  "totalQuestions": 20,
  "questions": [
    {
      "id": 1,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "024_how-ai-works_critical-thinking_why-judgment-is-the-job.txt",
      "concept": "Opinion vs. Judgment & Real-World AI Liability (Mata & Air Canada)",
      "question": "A legal team reviews an AI-drafted brief citing three appellate cases, while a customer-support team deploys a website chatbot that promises a retroactive bereavement fare discount not permitted by company policy. Which principle connects the outcomes of the 2023 Mata v. Avianca sanction ($5,000) and the 2024 Moffatt v. Air Canada tribunal ruling (CA$812)?",
      "options": {
        "A": "Organizations and professionals remain legally responsible for AI outputs they publish or deploy, and asking the AI to verify itself is not a check",
        "B": "Courts waive financial penalties when an organization proves the AI chatbot had not yet received updated policy documents in its context window",
        "C": "Confirming citations inside the same chat thread shifts legal liability to the AI vendor whenever the model replies with high confidence",
        "D": "Fluency and speed establish reasonable professional care for external support chatbots, whereas formal court filings require secondary model checks"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.4.1 cites both real cases to show that confident, well-written AI outputs carry real legal and financial liability: in Mata v. Avianca (2023), lawyers were fined $5,000 after asking ChatGPT if invented cases were real instead of looking them up; in Moffatt v. Air Canada (2024), the tribunal held the airline responsible for everything on its website including its chatbot's wrong promise.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.1 What happens when nobody checks? (Mata & Air Canada)",
        "source_file": "024_how-ai-works_critical-thinking_why-judgment-is-the-job.txt",
        "core_concept": "Professionals and companies remain liable for unverified AI outputs; asking the AI whether its output is real is not verification."
      },
      "why_incorrect": {
        "B": "In Moffatt v. Air Canada, the tribunal explicitly held the airline responsible for its chatbot's statement regardless of policy mismatch.",
        "C": "Asking ChatGPT whether its own invented cases were real did not protect the lawyers in Mata v. Avianca from a $5,000 sanction.",
        "D": "Neither fluency nor speed constitutes verification in either customer-facing chatbots or legal filings."
      },
      "full_justification": "Option A is correct because both legal precedents establish human and organizational accountability for unverified AI outputs. Options B, C, and D invent liability exemptions or self-verification defenses.",
      "category": "How AI Works"
    },
    {
      "id": 2,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "031_how-ai-works_critical-thinking_lab.txt",
      "concept": "Annualized Discount Return vs. Line-of-Credit Borrowing Cost (Lab 0.4 Step 5)",
      "question": "Brightline keeps a $60,000 minimum operating cash balance and borrows any shortfall on a 9% annual line of credit. Code analysis of Q3 invoices shows terms of '2/10 net 30' (~37% annualized return), '1/10 net 30' (~18% annualized), and '1/10 net 60' (~7% annualized). Which early-payment decision follows the treasury rule?",
      "options": {
        "A": "Take all three discount tiers because a 1% or 2% immediate invoice reduction always exceeds paying a 9% annual bank interest rate",
        "B": "Take only '2/10 net 30' and '1/10 net 30', while skipping '1/10 net 60' whenever early payment requires borrowing at 9%",
        "C": "Skip all early-payment discounts whenever borrowing is required, because using a 9% credit line creates a net loss on 2% discounts",
        "D": "Take '2/10 net 30' and '1/10 net 60' first to capture maximum cash discounts, while deferring '1/10 net 30' until cash exceeds $60,000"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Brightline's treasury note states an early-payment discount is worth taking only when its annualized return exceeds the 9% annual borrowing cost. Since 2/10 net 30 (~37%) and 1/10 net 30 (~18%) exceed 9%, both are worth taking ($660.14 across Q3), whereas 1/10 net 60 (~7%) costs less than 9% and should be skipped when borrowing.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.1 Words you need & Lab 0.4 Step 5",
        "source_file": "031_how-ai-works_critical-thinking_lab.txt",
        "core_concept": "Compare annualized discount return against the 9% cost of borrowing: take 2/10 net 30 (~37%) and 1/10 net 30 (~18%), skip 1/10 net 60 (~7%)."
      },
      "why_incorrect": {
        "A": "Comparing a flat 1% discount directly to a 9% annual rate ignores the time period—on net 60, paying 50 days early for 1% yields only ~7% annualized.",
        "C": "A 2% discount for paying 20 days early annualizes to ~37%, which far exceeds the 9% annual borrowing cost.",
        "D": "1/10 net 30 (~18%) beats 9% borrowing, whereas 1/10 net 60 (~7%) loses money if funded by the 9% credit line."
      },
      "full_justification": "Option B is correct because annualizing each discount term shows 2/10 net 30 (~37%) and 1/10 net 30 (~18%) beat the 9% credit line, while 1/10 net 60 (~7%) does not. Options A, C, and D confuse flat discount percentages with annualized returns.",
      "category": "How AI Works"
    },
    {
      "id": 3,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "025_how-ai-works_critical-thinking_the-checkpoint.txt",
      "concept": "The Checkpoint Habit, Shared Term Definitions & Decision Ownership (Figure 0.4.2)",
      "question": "Before forwarding an AI summary of a four-page school phone policy saying 'Phones are not allowed at school at any time,' Sara stops to run a pre-send verification checkpoint. Which sequence accurately completes the checkpoint—including checking shared term definitions and verifying what could reverse the claim?",
      "options": {
        "A": "Verify spelling and tone, confirm the summary cites the policy title, ask the AI if it missed exceptions, and save the reply",
        "B": "Clarify exact claimed wording and shared term meanings, inspect the basis and assumptions, check the policy for exceptions, and name the decision owner",
        "C": "Ask a second model to confirm the claim, average both summaries, document the school board as owner, and send the shorter version",
        "D": "Check whether the summary matches parent expectations, highlight bolded rules, list potential exceptions from memory, and forward to the principal"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Figure 0.4.2 defines the checkpoint as: (1) What exactly is claimed (checking that key words mean the same thing to you and the AI), (2) What is it based on, (3) What is assumed, (4) What would change it—completed only by *actually checking* that fact in the source (searching 'except' in the policy)—followed by writing down the **decision owner**.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.2 The four questions & Outside finance (Figure 0.4.2)",
        "source_file": "025_how-ai-works_critical-thinking_the-checkpoint.txt",
        "core_concept": "Checkpoint: Claim (with shared definitions), Basis, Assumptions, What would change it (actually checked), plus written Decision Owner."
      },
      "why_incorrect": {
        "A": "Checking spelling/tone and asking the AI if it missed exceptions relies on style and AI self-checking rather than inspecting the source policy.",
        "C": "Averaging two AI summaries without opening the four-page policy still misses exceptions both models might overlook.",
        "D": "Listing exceptions from memory rather than searching the actual policy violates the rule that Question 4 must be checked against the record."
      },
      "full_justification": "Option B is correct because it executes all four checkpoint questions, resolves term ambiguity, verifies the decisive exception in the source document, and records the human decision owner. Options A, C, and D substitute style checks, dual-AI averaging, or memory.",
      "category": "How AI Works"
    },
    {
      "id": 4,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "026_how-ai-works_critical-thinking_claims-evidence-assumptions.txt",
      "concept": "Classifying Claim Types: Fact vs. Prediction vs. Value vs. Recommendation",
      "question": "In Dave's early-payment memo, three sentences appear side by side: (1) 'Paying 20 days early costs Brightline nothing,' (2) 'Relationships will improve across all seven vendors,' and (3) 'The savings are large.' When classifying claims before checking evidence, why must an analyst separate these three?",
      "options": {
        "A": "Statement 1 is a Value requiring opinion polling, Statement 2 is a Cause, and Statement 3 is a Fact verified by bank balances",
        "B": "Statement 1 is an Assumption that cannot be checked, Statement 2 is a Recommendation, and Statement 3 is a Prediction",
        "C": "All three statements are subjective Value judgments that depend solely on Dave's risk appetite rather than invoice or treasury data",
        "D": "Statement 1 is a testable Fact despite sounding like an opinion, Statement 2 is a Prediction, and Statement 3 is a Value"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Lesson 0.4.3 explicitly notes that 'Paying 20 days early costs Brightline nothing' sounds like an opinion yet is a testable **Fact** (contradicted by the 9% line of credit), 'Relationships will improve across all seven vendors' is a **Prediction**, and 'The savings are large' is a **Value** judgment whose validity rests on the facts beneath it.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.3 Question 1: What kind of claim is it?",
        "source_file": "026_how-ai-works_critical-thinking_claims-evidence-assumptions.txt",
        "core_concept": "Separate Fact, Prediction, Cause, Value, and Recommendation; check the facts and predictions underneath Values and Recommendations."
      },
      "why_incorrect": {
        "A": "'Costs nothing' is a testable Fact (not a Value), 'Relationships will improve' is a Prediction (not a Cause), and 'The savings are large' is a Value.",
        "B": "'Costs nothing' is explicitly stated in the memo (making it a stated Fact claim rather than an unstated assumption), and 'Relationships will improve' is a Prediction.",
        "C": "'Costs nothing' can be tested directly against the treasury note's 9% line of credit."
      },
      "full_justification": "Option D is correct because it accurately classifies the testable Fact, Prediction, and fact-dependent Value claim as taught in Lesson 0.4.3. Options A, B, and C misclassify these claim categories.",
      "category": "How AI Works"
    },
    {
      "id": 5,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "026_how-ai-works_critical-thinking_claims-evidence-assumptions.txt",
      "concept": "Evidence Status: Supported vs. Not Supported vs. Contradicted vs. Uncertain (Figure 0.4.3)",
      "question": "An analyst evaluates two claims from Brightline's discount memo: (X) 'Most distributors of Brightline's size take every discount' (no source cited), and (Y) 'Paying 20 days early costs Brightline nothing' (after reading the treasury note's 9% credit-line rule). When classifying claims by supporting evidence, what status and action apply to X and Y?",
      "options": {
        "A": "Claim X is Uncertain until industry benchmarks are averaged, while Claim Y is Not supported until Q4 cash balances arrive",
        "B": "Claim X is Supported by general industry norms, while Claim Y is Uncertain because borrowing costs depend on future interest rates",
        "C": "Claim X is Contradicted by Brightline's invoice file, while Claim Y is Not supported because the memo omitted treasury footnotes",
        "D": "Claim X is Not supported and treated as unknown until sourced, while Claim Y is Contradicted by the 9% line-of-credit evidence"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Figure 0.4.3 classifies 'Most distributors take every discount' as **Not supported** (no evidence given yet -> treat as unknown and seek evidence) and 'Paying 20 days early costs Brightline nothing' as **Contradicted** (treasury note shows early payments may require borrowing at 9% a year -> do not use it; state what the evidence shows).",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.3 Question 2: What is its evidence status? (Figure 0.4.3)",
        "source_file": "026_how-ai-works_critical-thinking_claims-evidence-assumptions.txt",
        "core_concept": "No source given = Not supported (treat as unknown); evidence says otherwise = Contradicted (do not use)."
      },
      "why_incorrect": {
        "A": "An unsourced claim is 'Not supported' (not Uncertain), and the 9% line of credit directly contradicts 'costs nothing'.",
        "B": "General industry norms without a cited source do not make a claim Supported, and the current treasury note explicitly contradicts 'costs nothing'.",
        "C": "Brightline's internal invoice file cannot contradict a claim about 'most distributors', and the treasury note directly contradicts Claim Y."
      },
      "full_justification": "Option D is correct because unsourced claims are Not supported (unknown) while claims refuted by the treasury note are Contradicted. Options A, B, and C misapply the four evidence statuses.",
      "category": "How AI Works"
    },
    {
      "id": 6,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "026_how-ai-works_critical-thinking_claims-evidence-assumptions.txt",
      "concept": "Source Hierarchy, Citation Verification & Outdated Sources (Figure 0.4.4)",
      "question": "An AI report includes clickable citations to a 2024 trade blog summarizing vendor discount trends and a 2025 summary of Brightline's AP terms. When a high-stakes payment decision depends on current vendor terms, how should an analyst apply rigorous source-verification rules?",
      "options": {
        "A": "Open every citation to confirm it exists and says what is claimed, then verify against current original records such as signed vendor terms",
        "B": "Treat clickable web citations as Verified Supported evidence automatically, since live search links eliminate pretraining cutoff hallucinations",
        "C": "Rely on the AI summary of the 2025 AP terms once a second model confirms the summary's wording matches standard distributor policies",
        "D": "Prefer the 2024 trade blog over internal records because published industry articles undergo editorial review before entering search results"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.4.3 and Figure 0.4.4 teach: (1) a citation makes two claims—that the source exists and says what is claimed—both checked by opening it; (2) original records (invoice exports, signed terms) are strongest, summaries are weaker, and unsourced claims are weakest; and (3) always check the date because terms and prices change.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.3 Is a citation enough? (Figure 0.4.4)",
        "source_file": "026_how-ai-works_critical-thinking_claims-evidence-assumptions.txt",
        "core_concept": "Open citations to verify existence and content, check source dates, and rely on original records over summaries."
      },
      "why_incorrect": {
        "B": "Clickable links can still be misquoted, outdated, or broken—you must open each citation and verify what it actually says.",
        "C": "AI summaries are claims about documents, and two models agreeing does not replace reading the original signed vendor terms.",
        "D": "In Figure 0.4.4, original company records (invoice export, signed vendor terms) outrank secondary summaries and articles."
      },
      "full_justification": "Option A is correct because opening citations, checking dates, and grounding decisions in original records satisfies Figure 0.4.4's source hierarchy. Options B, C, and D trust unverified links, summaries, or stale secondary articles.",
      "category": "How AI Works"
    },
    {
      "id": 7,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "026_how-ai-works_critical-thinking_claims-evidence-assumptions.txt",
      "concept": "Spotting Omissions & Code-Based Arithmetic Verification",
      "question": "An analyst verifies every number written in an AI financial memo line by line, yet still misses a critical flaw: the memo never mentions Brightline's 9% borrowing cost, and its total was estimated from chat memory rather than calculated from 'q3-invoices.csv'. Which two verification habits address both gaps?",
      "options": {
        "A": "Ask the AI to re-read the memo for internal consistency, and enable higher reasoning effort so chat memory computes exact totals",
        "B": "Run a second chat without attachments to see if the same total appears, and check whether the memo's prose mentions interest rates",
        "C": "Deliberately ask what is missing (costs, vendors, months), and have AI run code on the original file—then check one sample row yourself",
        "D": "Convert the memo into a markdown table and ask the AI to show its mental arithmetic steps in the visible Thinking drawer"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Lesson 0.4.3 warns: (1) you cannot find a missing fact by checking only the written sentences—you must explicitly ask what is missing (costs, vendors, months, people); and (2) code—not chat memory—must do the arithmetic on the original file, showing the rows used, followed by checking one calculation yourself.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.3 What about things left out? & Who does the arithmetic?",
        "source_file": "026_how-ai-works_critical-thinking_claims-evidence-assumptions.txt",
        "core_concept": "Check deliberately for omitted factors, and use code on the original file plus a manual spot-check for any decision-critical number."
      },
      "why_incorrect": {
        "A": "Internal consistency checks miss omitted variables, and raising reasoning effort still predicts numbers from memory rather than calculating via code.",
        "B": "Running a chat without attachments relies even more on memory guesses rather than computing on the original CSV file.",
        "D": "Even when an AI shows its mental steps in Thinking, any step can still be wrong; code execution on the original file is required."
      },
      "full_justification": "Option C is correct because deliberate omission checks catch absent costs like borrowing, and code execution on the source file plus manual spot-checking prevents memory-predicted arithmetic errors. Options A, B, and D rely on memory or self-consistency.",
      "category": "How AI Works"
    },
    {
      "id": 8,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "026_how-ai-works_critical-thinking_claims-evidence-assumptions.txt",
      "concept": "Unstated Assumptions vs. Stated Claims & Neutral Question Framing",
      "question": "Dave prompted the AI with 'Confirm that we should take every early-payment discount our vendors offer.' The resulting memo never states that every vendor offers 2% or that September is a normal month, though it relies on both. How should an analyst distinguish those hidden premises and re-frame the prompt?",
      "options": {
        "A": "Treat unstated premises as Claims to score in the evidence table, and ask 'Prove why taking every discount maximizes annual cash flow'",
        "B": "Recognize unstated premises as Assumptions hiding in the answer and Dave's 'Confirm' as leading framing; re-ask neutrally for both sides",
        "C": "Classify both hidden premises as Contradicted facts immediately, and ask 'Are you sure every vendor offers 2%?' in the same chat",
        "D": "Move the hidden premises into the memo's appendix as disclaimers, and re-run 'Confirm' with Thinking set to maximum effort"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Lesson 0.4.3 separates stated claims from **assumptions** (things unstated and unchecked that must be true for the argument to hold—like 'every vendor offers 2%' and 'September is typical') and warns that framing like 'Confirm that...' triggers sycophancy. Neutral framing ('Should we...?', 'Give the strongest argument for and against', 'What we have not checked') mitigates it.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.3 Assumptions and framing",
        "source_file": "026_how-ai-works_critical-thinking_claims-evidence-assumptions.txt",
        "core_concept": "Surface unstated assumptions in the answer and replace leading 'Confirm...' framing with neutral two-sided prompts."
      },
      "why_incorrect": {
        "A": "'Prove why...' is still leading framing that pushes the AI toward agreement rather than neutral evaluation.",
        "C": "Asking 'Are you sure?' inside the same chat is not a reliable check (it can trigger repetition or sycophantic reversal), and unstated premises are assumptions to surface and test.",
        "D": "Keeping 'Confirm' with Max Effort still injects leading framing into the context window."
      },
      "full_justification": "Option B is correct because unstated dependencies are assumptions and 'Confirm...' is leading framing requiring neutral two-sided re-prompting. Options A, C, and D preserve leading prompts or rely on same-chat pushback.",
      "category": "How AI Works"
    },
    {
      "id": 9,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "027_how-ai-works_critical-thinking_reasoning-traps.txt",
      "concept": "Five Reasoning Traps in Dave's Memo (Figure 0.4.5)",
      "question": "Auditing 'q3-invoices.csv' reveals that $148,500 (84% of September's $176,100.25) is a single one-time equipment buyout with no discount, only 4 of 7 vendors offer any discount (two at 1%), and the memo reported '$3,522.01 a month' from a rough 2% guess while ignoring 9% borrowing costs. Which four reasoning traps appear in that memo?",
      "options": {
        "A": "Unrepresentative sample, Overgeneralization, False precision, and Counting only one side",
        "B": "Missing denominator, Correlation as cause, Confirmation bias, and Anchoring",
        "C": "Unrepresentative sample, Missing denominator, Correlation as cause, and False precision",
        "D": "Overgeneralization, Confirmation bias, Generic output, and Counting only one side"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.4.4 explicitly identifies those exact four traps in Dave's memo: (1) Unrepresentative sample (one-time $148,500 invoice = 84% of September), (2) Overgeneralization (2% applied to all 7 vendors when only 4 offer discounts), (3) False precision ('$3,522.01' to the cent from a rough rate guess), and (4) Counting only one side (ignoring the 9% cost of borrowing).",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.4 Traps in any reasoning (Figure 0.4.5)",
        "source_file": "027_how-ai-works_critical-thinking_reasoning-traps.txt",
        "core_concept": "Memo traps: Unrepresentative sample ($148,500), Overgeneralization (4/7 vendors), False precision ($3,522.01), Counting only one side (9% borrowing)."
      },
      "why_incorrect": {
        "B": "Missing denominator, correlation as cause, and confirmation bias are different traps—none of those describe the 4/7 vendor generalization or $3,522.01 precision.",
        "C": "The memo did not confuse correlation with cause; it ignored the 9% cost side and overgeneralized across all seven vendors.",
        "D": "The $148,500 one-time invoice is an unrepresentative sample, and '$3,522.01' is false precision."
      },
      "full_justification": "Option A is correct because it names the exact four reasoning traps Lesson 0.4.4 maps to Dave's memo. Options B, C, and D substitute other traps not matching those four failures.",
      "category": "How AI Works"
    },
    {
      "id": 10,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "027_how-ai-works_critical-thinking_reasoning-traps.txt",
      "concept": "Correlation as Cause & Confirmation Bias Checks",
      "question": "After Brightline deploys a new AP intake tool in August, late vendor payments rise by 18% in September. A manager searches only for complaints about the new tool and concludes it caused the delays. Which two reasoning traps occurred, and what specific questions counter them?",
      "options": {
        "A": "False precision and Anchoring; check input rounding accuracy and re-run the same query in the original chat thread",
        "B": "Missing denominator and Overgeneralization; ask how many total invoices exist and list every vendor individually",
        "C": "Correlation as cause and Confirmation bias; ask what else changed at the same time and what a disagreeing colleague would show",
        "D": "Fluency as truth and Generic output; replace the tool summary with a bulleted markdown table and attach the vendor register"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Lesson 0.4.4 defines **correlation as cause** (assuming A caused B because they happened together—countered by asking 'What else changed at the same time?') and **confirmation bias** (searching only for agreeing evidence—countered by asking 'What would a person who disagrees show me?').",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.4 Which other traps are common?",
        "source_file": "027_how-ai-works_critical-thinking_reasoning-traps.txt",
        "core_concept": "Counter correlation-as-cause by asking what else changed; counter confirmation bias by seeking the strongest opposing evidence."
      },
      "why_incorrect": {
        "A": "18% is not false precision from a rough estimate, and re-running in the same chat does not address selective evidence gathering.",
        "B": "While checking denominators is useful, the scenario specifically illustrates inferring causation from timing and seeking only supporting complaints.",
        "D": "Formatting into markdown does not fix causal inference errors or one-sided evidence selection."
      },
      "full_justification": "Option C is correct because assuming tool rollout caused the delay is correlation-as-cause and searching only for complaints is confirmation bias, countered by checking confounders and opposing evidence. Options A, B, and D misidentify the traps.",
      "category": "How AI Works"
    },
    {
      "id": 11,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "027_how-ai-works_critical-thinking_reasoning-traps.txt",
      "concept": "AI-Amplified Traps: Automation Bias & Anchoring",
      "question": "An experienced analyst notices a questionable discount total in an AI draft, but overrides her own doubt because the AI's figure looks polished—and every follow-up revision she requests remains anchored around that initial recommendation. Which two AI-amplified traps occurred, and how do you break the second one?",
      "options": {
        "A": "Automation bias and Anchoring; break Anchoring by starting a fresh chat or asking for other options before locking onto a first draft",
        "B": "Generic output and Sycophancy; break Sycophancy by pasting the questionable draft into a new project with memory enabled",
        "C": "Hallucination and Confirmation bias; break Confirmation bias by raising reasoning effort on the existing revision thread",
        "D": "Fluency as truth and Overgeneralization; break Overgeneralization by asking 'Are you sure?' inside the same conversation"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.4.4's AI-trap table defines **Automation bias** as believing a machine's answer over your own doubt, and **Anchoring** as letting the first draft shape every later change—broken by asking again in a new chat or asking for alternative options first.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.4 Traps AI makes worse",
        "source_file": "027_how-ai-works_critical-thinking_reasoning-traps.txt",
        "core_concept": "Automation bias overrides personal doubt; Anchoring locks revisions to the first draft and is broken via a fresh chat or alternative options."
      },
      "why_incorrect": {
        "B": "Overriding personal doubt in favor of a machine is Automation bias (not Generic output), and staying stuck on the first draft is Anchoring (not Sycophancy).",
        "C": "Raising effort in the same thread keeps the initial draft inside the context window, reinforcing Anchoring rather than breaking it.",
        "D": "Asking 'Are you sure?' in the same chat is explicitly flagged as ineffective and does not break Anchoring."
      },
      "full_justification": "Option A is correct because trusting the machine over one's own doubt is Automation bias and staying tethered to the first draft is Anchoring, broken by a fresh chat or alternative options. Options B, C, and D mislabel the traps or reinforce Anchoring.",
      "category": "How AI Works"
    },
    {
      "id": 12,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "031_how-ai-works_critical-thinking_lab.txt",
      "concept": "Using AI to Check AI: Red-Teaming, Dual Models & Strict Limits (Lab 0.4 Step 6)",
      "question": "During an independent audit, an analyst pastes Dave's unattached discount memo into fresh chats on both Claude and ChatGPT and asks for the strongest argument against it. Both models flag that paying early is not free and one month is not a year, yet neither spots the $148,500 one-time invoice. What does this reveal about using AI to check AI?",
      "options": {
        "A": "When Claude and ChatGPT agree on two objections, those objections count as verified facts without needing invoice-file checks",
        "B": "Red-teaming across two models guarantees finding every hidden anomaly even when the original CSV export is not attached",
        "C": "Cross-model agreement is not proof and unattached models miss local data gaps, so AI objections are only leads to check against the file",
        "D": "Asking 'Are you sure?' inside the original memo thread surfaces more accurate objections than red-teaming in separate fresh chats"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Lesson 0.4.4 and Lab 0.4 Step 6 emphasize three limits: (1) two models agreeing is not evidence (they learned from much of the same text and share blind spots), (2) an AI objection is a point to check, not yet a fact, and (3) without the attached `q3-invoices.csv`, neither model could spot the $148,500 invoice.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.4 Using AI to check AI & Lab 0.4 Step 6",
        "source_file": "031_how-ai-works_critical-thinking_lab.txt",
        "core_concept": "Cross-model agreement is not evidence; red-team objections are leads to verify against primary files."
      },
      "why_incorrect": {
        "A": "Lesson 0.4.4 explicitly warns that two models agreeing is not evidence because they share much of the same training data.",
        "B": "Neither model found the $148,500 invoice because neither had `q3-invoices.csv` attached.",
        "D": "Asking 'Are you sure?' in the same chat is ineffective compared to fresh-chat red-teaming and file checks."
      },
      "full_justification": "Option C is correct because red-teaming and dual-model comparison surface leads to check against primary data rather than serving as independent proof. Options A, B, and D overstate cross-model agreement or same-chat pushback.",
      "category": "How AI Works"
    },
    {
      "id": 13,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "028_how-ai-works_critical-thinking_deciding-and-explaining-why.txt",
      "concept": "Matching Evidence Depth to Reversibility & Stakes (Figure 0.4.6)",
      "question": "An AP manager faces two Friday decisions: (1) taking a $26 early-payment discount on one weekly payment run (easily stopped next week), and (2) signing a three-year vendor lock-in contract committing $400,000 in annual spend. Based on reversibility and financial stakes, how should evidence depth differ between them?",
      "options": {
        "A": "Apply full multi-source verification and executive sign-off to both, because every financial decision carries identical audit standards",
        "B": "Decide quickly on the reversible $26 run discount, while requiring full verification and decision-owner sign-off for the three-year contract",
        "C": "Verify the $26 discount first as a small-scale test, then extrapolate those verified terms directly to sign the three-year contract",
        "D": "Defer both decisions until an external audit committee reviews the underlying invoice files and signs a formal risk waiver"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Figure 0.4.6 matches checking effort to **reversibility** (how hard a mistake is to undo) and **stakes** (how much you could lose): easy to undo + small loss ($26 on one run) -> decide quickly; hard to undo + large loss (3-year $400K/yr contract) -> check fully and involve the decision owner.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.5 How much evidence is enough? (Figure 0.4.6)",
        "source_file": "028_how-ai-works_critical-thinking_deciding-and-explaining-why.txt",
        "core_concept": "Scale evidence depth to reversibility and stakes: quick decision for low-stakes reversible choices; full check and owner involvement for high-stakes irreversible ones."
      },
      "why_incorrect": {
        "A": "Lesson 0.4.2 and 0.4.5 explicitly state a checkpoint takes as long as the decision deserves—not identical effort for $26 vs. $400,000/yr.",
        "C": "Extrapolating a one-week $26 discount to a three-year irreversible contract commits the unrepresentative-sample and stakes errors.",
        "D": "Requiring an external audit committee waiver for a reversible $26 payment-run discount applies high-stakes governance where a quick decision is appropriate."
      },
      "full_justification": "Option B is correct because reversibility and stakes govern how much evidence is enough before acting. Options A, C, and D waste effort, over-extrapolate, or demand impossible certainty.",
      "category": "How AI Works"
    },
    {
      "id": 14,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "028_how-ai-works_critical-thinking_deciding-and-explaining-why.txt",
      "concept": "Second-Order Effects & Premortem Risk Testing",
      "question": "Before finalizing Brightline's early-payment recommendation, Ana asks: 'Paying early saves 2% now—what happens next to our cash balance, and what happens after that if it drops below $60,000?' She then asks the team to imagine six months later that the plan failed badly and name the likeliest cause. Which two judgment tools did Ana use?",
      "options": {
        "A": "Confirmation bias testing and anchor resetting to verify the original September invoice total",
        "B": "Process discernment and red-teaming to audit whether the AI model miscalculated the 2% discount",
        "C": "Second-order effect analysis and a premortem to uncover downstream borrowing risks before deciding",
        "D": "Letter-over-spirit evaluation and metacognition to test whether the AI understood Dave's memo"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Lesson 0.4.5 defines **second-order effects** as asking 'What happens next, and what happens after that?' (early payment -> cash drops -> Brightline borrows at 9%), and a **premortem** as imagining six months have passed and the decision went badly to identify the likeliest failure mode while you can still plan for it.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.5 Three questions & How do you test a decision? (Premortem)",
        "source_file": "028_how-ai-works_critical-thinking_deciding-and-explaining-why.txt",
        "core_concept": "Use second-order effects ('what happens after that?') and premortems ('imagine six months later it failed') before deciding."
      },
      "why_incorrect": {
        "A": "Ana is tracing downstream cash consequences and pre-failure scenarios, not resetting anchors or re-summing September invoices.",
        "B": "Process discernment audits how an AI produced an output, whereas premortems test the real-world business decision six months out.",
        "D": "Letter-over-spirit is a steerability failure in prompting, not a forward-looking cash-risk exercise."
      },
      "full_justification": "Option C is correct because tracing 'what happens after that' is second-order analysis and imagining failure six months later is a premortem. Options A, B, and D name unrelated verification concepts.",
      "category": "How AI Works"
    },
    {
      "id": 15,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "028_how-ai-works_critical-thinking_deciding-and-explaining-why.txt",
      "concept": "One-Page Decision Note Structure, Transparency & Stopping Rule (Figure 0.4.7)",
      "question": "Ana prepares a one-page decision note for Dave (Brightline's controller) summarizing her check of the discount memo. Which design choice best serves senior decision owners?",
      "options": {
        "A": "Lead with the step-by-step chat prompts used, hide minor data uncertainties to build confidence, and keep polishing until AI stops suggesting edits",
        "B": "Place the recommendation at the bottom after all raw CSV rows, omit AI disclosure unless external auditors request it, and let Dave pick the review date",
        "C": "Lead with the recommendation, attach all raw CSV logs on page 1 for transparency, and omit uncertainties until Dave requests follow-up",
        "D": "Lead with the recommendation, state sourced code-checked evidence and uncertainties openly, add an AI disclosure sentence, and stop when you judge it ready"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Figure 0.4.7 places Recommendation first on a one-page note (with Evidence + sources/recalculated numbers, Assumptions, What would change it + review date, and Decision owner; details in an appendix), states weaknesses openly (earning senior trust), adds a one-sentence AI/check disclosure (Transparency diligence), and stops when *you* decide it is ready (since AI always finds edits).",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.5 The decision note & When is the work finished? (Figure 0.4.7)",
        "source_file": "028_how-ai-works_critical-thinking_deciding-and-explaining-why.txt",
        "core_concept": "Decision note: Recommendation first, concise sourced evidence, open uncertainties, 1-sentence AI disclosure, and human stopping decision."
      },
      "why_incorrect": {
        "A": "Senior readers trust notes that state weaknesses openly, and an AI will never tell you to stop polishing—stopping is your decision.",
        "B": "The recommendation always comes first on page 1, and Transparency diligence requires disclosing what AI drafted and what you checked.",
        "C": "Raw CSV logs belong in an appendix rather than crowding page 1, and senior readers trust notes that state uncertainties openly upfront."
      },
      "full_justification": "Option D is correct because it follows Figure 0.4.7's senior-first structure, transparent uncertainty and AI disclosure, and human stopping ownership. Options A, B, and C invert structure, hide weaknesses, or wait for AI to stop.",
      "category": "How AI Works"
    },
    {
      "id": 16,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "029_how-ai-works_critical-thinking_delegate-not-surrender.txt",
      "concept": "Three Stages: Offloading vs. Deferral vs. Cognitive Surrender (Figure 0.4.8)",
      "question": "During a workflow review, Dave was about to forward an AI discount memo without checking it—though if asked, he could still have named the vendor terms, September invoices, and borrowing cost as what needed checking. Meanwhile, a new clerk approves AI tax memos without checking and cannot name a single thing she would verify. Which stages describe Dave and the clerk?",
      "options": {
        "A": "Dave is in Offloading because he still knows what to check, while the clerk is in Deferral because she skipped verification",
        "B": "Dave is in Deferral because he could name checks but skipped them, while the clerk is in Surrender because she cannot say what to check",
        "C": "Both Dave and the clerk are in Cognitive Surrender because neither actually verified the memo before acting on it",
        "D": "Dave is in Cognitive Surrender because he nearly forwarded an unverified memo, while the clerk is in Offloading due to delegation"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Lesson 0.4.6 (Addy Osmani / Figure 0.4.8) defines the exact test: **Offloading** = AI does the work and you check it ('I check'); **Deferral** = you could name a check, but you do not do it (Dave before Ana stepped in); **Surrender** = you can no longer even say what you would check (the clerk).",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.6 The three stages (Figure 0.4.8)",
        "source_file": "029_how-ai-works_critical-thinking_delegate-not-surrender.txt",
        "core_concept": "Offloading = check done; Deferral = could name checks but skip them; Surrender = can no longer say what to check."
      },
      "why_incorrect": {
        "A": "Offloading requires actually performing the check ('I check'), not merely knowing what could be checked.",
        "C": "Lesson 0.4.6 explicitly distinguishes Dave (Deferral: could name the checks, didn't do them) from Surrender (cannot name checks).",
        "D": "Offloading is the goal where you still check the conclusion—approving blindly without knowing what to check is Surrender."
      },
      "full_justification": "Option B is correct because it applies Figure 0.4.8's exact test distinguishing Deferral (Dave) from Cognitive Surrender (the clerk). Options A, C, and D blur or swap these three stages.",
      "category": "How AI Works"
    },
    {
      "id": 17,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "029_how-ai-works_critical-thinking_delegate-not-surrender.txt",
      "concept": "2026 Empirical Studies: Shaw & Nave + Anthropic Coding RCT (Figure 0.4.9)",
      "question": "A training lead cites two 2026 studies when designing an AI onboarding program: Shaw & Nave's 1,400-person reasoning experiments and Anthropic's 52-engineer coding trial. Which finding from those studies should shape how the onboarding program uses AI?",
      "options": {
        "A": "People using a wrong chatbot still outperformed working alone, and engineers who let AI write all code scored highest on the post-quiz",
        "B": "Immediate feedback eliminated wrong-advice errors completely, while AI-assisted engineers scored identically to self-coding peers",
        "C": "Wrong chatbot advice dropped accuracy below working alone (31% vs. 46%), and engineers who asked AI for explanations outscored passive delegators",
        "D": "Both studies proved that multi-year AI reliance causes permanent skill atrophy, so trainees must complete identical tasks manually before using AI"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Figure 0.4.9 shows Shaw & Nave's participants with a wrong chatbot scored **31%** vs. **46%** working alone (following wrong advice ~80% of the time, though immediate feedback/incentives doubled rejection from 20% to 42%); and Anthropic's 52-engineer RCT found AI users averaged **50%** vs. **67%** coding alone, *with* learners who asked AI for explanations scoring much higher than those who let AI do the whole task.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.6 What does the research show so far? (Figure 0.4.9)",
        "source_file": "029_how-ai-works_critical-thinking_delegate-not-surrender.txt",
        "core_concept": "Wrong chatbot advice drops accuracy below solo work (31% vs 46%); active explanation-seeking beats passive full-task delegation."
      },
      "why_incorrect": {
        "A": "People with a wrong chatbot scored *worse* than solo participants (31% vs. 46%), and passive AI delegators scored lower than explanation-seekers.",
        "B": "Immediate feedback roughly doubled rejection of wrong advice (from 20% to 42%) rather than eliminating errors completely, and solo coders outscored the AI average (67% vs. 50%).",
        "D": "Lesson 0.4.6 explicitly notes neither study followed people for years (so long-term skill loss is a risk, not yet a measured fact) and concludes 'Using AI less is not the answer.'"
      },
      "full_justification": "Option C is correct because it accurately reports both the 31% vs. 46% solo-baseline drop with wrong AI advice and the advantage of active explanation-seeking over passive delegation. Options A, B, and D invert or overstate the empirical findings.",
      "category": "How AI Works"
    },
    {
      "id": 18,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "029_how-ai-works_critical-thinking_delegate-not-surrender.txt",
      "concept": "Evidence-First Reading & Anti-Surrender Team Habits",
      "question": "To keep judgment sharp across an AP team that uses AI daily, which combination of reading order, estimation habit, and team metric best prevents cognitive surrender?",
      "options": {
        "A": "Read the AI's executive summary before inspecting raw files, calculate exact totals first, and reward teams purely on ticket turnaround speed",
        "B": "Inspect raw files, numbers, and logs before reading summaries; estimate before calculating; and measure what checks caught alongside speed",
        "C": "Define what 'checked' means after seeing the AI's confidence level, and ban AI on small choices like hotel comparisons to preserve skill",
        "D": "Ask the AI to summarize its own logs first, skip solo estimation to avoid anchoring, and track total prompt volume per analyst"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Lesson 0.4.6 prescribes: (1) read what AI actually produced (file, number, test result, log) *before* its summary (summaries sound more successful than evidence), (2) estimate before calculating ('about 40 invoices' before counting 43) and think first, and (3) count checking—what was checked and what it caught—in team metrics so speed-only incentives don't kill checkpoints.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.6 Keeping your judgment (How to read reports & Habits)",
        "source_file": "029_how-ai-works_critical-thinking_delegate-not-surrender.txt",
        "core_concept": "Read raw outputs/logs before summaries, estimate before calculating, and measure what checks caught in team metrics."
      },
      "why_incorrect": {
        "A": "Reading summaries first anchors you on optimistic framing, and speed-only metrics cause teams to skip checkpoints first.",
        "C": "You must decide what 'checked' means *before* work starts, and small low-cost choices (like three similar hotels) are exactly what you *should* hand to AI.",
        "D": "Tracking prompt volume ignores verification quality, and solo estimation is a core habit for catching wild calculation errors."
      },
      "full_justification": "Option B is correct because evidence-first reading, pre-calculation estimation, and measuring verification outcomes prevent cognitive surrender. Options A, C, and D encourage summary-first bias or speed-only shortcuts.",
      "category": "How AI Works"
    },
    {
      "id": 19,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "030_how-ai-works_critical-thinking_both-ai-vendors.txt",
      "concept": "Vendor Verification Features: Claude vs. ChatGPT (Incognito vs. Temporary Unpersonalized)",
      "question": "An analyst wants to test a sensitive financial claim in a completely memory-free, unpersonalized chat across both Claude and ChatGPT, and inspect each platform's reasoning and sources. Which comparison accurately reflects current verified vendor behavior?",
      "options": {
        "A": "Claude's incognito chat still reads saved account memory unless paused in Settings, while ChatGPT displays thinking traces on Deep Research",
        "B": "ChatGPT lets you switch a Temporary chat to Unpersonalized mid-thread, while Claude requires a paid plan to turn on Web search",
        "C": "Both Claude Projects and ChatGPT Projects search large multi-file libraries on Free plans, and both guarantee visible chain-of-thought",
        "D": "Claude uses a ghost-icon incognito chat (no memory) and Thinking summaries, while ChatGPT needs Temporary Unpersonalized set before message 1"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Lesson 0.4.7 documents: on Claude, an **incognito chat** (ghost icon outside a project) disables memory and Thinking summaries sit above replies; on ChatGPT, a **Personalized** temporary chat still uses saved memories/custom instructions, so you must select **Temporary > Unpersonalized** *before* your first message (it cannot be changed afterward), and OpenAI docs don't state whether ChatGPT shows reasoning on Deep research.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.7 Claude vs. ChatGPT verification features",
        "source_file": "030_how-ai-works_critical-thinking_both-ai-vendors.txt",
        "core_concept": "Claude incognito (ghost icon) excludes memory; ChatGPT Temporary must be set to Unpersonalized before the first message."
      },
      "why_incorrect": {
        "A": "Claude's incognito chat already excludes memory, whereas OpenAI's cited docs do not say whether ChatGPT shows reasoning in Deep research.",
        "B": "You cannot change Personalized/Unpersonalized after a ChatGPT Temporary chat starts, and Claude's web search is available without requiring a multi-file paid Project.",
        "C": "Multi-file RAG Projects in Claude require a paid plan (Free users attach files directly to chats), and ChatGPT does not guarantee visible reasoning."
      },
      "full_justification": "Option D is correct because it accurately captures Claude's ghost-icon incognito/Thinking UI and ChatGPT's pre-message Unpersonalized Temporary rule. Options A, B, and C misstate memory isolation, mid-thread toggles, or Free-plan Project RAG.",
      "category": "How AI Works"
    },
    {
      "id": 20,
      "chapter": "How AI Works",
      "chapterId": 16,
      "section": "Critical Thinking and Judgment in the AI Era",
      "sourceFile": "030_how-ai-works_critical-thinking_both-ai-vendors.txt",
      "concept": "Open-Source Second Opinions (Ollama Local vs. Cloud Privacy & Accuracy Limits)",
      "question": "A controller installs Ollama on her laptop to get a second opinion on a confidential vendor memo without sending prompts to external servers. Which operational constraint must she verify at setup and when comparing the local model's answer to Claude or ChatGPT?",
      "options": {
        "A": "Select a local model rather than Ollama's cloud models so prompts stay private, and treat disagreements as leads to check against the source file",
        "B": "Any model launched inside the Ollama desktop app runs offline automatically, and local models serve as the final judge when cloud models disagree",
        "C": "Ollama's cloud models keep prompts strictly on-device when signed in, whereas small local models eliminate hallucinations through deterministic weights",
        "D": "Running a local model via 'ollama run gemma4:e2b' isolates prompts on-device, and its agreement with Claude confirms the memo without checking source CSVs"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.4.7's Open Source tab warns two critical things about Ollama: (1) prompts stay private *only* when running a **local model** (Ollama also offers **cloud models** that send prompts to its servers), and (2) small local models make *more* mistakes, so use them as a **second opinion**, never as the final judge—check disagreements against the original file.",
      "source_reference": {
        "chapter": "Part 0 (0.4): Critical Thinking and Judgment in the AI Era",
        "sub_section": "0.4.7 Open source (Ollama local vs. cloud)",
        "source_file": "030_how-ai-works_critical-thinking_both-ai-vendors.txt",
        "core_concept": "Verify local-only execution in Ollama (avoiding cloud models for privacy) and treat small local models as second opinions, not final judges."
      },
      "why_incorrect": {
        "B": "Ollama also offers cloud models that send prompts to servers, and small local models make more mistakes so they are never the final judge.",
        "C": "Ollama cloud models send prompts to external servers, and small local models actually make *more* mistakes rather than eliminating hallucinations.",
        "D": "Even when a local Ollama model agrees with Claude, small local models make more mistakes and never replace checking against the original source CSV."
      },
      "full_justification": "Option A is correct because local privacy requires avoiding Ollama's cloud option and small local models serve only as second opinions verified against primary files. Options B, C, and D confuse local vs. cloud routing or overstate local-model accuracy.",
      "category": "How AI Works"
    }
  ]
};
