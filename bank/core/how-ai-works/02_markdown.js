// Part 0. How AI Works — Chapter 0.2: Markdown: The Language AI Reads and Writes (Hardened Distractors)
// Panaversity Certified Associate Foundations (PCAO-F V2) & CCAO-F
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA["02_markdown"] = {
  "sectionId": "02_markdown",
  "chapterId": 14,
  "chapterTitle": "How AI Works",
  "title": "Markdown: The Language AI Reads and Writes",
  "totalQuestions": 12,
  "questions": [
    {
      "id": 1,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "010_how-ai-works_markdown_overview.txt",
      "concept": "Plain-Text Rendering Trap & Raw Markdown Marks",
      "question": "At 4:40 p.m. on Friday, an AP clerk copies a neat AI-generated payment table of six invoices ($14,439.10 total) and pastes it into Brightline's accounting note box. At 4:52 p.m., Dave opens the run and sees raw '##' headings, '|' bars, and '**' stars, delaying payment until Monday. Why did this happen, and what prevents it?",
      "options": {
        "A": "Export the reply as a rich-text snippet so the accounting field strips raw syntax markers while preserving tabular column spacing",
        "B": "The accounting note box accepts plain text only and displayed the raw markdown marks, so ask the AI for plain text with no markdown",
        "C": "Request the table inside a fenced code block so the accounting system isolates the pipe characters and renders aligned columns",
        "D": "Disable the Headers & Lists formatting toggle in app settings so the model outputs clean visual columns without pipe delimiters"
      },
      "correct": "B",
      "explanation": "Option B succeeds because every AI reply is plain text containing markdown marks (`##`, `|`, `**`) that the chat app renders visually. A plain-text note box displays those raw marks instead of formatting them, so for a plain-text box you must explicitly ask for plain text with no markdown.",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "Chapter 0.2 Overview & 0.2.2 What do you get when you copy a reply?",
        "source_file": "010_how-ai-works_markdown_overview.txt",
        "core_concept": "Plain-text form boxes show raw markdown marks; request plain text with no markdown for plain-text targets."
      },
      "why_incorrect": {
        "A": "Rich-text exports still carry formatting markup or collapse table alignment inside a plain-text field—plain text without markdown is required.",
        "C": "A fenced code block still contains raw markdown marks (`|`, `#`, `**`) and does not cause a plain-text box to render formatted columns.",
        "D": "Turning down markdown density in app settings does not guarantee plain-text tabular alignment without explicitly requesting plain text with no markdown."
      },
      "full_justification": "Option B is correct because plain-text input fields display raw markdown syntax literally, requiring an explicit plain-text output without markdown marks. Options A, C, and D rely on clipboard workarounds, code blocks, or general formatting toggles.",
      "category": "How AI Works"
    },
    {
      "id": 2,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "011_how-ai-works_markdown_markdown-going-in.txt",
      "concept": "Markdown Going In: Preventing Structural Guessing (Figure 0.2.2)",
      "question": "An analyst pastes five unformatted sentences of mixed AP rules, manager opinions, and unresolved currency questions as one continuous paragraph into a chat. Why does formatting those notes with markdown headings and bullet lists before sending improve the model's accuracy?",
      "options": {
        "A": "Markdown headings trigger a structured-input mode in the app that separates policy constraints from commentary before the model sees them",
        "B": "Wrapping notes under bullet lists reduces punctuation ambiguity by compressing repeated policy phrases into fewer context-window tokens",
        "C": "Explicit headings and lists enter the window as tokens showing which line is which, stopping the model from guessing structure",
        "D": "Headings and list markers receive higher positional attention priority than plain prose, ensuring policy rules override informal notes"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Figure 0.2.2 shows an unformatted paragraph forces the model to guess which line is a rule versus a remark from training. Headings (`##`), lists (`-`), and labels reach the model as tokens in the context window, making the document's structure explicit.",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "0.2.1 Why give the AI your notes in a clear shape? (Figure 0.2.2)",
        "source_file": "011_how-ai-works_markdown_markdown-going-in.txt",
        "core_concept": "Marks enter the context window as tokens so the model reads the structure directly instead of guessing it from training."
      },
      "why_incorrect": {
        "A": "The app does not pre-parse markdown into separate policy vs. commentary channels; the marks themselves enter the context window as tokens.",
        "B": "Markdown marks add a small number of structural tokens rather than compressing repeated phrases into fewer tokens.",
        "D": "Markdown marks do not grant automatic attention-weight overrides; they simply label which line belongs under Rules, Remarks, or Open questions."
      },
      "full_justification": "Option C is correct because explicit structural marks enter the window as tokens and prevent the model from guessing which lines are rules, remarks, or open questions. Options A, B, and D invent app pre-parsers, token compression, or positional attention overrides.",
      "category": "How AI Works"
    },
    {
      "id": 3,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "011_how-ai-works_markdown_markdown-going-in.txt",
      "concept": "Choosing Input Shapes & Code-Block Quoting Boundaries",
      "question": "When preparing a prompt that includes both a word-for-word supplier contract clause and a table of six invoices with amounts, which input formatting choice best prevents the model from confusing the quoted clause with your own instructions?",
      "options": {
        "A": "Place the verbatim contract clause inside a code block and structure the paired invoice records as a markdown table",
        "B": "Wrap the verbatim contract clause in quotation marks inside a bulleted list and list each invoice as a comma-separated line",
        "C": "Format the contract clause under a Rules heading in bold italics and group the six invoices into a numbered summary paragraph",
        "D": "Indent the contract clause as a nested blockquote and format the six invoices as a numbered checklist with bold totals"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.2.1's shape table specifies placing word-for-word quotes inside a code block (so the model clearly sees where the quote ends and your request begins) and using a table when paired facts (like each invoice and its amount) belong in rows and columns.",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "0.2.1 The shapes you can ask for",
        "source_file": "011_how-ai-works_markdown_markdown-going-in.txt",
        "core_concept": "Use a code block for word-for-word quotes to separate quote from request, and a table for paired invoice/amount facts."
      },
      "why_incorrect": {
        "B": "Quotation marks inside prose or bullets blur boundaries compared to a fenced code block, and comma-separated lines lack clear column alignment.",
        "C": "Putting a quote under a Rules heading mixes quoted source text with active instructions, and a paragraph hides paired invoice-amount rows.",
        "D": "Blockquotes inside prose do not isolate quote boundaries as cleanly as a fenced code block, and checklists lack paired invoice-amount columns."
      },
      "full_justification": "Option A is correct because code blocks isolate verbatim quotes from prompt instructions while tables cleanly pair each invoice with its amount. Options B, C, and D weaken boundary separation or column alignment.",
      "category": "How AI Works"
    },
    {
      "id": 4,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "011_how-ai-works_markdown_markdown-going-in.txt",
      "concept": "Neat Is Not Checked & Open Questions Discipline",
      "question": "After organizing Brightline's raw AP notes under 'Rules', 'Remarks', and 'Open questions', an analyst sees a clean bullet under Rules: 'Confirm new vendor bank details by replying to their email.' Why is this neat bullet point more dangerous than the original messy paragraph until checked against AP policy v3?",
      "options": {
        "A": "Headings and bulleted lists lock the chat into strict formatting mode, causing the model to skip cross-checking attached PDFs",
        "B": "Tidying notes into a structured Rules list causes the app to index those bullets into project memory before human review",
        "C": "Putting an unverified instruction under a Rules heading overrides conflicting lines in an attached PDF due to prompt recency",
        "D": "The model follows a wrong rule in a neat bullet just as surely as a right one, while tidy formatting makes it look verified"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Lesson 0.2.1 warns 'Neat is not checked': markdown marks show which line is which, not whether a line is true. A wrong rule (the opposite of policy 5.1, which requires calling the vendor back on the number already in the vendor record) looks even more authoritative in a neat bullet and will be followed just as reliably.",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "0.2.1 Neat is not checked & 0.2.3 One morning with the notes",
        "source_file": "011_how-ai-works_markdown_markdown-going-in.txt",
        "core_concept": "A neat page is only as right as its lines; formatting creates visual authority without checking truth."
      },
      "why_incorrect": {
        "A": "Markdown headings do not block the model from reading or cross-checking attached policy PDFs.",
        "B": "Formatting notes in a chat does not automatically index them into project memory.",
        "C": "When the approved policy PDF is attached and checked against the notes, the policy corrects the notes—a Rules heading does not override an attached policy."
      },
      "full_justification": "Option D is correct because tidy markdown gives false visual authority to wrong rules, which the model follows as strictly as accurate ones until verified against policy. Options A, B, and C invent PDF skipping, auto-indexing, or recency overrides.",
      "category": "How AI Works"
    },
    {
      "id": 5,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "012_how-ai-works_markdown_what-comes-back.txt",
      "concept": "Interactive Visuals vs. Checkable Markdown Pages",
      "question": "A manager asks an AI app to analyze monthly expense variances, and the app renders an interactive chart with clickable filter buttons inside the reply. When the manager wants to audit every number line by line and pass the result to another AI workflow, what limitation does this reply have and how should she fix it?",
      "options": {
        "A": "App-built charts and interactive buttons cannot be audited line by line or passed to another AI, so ask for a markdown page in one code block",
        "B": "Interactive charts embed dynamic JavaScript state that only renders on the original device, so export the chat thread as a PDF for auditing",
        "C": "Clickable UI components summarize only rounded chart values, so ask the app to open the chart in a spreadsheet preview for verification",
        "D": "Visual replies store their underlying table inside app session memory, so copy the reply using the standard Copy button to extract raw values"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.2.2 explains that charts, diagrams, and clickable buttons (Intelligent UI / Custom Visuals) are built by the app rather than existing as a text page you can check line by line or pass to another AI. Asking for 'a markdown page, in one code block' gives a clean, auditable text record.",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "0.2.2 Is every reply text with marks?",
        "source_file": "012_how-ai-works_markdown_what-comes-back.txt",
        "core_concept": "App-built charts and interactive pieces cannot be line-checked or passed to another AI; request a markdown page in one code block."
      },
      "why_incorrect": {
        "B": "Exporting a PDF does not produce a compact, plain-text markdown page suitable for passing cleanly into another AI.",
        "C": "The core limitation is that interactive visuals are not a checkable text page, and spreadsheet previews do not provide a reusable markdown document.",
        "D": "The standard Copy button does not reliably extract an app-rendered visual widget into clean markdown text; requesting a markdown page in one code block does."
      },
      "full_justification": "Option A is correct because app-rendered interactive UI elements are not line-auditable text, requiring an explicit request for a markdown page in one code block. Options B, C, and D rely on PDF exports, spreadsheet previews, or the Copy button.",
      "category": "How AI Works"
    },
    {
      "id": 6,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "012_how-ai-works_markdown_what-comes-back.txt",
      "concept": "Output Format Selection by Next Reader",
      "question": "A controller needs Brightline's reconciled invoice dataset in three downstream destinations: (1) an Excel spreadsheet for pivot analysis, (2) a formal packet for external auditors to sign and archive, and (3) a reference file for another AI chat. Which output format combination matches each reader?",
      "options": {
        "A": "Ask for a markdown table for Excel import, a styled web page for external auditors to print, and a Word document for the next AI",
        "B": "Ask for an HTML table for Excel import, a PDF document for auditors to sign, and a comma-separated CSV file for the next AI",
        "C": "Ask for a CSV table for Excel, a Word or PDF document for signing and filing, and a markdown page for the next AI",
        "D": "Ask for a CSV table for Excel import, a raw markdown file for auditors to sign, and an HTML web page for the next AI"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Lesson 0.2.2's reader-format table maps: Spreadsheet → CSV (plain text, one row per record, commas between values); Person signing/filing → Word or PDF (prints and files consistently); Another AI → Markdown page (preserves shape as plain text without layout markup bloat).",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "0.2.2 Which shape should you ask for?",
        "source_file": "012_how-ai-works_markdown_what-comes-back.txt",
        "core_concept": "Choose output format by next reader: Markdown for AI, Word/PDF for signing/filing, CSV for spreadsheets, Web page for screen reading."
      },
      "why_incorrect": {
        "A": "Word layout markup adds token bloat for an AI without adding facts, and Excel expects CSV rather than raw markdown tables.",
        "B": "Excel expects CSV rather than HTML tables, and another AI works best from markdown rather than raw comma-separated values when reading rules and headings.",
        "D": "Auditors sign and file Word or PDF documents rather than raw `.md` files, and HTML pages add layout bloat to an AI's context window."
      },
      "full_justification": "Option C is correct because each format is matched to its downstream consumer's exact requirements. Options A, B, and D mismatch formats across spreadsheets, sign-off documents, and AI context windows.",
      "category": "How AI Works"
    },
    {
      "id": 7,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "012_how-ai-works_markdown_what-comes-back.txt",
      "concept": "Why Markdown Beats Word/HTML for Downstream AI Context",
      "question": "During a compliance workflow, an analyst wants to attach Brightline's checked AP rules to a fresh AI chat so the model can answer compliance questions accurately. Why is keeping and attaching 'brightline-ap-notes.md' superior to attaching a styled Word document or HTML web page containing the exact same wording?",
      "options": {
        "A": "Word and HTML files often trigger OCR fallback parsing during upload, which risks misreading currency digits and policy line numbers",
        "B": "Word and HTML files carry extra layout markup that consumes context-window tokens while adding zero facts, whereas markdown stays compact",
        "C": "Markdown files receive higher system-prompt trust priority when attached to a new chat, whereas Word files are treated as unverified notes",
        "D": "Word and HTML documents strip out heading hierarchy when flattened into plain text by the app, forcing the model to guess section boundaries"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Lesson 0.2.2 explicitly notes that a web page or Word file holds layout markup as well as words—which to an AI is extra text that takes up room in the context window and adds no fact—whereas markdown preserves the exact structure in compact plain text.",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "0.2.2 Which shape should you ask for?",
        "source_file": "012_how-ai-works_markdown_what-comes-back.txt",
        "core_concept": "Layout in Word or HTML files wastes context window tokens without adding facts; markdown keeps structure in compact plain text."
      },
      "why_incorrect": {
        "A": "Digital Word and HTML files contain text rather than scanned images; the drawback is layout-markup token bloat, not OCR digit errors.",
        "C": "Attachment file format does not grant system-prompt trust priority; both files enter as context-window text.",
        "D": "HTML and Word retain layout tags when passed as raw source; the problem is that all those layout tags waste context-window tokens."
      },
      "full_justification": "Option B is correct because markdown communicates structure cleanly without wasting context-window capacity on layout markup. Options A, C, and D misattribute OCR fallback, trust priority, or stripped hierarchies.",
      "category": "How AI Works"
    },
    {
      "id": 8,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "012_how-ai-works_markdown_what-comes-back.txt",
      "concept": "Single Source of Truth: Change the Page, Never a Copy (Figure 0.2.3)",
      "question": "Brightline keeps 'brightline-ap-notes.md' as its master notes file and generates a Word PDF for Dave, a web page for the AP team, and a CSV summary. Two weeks later, Dave updates a payment rule directly inside the Word file. What operational failure does this create in a single-source workflow?",
      "options": {
        "A": "Updating the Word document breaks the export link to the web page, causing the browser version to display stale cached headings",
        "B": "The Word file preserves rich formatting tags that conflict with the original markdown file if both documents are later attached to the same chat",
        "C": "Manual edits in Word alter the document's section numbering, which prevents the AI from matching policy citations back to the CSV table",
        "D": "Only the Word file reflects the new rule while the master markdown page, web page, and CSV still carry the old rule"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Figure 0.2.3 establishes 'One page, many copies: change the page, never a copy.' Derived Word, PDF, web, and CSV files are one-way exports—fixing a rule in the Word file leaves the master `.md` file and every other copy out of sync with the old rule.",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "0.2.2 When a fact changes, which file do you change? (Figure 0.2.3)",
        "source_file": "012_how-ai-works_markdown_what-comes-back.txt",
        "core_concept": "Always update the master markdown page and regenerate every derived copy; never patch a derived copy by hand."
      },
      "why_incorrect": {
        "A": "There is no live export link between the local Word file and the web page; they are independent static copies.",
        "B": "The failure is version drift across copies—not a formatting-tag conflict when attaching two files.",
        "C": "The issue is that the master markdown page, web page, and CSV still hold the outdated rule, not a citation-numbering mismatch."
      },
      "full_justification": "Option D is correct because patching a derived copy breaks single-source synchronization across all other outputs. Options A, B, and C invent live export links, formatting conflicts, or numbering mismatches.",
      "category": "How AI Works"
    },
    {
      "id": 9,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "013_how-ai-works_markdown_one-short-specification.txt",
      "concept": "Short Specifications for Auditable Copy Verification",
      "question": "At 9:14 a.m., an analyst hands 'brightline-ap-notes.md' to an AI with the vague prompt 'make a clean web page for Dave to share, and make it look good.' The resulting web page looks polished on a phone but silently drops the 'Open questions' section on Canadian-dollar invoices. What change prevents and catches this?",
      "options": {
        "A": "Replace the vague prompt with a short markdown specification listing each required line so missing items fail a one-minute check",
        "B": "Ask the AI to double-check its generated web page against 'brightline-ap-notes.md' before rendering the final mobile layout",
        "C": "Attach the original 40-page AP policy PDF alongside 'brightline-ap-notes.md' so the model cross-checks every section before omitting anything",
        "D": "Request the web page inside a fenced HTML code block with inline comments summarizing every section from the source notes"
      },
      "correct": "A",
      "explanation": "Option A succeeds because Lesson 0.2.3 defines a short specification: a brief markdown checklist where each line names one concrete requirement the copy must keep (e.g., '- The open questions, under their own heading', '- No remarks', '- Nothing that is not on the page'). Vague requests like 'make it look good' cannot be audited.",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "0.2.3 A request the copy can be checked against",
        "source_file": "013_how-ai-works_markdown_one-short-specification.txt",
        "core_concept": "Use a short markdown specification with one testable requirement per line so any dropped item is caught immediately."
      },
      "why_incorrect": {
        "B": "Models have no internal truth-checker; asking the AI to self-check without a concrete line-by-line specification still lets dropped sections slip through.",
        "C": "Adding the 40-page policy PDF bloats the context window when the checked `.md` page already holds the curated rules and open questions.",
        "D": "Requesting an HTML code block with comments changes the output wrapper, not the absence of an auditable requirement checklist."
      },
      "full_justification": "Option A is correct because a short line-by-line markdown specification turns copy review into an objective checklist. Options B, C, and D rely on AI self-checking, context bloat, or HTML comments.",
      "category": "How AI Works"
    },
    {
      "id": 10,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "014_how-ai-works_markdown_both-ai-vendors.txt",
      "concept": "Code-Block Extraction vs. Copy Button & Plain-Text .md Saving",
      "question": "A Windows user clicks the standard Copy button under a chat reply to archive a checked markdown page in Notepad, while a Mac user pastes into TextEdit without changing formats. Why should practitioners extract from a single code block and adjust Notepad/TextEdit save settings?",
      "options": {
        "A": "Standard Copy buttons flatten nested bullet lists into single spaces, while Notepad and TextEdit strip heading hashes unless UTF-8 is enabled",
        "B": "The Copy button omits table alignment pipes for rich-text compatibility, while Windows and Mac editors convert markdown into HTML previews on save",
        "C": "Code blocks preserve hidden metadata tags for AI parsers, whereas Notepad and TextEdit save files with line breaks that break markdown headings",
        "D": "Vendor docs do not guarantee Copy button output, and editors may save '.txt' or rich text unless set to plain-text '.md'"
      },
      "correct": "D",
      "explanation": "Option D succeeds because Lesson 0.2.4 notes that as of November 2026 neither vendor's help pages specify whether the Copy button copies the rendered page, raw marks, or plain text. Asking for the page inside one code block guarantees exact raw marks, and saving requires choosing 'All files' + `.md` in Notepad or `Format > Make Plain Text` in TextEdit.",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "0.2.4 How to keep a page as a file in your app",
        "source_file": "014_how-ai-works_markdown_both-ai-vendors.txt",
        "core_concept": "Use a code block for guaranteed raw marks, and use plain-text '.md' save settings in Notepad ('All files') and TextEdit ('Make Plain Text')."
      },
      "why_incorrect": {
        "A": "The issue with the Copy button is undocumented clipboard behavior across destinations, and Notepad/TextEdit risk saving `.txt` or rich text—not UTF-8 hash stripping.",
        "B": "Lab 0.2 actually observed that the Copy button did include `|` pipes when pasted into Notepad, and plain-text editors do not convert files into HTML previews on save.",
        "C": "Code blocks contain plain text with marks—no hidden AI metadata tags—and standard line breaks do not break markdown headings."
      },
      "full_justification": "Option D is correct because code blocks guarantee raw markdown extraction and plain-text save settings prevent `.txt` or rich-text corruption. Options A, B, and C misstate clipboard mechanics and editor file formats.",
      "category": "How AI Works"
    },
    {
      "id": 11,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "014_how-ai-works_markdown_both-ai-vendors.txt",
      "concept": "Vendor Formatting Controls, Claude Docs & Artifact Differences",
      "question": "A practitioner works across both Claude and ChatGPT to build reusable markdown documents and HTML previews. Which statement accurately compares how the two platforms handle formatting controls, editable pages, and web-page outputs?",
      "options": {
        "A": "ChatGPT saves web previews in the Artifacts tab, while Claude adjusts markdown density via Personalization > Characteristics > Headers & Lists",
        "B": "Claude exports '.md' files only through the Artifacts tab on paid plans, while ChatGPT uses '/docs' to generate editable writing blocks",
        "C": "Claude offers '/docs' (with .md export) and the Artifacts tab for web pages, while ChatGPT uses Headers & Lists settings and code-block HTML previews",
        "D": "Claude renders HTML pages inside a fenced code block with a Preview toggle, while ChatGPT stores editable markdown pages via '/docs'"
      },
      "correct": "C",
      "explanation": "Option C succeeds because Lesson 0.2.4 documents that Claude provides `/docs` (on every plan, exporting to `.md`, Word, PDF, or Google Docs) and opens web pages in the Artifacts tab (with user preferences for formatting), while ChatGPT uses `Personalization > Characteristics > Headers & Lists` ('Use more/less markdown') and shows HTML pages in a code block with Preview.",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "0.2.4 Claude vs. ChatGPT tabs & What changes a step",
        "source_file": "014_how-ai-works_markdown_both-ai-vendors.txt",
        "core_concept": "Claude uses /docs and Artifacts; ChatGPT uses Headers & Lists characteristics and code-block HTML with Preview."
      },
      "why_incorrect": {
        "A": "This reverses the two vendors: Artifacts belong to Claude, and Headers & Lists belongs to ChatGPT.",
        "B": "Claude Docs (`/docs`) are available on every plan (including Free), and `/docs` belongs to Claude rather than ChatGPT.",
        "D": "Fenced HTML code blocks with Preview belong to ChatGPT, whereas '/docs' is Claude's editable page feature."
      },
      "full_justification": "Option C is correct because it accurately maps `/docs` + Artifacts to Claude and `Headers & Lists` + HTML code-block previews to ChatGPT. Options A, B, and D swap vendor features or misstate visual-saving behavior.",
      "category": "How AI Works"
    },
    {
      "id": 12,
      "chapter": "How AI Works",
      "chapterId": 14,
      "section": "Markdown: The Language AI Reads and Writes",
      "sourceFile": "015_how-ai-works_markdown_lab.txt",
      "concept": "Lab 0.2 Policy Line Verification & Free-Plan Upload Limits",
      "question": "An analyst attaches an approved AP policy PDF—where clause 4.1 requires controller approval for 'Invoices over $5,000.00' and clause 4.3 specifies a 'weekly' payment run with no weekday named—to check markdown notes that paraphrased 'Payments over $5,000' and listed 'Friday' as a rule. On ChatGPT's Free plan, she also hits a file-upload block on her fourth upload. How should she handle both issues?",
      "options": {
        "A": "Keep 'Payments over $5,000' as equivalent, leave 'Friday' under Rules based on line 4.3, and open a new ChatGPT chat to reset file uploads",
        "B": "Restore exact policy 4.1 wording ('Invoices over $5,000.00'), move 'Friday' to Open questions, and continue on Claude or wait for reset",
        "C": "Update line 4.3 in the notes to specify Friday for clarity, keep 'Payments' for readability, and bundle remaining files into a ZIP upload",
        "D": "Quote line 4.3 beside Friday under Rules to document the assumption, and disable Headers & Lists formatting to conserve daily attachment quota"
      },
      "correct": "B",
      "explanation": "Option B succeeds because Lab 0.2 (Steps 5–8 and Troubleshooting) requires replacing paraphrases with exact policy wording (`Invoices over $5,000.00` + `(policy 4.1)`), moving unsettled details like `Friday` (since line 4.3 only says 'weekly') to `Open questions`, and recognizing ChatGPT Free's 3-file-upload/day cap (continue on Claude or wait for reset).",
      "source_reference": {
        "chapter": "Part 0 (0.2): Markdown: The Language AI Reads and Writes",
        "sub_section": "Lab 0.2 Steps 5, 6 & If something goes wrong",
        "source_file": "015_how-ai-works_markdown_lab.txt",
        "core_concept": "Preserve exact policy wording with citations, move unsupported details to Open questions, and respect ChatGPT Free's 3-upload daily cap."
      },
      "why_incorrect": {
        "A": "'Payments' differs from 'Invoices' in policy 4.1, 'Friday' is unsupported by line 4.3, and ChatGPT Free's 3-upload limit is per day, not per thread.",
        "C": "Never invent an unapproved day inside a cited policy rule or keep paraphrased wording that alters 'Invoices' to 'Payments'.",
        "D": "Attaching `(policy 4.3)` to an unsupported 'Friday' claim gives false authority, and formatting settings do not conserve daily file-upload quotas."
      },
      "full_justification": "Option B is correct because exact policy wording, isolating unsupported facts under Open questions, and switching to Claude or waiting for the 3-upload daily reset follow Lab 0.2's verified workflow. Options A, C, and D introduce policy drift or misstate upload limits.",
      "category": "How AI Works"
    }
  ]
};
