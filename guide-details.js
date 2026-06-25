window.DEFAULT_TASK_GUIDES = {
  "p1-t1": {
    outcome: "You can explain the core AI terms confidently to a developer, product manager, or senior stakeholder.",
    steps: [
      "Create a note titled AI Glossary.",
      "Write simple definitions for LLM, token, context window, prompt, embedding, RAG, tool calling, agent, eval, hallucination, latency, and model cost.",
      "Add one example from your work for each term.",
      "Mark which terms affect engineering decisions, product decisions, or risk decisions.",
      "Review the glossary aloud once as if you are explaining it to your team."
    ],
    checklist: [
      "At least 12 terms are defined in your own words.",
      "Every definition has one work-related example.",
      "You can explain RAG, agents, and evals without reading from notes."
    ],
    tip: "Keep this practical. A useful manager glossary beats a textbook-perfect one."
  },
  "p1-t2": {
    outcome: "You have reusable prompts for recurring manager workflows.",
    steps: [
      "List your recurring manager tasks: weekly update, blocker summary, risk review, meeting recap, decision log, and stakeholder email.",
      "For each task, write the role, input format, output format, and quality bar.",
      "Test each prompt with one real but non-sensitive example.",
      "Revise prompts that sound vague, too long, or too confident.",
      "Store the final prompts in a note or document you can reuse weekly."
    ],
    checklist: [
      "At least 5 prompts are tested.",
      "Each prompt says what input to provide.",
      "Each prompt asks for structured output or clear sections."
    ],
    tip: "The best prompts are small operating procedures. They should describe judgment, not just formatting."
  },
  "p1-t3": {
    outcome: "You know which team workflows are worth piloting with AI.",
    steps: [
      "List 5 to 10 team workflows that repeat every week or sprint.",
      "Score each workflow from 1 to 5 for value, feasibility, data safety, and review effort.",
      "Label each workflow as automate, augment, or avoid.",
      "Write the expected benefit for the top 3 workflows.",
      "Pick one workflow that is useful, low-risk, and easy to test within 30 days."
    ],
    checklist: [
      "At least 5 workflows are scored.",
      "Data sensitivity is explicitly considered.",
      "One pilot workflow is clearly selected."
    ],
    tip: "Favor boring, frequent workflows first. They prove value faster than dramatic AI demos."
  },
  "p1-t4": {
    outcome: "You have one realistic AI pilot with clear scope and a safe test path.",
    steps: [
      "Choose the top workflow from your opportunity backlog.",
      "Define the user, input, output, and human review step.",
      "Write what success looks like after 2 weeks and after 30 days.",
      "List data that must not be used in the pilot.",
      "Decide who will review the pilot output before anyone relies on it."
    ],
    checklist: [
      "Pilot has one owner.",
      "Pilot avoids sensitive data unless approved.",
      "Success criteria are measurable."
    ],
    tip: "A good pilot should be safe to abandon if it does not help."
  },
  "p2-t1": {
    outcome: "You can make a working LLM API call and inspect the response.",
    steps: [
      "Read the OpenAI quickstart or equivalent API quickstart.",
      "Create a minimal script or app function that sends rough sprint notes to the model.",
      "Ask for a concise project summary in 5 bullet points.",
      "Log the raw response and the final text separately.",
      "Save the working example as your first building block."
    ],
    checklist: [
      "API request succeeds.",
      "You understand where the prompt, model, and output are defined.",
      "The example uses non-sensitive data."
    ],
    tip: "Do not build the whole app first. Get one clean request working and keep it small."
  },
  "p2-t2": {
    outcome: "Your AI output can be consumed by software, not just read by a person.",
    steps: [
      "Define the output fields: summary, risks, blockers, decisions, nextActions, and confidenceNotes.",
      "Use a schema or strict formatting instruction for the response.",
      "Validate the output before displaying or saving it.",
      "Add a retry or error message if the output is malformed.",
      "Test with at least 5 different input examples."
    ],
    checklist: [
      "Output fields are predictable.",
      "Malformed output is handled.",
      "At least 5 examples produce usable structure."
    ],
    tip: "Structured output is where AI starts becoming product code instead of a chat experiment."
  },
  "p2-t3": {
    outcome: "Generated updates are reviewed before they influence stakeholders or team records.",
    steps: [
      "Add a review screen or review checklist after generation.",
      "Show the original input next to the AI draft.",
      "Allow edits before copying, sending, or saving.",
      "Highlight risks and next actions for extra scrutiny.",
      "Record whether the output was accepted, edited, or rejected."
    ],
    checklist: [
      "Nothing is sent automatically.",
      "Reviewer can edit the output.",
      "The flow records review outcome."
    ],
    tip: "Human review is not a weakness. It is the control that makes the workflow trustworthy."
  },
  "p2-t4": {
    outcome: "You have evidence that the workflow helps in a real management task.",
    steps: [
      "Pick one real but non-sensitive weekly update or sprint note set.",
      "Run your status workflow and time how long it takes.",
      "Create the same update manually and compare effort.",
      "Ask one developer and one stakeholder whether the output is useful.",
      "Write down what the tool saved, missed, or distorted."
    ],
    checklist: [
      "Time saved or quality improvement is recorded.",
      "Feedback from at least 2 people is captured.",
      "A next improvement is identified."
    ],
    tip: "The demo is useful only if it improves your actual rhythm."
  },
  "p3-t1": {
    outcome: "You have a small, searchable knowledge base for an AI assistant.",
    steps: [
      "Collect 5 to 10 safe documents such as onboarding notes, runbooks, or architecture summaries.",
      "Split documents into chunks that preserve meaning.",
      "Attach metadata such as source name, topic, owner, and date.",
      "Index the chunks with your chosen retrieval approach.",
      "Run 10 search queries and inspect the retrieved chunks."
    ],
    checklist: [
      "Documents are safe to use.",
      "Chunks include source metadata.",
      "Search results are relevant for common questions."
    ],
    tip: "Retrieval quality depends more on chunking and metadata than most people expect."
  },
  "p3-t2": {
    outcome: "Answers include evidence instead of unsupported claims.",
    steps: [
      "Require every answer to cite the source chunk or document.",
      "Show source titles or links in the UI.",
      "Ask the model to separate answer, sources, and uncertainty.",
      "Test questions where the answer exists clearly in the documents.",
      "Compare the answer against the cited source."
    ],
    checklist: [
      "Every answer includes at least one source.",
      "Sources actually support the answer.",
      "Weakly supported answers are marked as uncertain."
    ],
    tip: "A citation is only valuable if it really supports the claim."
  },
  "p3-t3": {
    outcome: "The assistant knows when not to answer.",
    steps: [
      "Write refusal rules for missing, outdated, or conflicting sources.",
      "Create 10 questions that should not be answered from the document set.",
      "Test whether the assistant refuses or asks for better context.",
      "Make refusal language helpful and specific.",
      "Add a suggestion for what document or owner could resolve the gap."
    ],
    checklist: [
      "At least 10 refusal cases are tested.",
      "Refusals explain what evidence is missing.",
      "The assistant does not invent policy or architecture details."
    ],
    tip: "Trust improves when the assistant is honest about its limits."
  },
  "p3-t4": {
    outcome: "Your AI experiment improves the team's documentation quality.",
    steps: [
      "Track questions that the assistant cannot answer well.",
      "Group unanswered questions by topic.",
      "Choose the top 3 documentation gaps.",
      "Update the original docs or create missing runbooks.",
      "Re-test those questions after documentation improves."
    ],
    checklist: [
      "Documentation gaps are listed.",
      "At least 3 gaps are improved.",
      "Re-tests show better answers."
    ],
    tip: "A knowledge assistant is also a documentation diagnostic tool."
  },
  "p4-t1": {
    outcome: "You have a realistic eval set for one AI workflow.",
    steps: [
      "Pick one workflow to evaluate.",
      "Create typical examples, edge cases, unsafe cases, ambiguous cases, and missing-source cases.",
      "Write the expected behavior for each case.",
      "Include both pass/fail expectations and qualitative notes.",
      "Store the cases in a spreadsheet, JSON file, or test fixture."
    ],
    checklist: [
      "At least 30 cases exist.",
      "Every case has expected behavior.",
      "Unsafe and ambiguous cases are included."
    ],
    tip: "The eval set is your memory. It keeps improvements from breaking old behavior."
  },
  "p4-t2": {
    outcome: "You can judge whether answers are grounded and appropriately cautious.",
    steps: [
      "Define a simple 1 to 5 groundedness score.",
      "Define what a good refusal looks like.",
      "Run your eval cases and score each response.",
      "Separate correctness, groundedness, and tone.",
      "Look for patterns in failures."
    ],
    checklist: [
      "Groundedness has a scoring rule.",
      "Refusal quality has a scoring rule.",
      "Failures are grouped by root cause."
    ],
    tip: "Do not collapse everything into accuracy. AI failures have different shapes."
  },
  "p4-t3": {
    outcome: "Your team has clear release expectations for AI features.",
    steps: [
      "List the minimum checks before an AI feature can ship.",
      "Include eval coverage, fallback, logging, privacy, security, and human escalation.",
      "Define who signs off for each risk area.",
      "Write launch and rollback criteria.",
      "Share the Definition of Done with your team."
    ],
    checklist: [
      "Quality, risk, and operations checks are included.",
      "Ownership is clear.",
      "Rollback conditions are explicit."
    ],
    tip: "This turns AI from a demo culture into an engineering culture."
  },
  "p4-t4": {
    outcome: "You can detect regressions when prompts, retrieval, or models change.",
    steps: [
      "Save a baseline result for your eval set.",
      "Change one thing: prompt, retrieval setting, model, or tool behavior.",
      "Run the same eval cases again.",
      "Compare scores and inspect changed failures.",
      "Decide whether the change is an improvement, regression, or tradeoff."
    ],
    checklist: [
      "Baseline exists.",
      "Only one variable changed.",
      "Regression notes are captured."
    ],
    tip: "AI changes should be reviewed like code changes."
  },
  "p5-t1": {
    outcome: "Your agent workflow has boundaries before it has autonomy.",
    steps: [
      "Define the risk-review input documents.",
      "List read-only tools and write-capable tools separately.",
      "Mark every step that needs human approval.",
      "Define what the agent must never do.",
      "Draw the workflow from input to recommendation to approval."
    ],
    checklist: [
      "Read-only and write actions are separated.",
      "Human approval points are explicit.",
      "Forbidden actions are documented."
    ],
    tip: "Design the brakes before you design the accelerator."
  },
  "p5-t2": {
    outcome: "You have a safe first version of the delivery risk reviewer.",
    steps: [
      "Feed the tool project notes, issue summaries, and decision logs.",
      "Ask it to identify missing owners, vague dates, blockers, and dependency risks.",
      "Return only recommendations, not actions.",
      "Show evidence for each risk.",
      "Run it on at least 3 past project updates."
    ],
    checklist: [
      "Tool is read-only.",
      "Each risk includes evidence.",
      "Past project tests reveal useful or missed risks."
    ],
    tip: "A read-only agent is still valuable if it improves your review quality."
  },
  "p5-t3": {
    outcome: "The agent cannot change project state without explicit approval.",
    steps: [
      "List actions that require approval: create ticket, send message, update owner, change due date.",
      "Add an approval screen for each action.",
      "Show the proposed action and supporting evidence.",
      "Let the manager approve, edit, or reject.",
      "Log the decision outcome."
    ],
    checklist: [
      "All write actions require approval.",
      "Approver can edit before action.",
      "Approval decisions are logged."
    ],
    tip: "Approval should be easy enough to use and strong enough to prevent accidental damage."
  },
  "p5-t4": {
    outcome: "You know whether the agent improves your project-review judgment.",
    steps: [
      "Run your normal risk review first.",
      "Run the agent on the same data.",
      "Compare risks found by you, found by the agent, and found by both.",
      "Mark false positives and missed risks.",
      "Update prompts, tools, or evidence rules based on the comparison."
    ],
    checklist: [
      "Comparison table exists.",
      "False positives are documented.",
      "At least one improvement is made."
    ],
    tip: "The agent is a second set of eyes, not a replacement for your judgment."
  },
  "p6-t1": {
    outcome: "Your team has clear norms for responsible AI coding assistant use.",
    steps: [
      "Define allowed uses such as explanation, tests, scaffolding, refactoring ideas, and docs.",
      "Define prohibited inputs such as secrets, customer data, and unapproved private data.",
      "Clarify that developers remain accountable for generated code.",
      "Add pull request review expectations.",
      "Review the agreement with the team and update it from feedback."
    ],
    checklist: [
      "Allowed and prohibited uses are clear.",
      "Security expectations are explicit.",
      "Team has reviewed the agreement."
    ],
    tip: "A good agreement enables use without making people guess the boundaries."
  },
  "p6-t2": {
    outcome: "You can measure whether AI tools actually help your team.",
    steps: [
      "Choose 2 coding workflows and 2 management workflows to test.",
      "Capture baseline metrics before the experiment.",
      "Run the experiment for 4 weeks.",
      "Measure cycle time, review quality, defects, and developer satisfaction.",
      "Summarize what to keep, change, or stop."
    ],
    checklist: [
      "Baseline and post-experiment metrics exist.",
      "Developer feedback is included.",
      "Decision is made from evidence."
    ],
    tip: "Avoid vanity metrics. Time saved matters only if quality and trust hold."
  },
  "p6-t3": {
    outcome: "Your team learns one practical AI workflow and one safety habit.",
    steps: [
      "Pick one workflow your team already cares about.",
      "Prepare a 30-minute demo with real-looking but safe data.",
      "Show the before and after workflow.",
      "Teach one review or security habit.",
      "End with one action the team can try this week."
    ],
    checklist: [
      "Session has a live or recorded demo.",
      "Safety practice is included.",
      "Team leaves with one next action."
    ],
    tip: "Training sticks better when it changes tomorrow's work."
  },
  "p6-t4": {
    outcome: "Your team has a simple intake process for AI feature risk.",
    steps: [
      "Create fields for user, data, model, output, failure mode, reviewer, and launch gate.",
      "Add questions about sensitive data and external sharing.",
      "Define low, medium, and high risk examples.",
      "Decide when legal, security, or product review is needed.",
      "Use the intake on one real or proposed AI feature."
    ],
    checklist: [
      "Template covers data, users, risks, and approvals.",
      "Risk levels are understandable.",
      "One feature has been assessed."
    ],
    tip: "Keep the intake lightweight. If it feels like bureaucracy, teams will avoid it."
  },
  "p7-t1": {
    outcome: "You have one AI project demo that can support interviews or internal promotion.",
    steps: [
      "Pick the strongest project from the roadmap.",
      "Polish the main user flow.",
      "Capture screenshots or a short walkthrough.",
      "Write the problem, approach, tradeoffs, and result.",
      "Prepare a 3-minute explanation."
    ],
    checklist: [
      "Demo has a clear problem statement.",
      "Screenshots or walkthrough exist.",
      "You can explain tradeoffs in 3 minutes."
    ],
    tip: "A focused, honest demo is stronger than a broad but shallow prototype."
  },
  "p7-t2": {
    outcome: "You can prove you understand AI quality, not just AI features.",
    steps: [
      "Choose one AI workflow you evaluated.",
      "Describe the eval cases and why they matter.",
      "Show before and after behavior if you improved it.",
      "Explain what failed and what you changed.",
      "Summarize the release gate you would use."
    ],
    checklist: [
      "Case study includes eval examples.",
      "Failures and fixes are included.",
      "Quality metrics are named."
    ],
    tip: "Quality stories are rare and valuable. They separate leaders from demo builders."
  },
  "p7-t3": {
    outcome: "You can tell a leadership story about bringing AI into a team responsibly.",
    steps: [
      "Describe the team context and why AI adoption mattered.",
      "Explain your enablement approach.",
      "Include the working agreement, experiment, or training you ran.",
      "Share evidence of adoption, productivity, or learning.",
      "Name what you would improve next."
    ],
    checklist: [
      "Story includes team context.",
      "Evidence is included.",
      "Reflection is honest and specific."
    ],
    tip: "The best adoption stories show judgment, not hype."
  },
  "p7-t4": {
    outcome: "Your public career materials reflect the pivot with evidence.",
    steps: [
      "Update your headline to mention AI-native engineering leadership.",
      "Add 2 to 4 bullets about AI workflows, evals, adoption, and productivity.",
      "Link or describe one portfolio project.",
      "Rewrite your summary around developer background plus leadership plus AI delivery.",
      "Ask one trusted reviewer whether the positioning is clear."
    ],
    checklist: [
      "Headline is updated.",
      "Resume includes evidence-based AI bullets.",
      "One reviewer has checked clarity."
    ],
    tip: "Do not claim to be an AI expert in the abstract. Show the artifacts you built and led."
  }
};

window.DEFAULT_PROJECT_GUIDES = {
  "status-copilot": {
    outcome: "A working workflow that converts raw project inputs into a reviewed stakeholder-ready update.",
    milestones: [
      "Define input fields: sprint notes, ticket summary, risks, blockers, decisions, and audience.",
      "Generate a structured update with summary, risks, blockers, decisions, and next actions.",
      "Add a review step where you can edit the output before copying or sending.",
      "Test with 5 realistic project examples.",
      "Package a short demo with screenshots and a before/after story."
    ],
    successCriteria: [
      "Output is useful without being blindly trusted.",
      "Human review is mandatory.",
      "Time saved or quality improvement is recorded."
    ],
    suggestedStack: "Local web form, OpenAI API or equivalent LLM API, structured JSON output, local sample data."
  },
  "knowledge-assistant": {
    outcome: "A source-backed assistant that answers onboarding and architecture questions from a small document set.",
    milestones: [
      "Collect safe docs: onboarding notes, architecture summaries, runbooks, and FAQs.",
      "Chunk and index documents with source metadata.",
      "Build a question flow that retrieves relevant chunks.",
      "Answer only from retrieved sources and show citations.",
      "Test answers, refusals, and documentation gaps."
    ],
    successCriteria: [
      "Every answer includes source evidence.",
      "Weakly supported questions are refused or marked uncertain.",
      "The project improves at least 3 documentation gaps."
    ],
    suggestedStack: "Embeddings, vector search or managed file search, simple chat UI, evaluation cases."
  },
  "delivery-risk-agent": {
    outcome: "A read-first, approval-gated agent that helps identify delivery risks before they surprise the team.",
    milestones: [
      "Define the risk signals: missing owner, vague date, dependency, unresolved decision, repeated blocker.",
      "Feed project notes and issue summaries into the reviewer.",
      "Return evidence-backed risks and next actions.",
      "Add approval gates before any ticket or message action.",
      "Compare agent findings against your own project review."
    ],
    successCriteria: [
      "Agent is read-only until approval.",
      "Every risk includes supporting evidence.",
      "Comparison shows where the agent helps or overreaches."
    ],
    suggestedStack: "LLM with tool/function calling, local project-note fixtures, approval UI, risk scorecard."
  },
  "quality-playbook": {
    outcome: "A reusable quality and launch guide for AI-enabled features.",
    milestones: [
      "Define eval categories: typical, edge, unsafe, ambiguous, missing-source, and regression cases.",
      "Create a scoring rubric for correctness, groundedness, refusal quality, latency, and cost.",
      "Write an AI Definition of Done.",
      "Create a launch checklist with privacy, security, monitoring, fallback, and escalation.",
      "Use the playbook on one prototype."
    ],
    successCriteria: [
      "At least 30 eval cases exist.",
      "Launch checklist covers risk and operations.",
      "One AI workflow has been reviewed with the playbook."
    ],
    suggestedStack: "Markdown or spreadsheet playbook, JSON eval cases, simple scoring sheet, release checklist."
  }
};
