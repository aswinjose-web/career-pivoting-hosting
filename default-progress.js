window.DEFAULT_JOURNEY_PROGRESS = {
  activePhaseId: "phase-1",
  notes: "",
  createdAt: "2026-06-25T00:00:00.000Z",
  updatedAt: "2026-06-25T00:00:00.000Z",
  phases: [
    {
      id: "phase-1",
      title: "Foundations And Orientation",
      timeframe: "Weeks 1-4",
      focus: "Build AI fluency and identify the highest-value team workflows.",
      goal: "Create a clear mental model of modern AI, then convert that understanding into a practical opportunity backlog for your team.",
      resourceIds: ["ai-for-everyone", "gen-ai-everyone", "openai-docs", "pair-guidebook"],
      tasks: [
        {
          id: "p1-t1",
          title: "Write your AI glossary",
          detail: "Explain LLMs, tokens, embeddings, RAG, agents, evals, and responsible AI in your own words.",
          type: "Learn",
          done: false
        },
        {
          id: "p1-t2",
          title: "Create a manager prompt library",
          detail: "Draft reusable prompts for status updates, risk review, meeting notes, and stakeholder summaries.",
          type: "Apply",
          done: false
        },
        {
          id: "p1-t3",
          title: "Build the AI opportunity backlog",
          detail: "List 5 team workflows and score each by value, risk, feasibility, and data sensitivity.",
          type: "Lead",
          done: false
        },
        {
          id: "p1-t4",
          title: "Pick one pilot workflow",
          detail: "Choose one safe workflow that can prove value within 30 days.",
          type: "Decide",
          done: false
        }
      ]
    },
    {
      id: "phase-2",
      title: "Hands-On LLM App Development",
      timeframe: "Weeks 5-10",
      focus: "Build a useful AI workflow that connects directly to your management work.",
      goal: "Create an Engineering Status Copilot with structured output, a review step, and a small demo.",
      resourceIds: ["openai-docs", "openai-agents", "openai-cookbook", "ms-gen-ai"],
      tasks: [
        {
          id: "p2-t1",
          title: "Call an LLM API",
          detail: "Create a minimal request that turns rough sprint notes into a concise project summary.",
          type: "Build",
          done: false
        },
        {
          id: "p2-t2",
          title: "Add structured output",
          detail: "Return summary, risks, blockers, decisions, and next actions as predictable fields.",
          type: "Build",
          done: false
        },
        {
          id: "p2-t3",
          title: "Add human review",
          detail: "Make sure no generated update is sent or copied before you approve it.",
          type: "Quality",
          done: false
        },
        {
          id: "p2-t4",
          title: "Demo with real workflow data",
          detail: "Use non-sensitive project notes and compare time saved against your normal process.",
          type: "Evidence",
          done: false
        }
      ]
    },
    {
      id: "phase-3",
      title: "Retrieval And Knowledge Systems",
      timeframe: "Weeks 11-16",
      focus: "Learn how AI systems use private knowledge safely and accurately.",
      goal: "Build a Team Knowledge Q&A assistant that answers with source links and refuses weak answers.",
      resourceIds: ["huggingface-nlp", "openai-cookbook", "pair-guidebook", "nist-ai-rmf"],
      tasks: [
        {
          id: "p3-t1",
          title: "Index a small document set",
          detail: "Use onboarding notes, architecture summaries, or runbooks as the first knowledge source.",
          type: "Build",
          done: false
        },
        {
          id: "p3-t2",
          title: "Add source-backed answers",
          detail: "Show the source document or section that supports each answer.",
          type: "Quality",
          done: false
        },
        {
          id: "p3-t3",
          title: "Design refusal behavior",
          detail: "Make the assistant say when it does not have enough evidence.",
          type: "Risk",
          done: false
        },
        {
          id: "p3-t4",
          title: "Improve team documentation",
          detail: "Turn repeated unanswered questions into better docs or runbooks.",
          type: "Lead",
          done: false
        }
      ]
    },
    {
      id: "phase-4",
      title: "Evals, Quality, And Reliability",
      timeframe: "Weeks 17-24",
      focus: "Test AI systems with the same seriousness you expect from production software.",
      goal: "Create an AI Quality Playbook with realistic test cases, launch gates, observability, and fallback expectations.",
      resourceIds: ["openai-evals", "owasp-llm", "nist-ai-rmf", "openai-cookbook"],
      tasks: [
        {
          id: "p4-t1",
          title: "Create 30 evaluation cases",
          detail: "Include typical, edge, unsafe, ambiguous, and source-missing examples.",
          type: "Quality",
          done: false
        },
        {
          id: "p4-t2",
          title: "Score groundedness and refusal quality",
          detail: "Track whether the system answers only when evidence is strong enough.",
          type: "Measure",
          done: false
        },
        {
          id: "p4-t3",
          title: "Define AI Definition of Done",
          detail: "Document the quality, monitoring, privacy, and fallback criteria for AI features.",
          type: "Lead",
          done: false
        },
        {
          id: "p4-t4",
          title: "Run a regression check",
          detail: "Change a prompt or retrieval setting and verify the eval suite catches meaningful drift.",
          type: "Evidence",
          done: false
        }
      ]
    },
    {
      id: "phase-5",
      title: "Agents And Workflow Automation",
      timeframe: "Weeks 25-34",
      focus: "Use agentic workflows where they help, with approval gates where they can cause damage.",
      goal: "Build a Delivery Risk Agent that identifies missing owners, vague dates, blocked decisions, and dependencies.",
      resourceIds: ["openai-agents", "huggingface-agents", "owasp-llm", "openai-docs"],
      tasks: [
        {
          id: "p5-t1",
          title: "Map a risk-review workflow",
          detail: "Define inputs, decisions, tools, approval gates, and outputs before building.",
          type: "Design",
          done: false
        },
        {
          id: "p5-t2",
          title: "Build a read-only risk reviewer",
          detail: "Analyze notes and issues, then produce risks and next actions without taking action.",
          type: "Build",
          done: false
        },
        {
          id: "p5-t3",
          title: "Add human approval gates",
          detail: "Require approval before creating tickets, sending messages, or changing project state.",
          type: "Risk",
          done: false
        },
        {
          id: "p5-t4",
          title: "Compare against your own review",
          detail: "Measure what the agent catches, misses, or overstates in a real project review.",
          type: "Evidence",
          done: false
        }
      ]
    },
    {
      id: "phase-6",
      title: "AI Leadership And Adoption",
      timeframe: "Weeks 35-44",
      focus: "Scale AI practices across a team without losing engineering discipline.",
      goal: "Create an AI Engineering Enablement Kit with training, agreements, checklists, and rollout guidance.",
      resourceIds: ["github-copilot", "google-rework", "atlassian-playbook", "responsible-ai"],
      tasks: [
        {
          id: "p6-t1",
          title: "Draft a coding assistant agreement",
          detail: "Clarify allowed use, data rules, accountability, review expectations, and disclosure norms.",
          type: "Lead",
          done: false
        },
        {
          id: "p6-t2",
          title: "Run a 4-week productivity experiment",
          detail: "Measure cycle time, review quality, defects, and developer satisfaction.",
          type: "Measure",
          done: false
        },
        {
          id: "p6-t3",
          title: "Deliver a team learning session",
          detail: "Teach one practical AI workflow and one responsible-use practice.",
          type: "Enable",
          done: false
        },
        {
          id: "p6-t4",
          title: "Create a lightweight risk intake",
          detail: "Give teams a simple way to review data, users, failure modes, and launch gates.",
          type: "Govern",
          done: false
        }
      ]
    },
    {
      id: "phase-7",
      title: "Portfolio And Career Packaging",
      timeframe: "Weeks 45-52",
      focus: "Make the pivot visible through evidence, not just aspiration.",
      goal: "Package your AI app demo, quality case study, adoption case study, architecture narrative, resume, and LinkedIn positioning.",
      resourceIds: ["openai-docs", "github-copilot", "atlassian-playbook", "google-rework"],
      tasks: [
        {
          id: "p7-t1",
          title: "Polish one AI app demo",
          detail: "Prepare screenshots, a short walkthrough, and the problem-value-result story.",
          type: "Portfolio",
          done: false
        },
        {
          id: "p7-t2",
          title: "Write an evals case study",
          detail: "Show how you tested reliability, groundedness, refusal quality, cost, and latency.",
          type: "Evidence",
          done: false
        },
        {
          id: "p7-t3",
          title: "Write an adoption case study",
          detail: "Explain how you introduced AI practices to a team and measured the outcome.",
          type: "Leadership",
          done: false
        },
        {
          id: "p7-t4",
          title: "Update resume and LinkedIn",
          detail: "Use the AI-native engineering leader positioning with concrete artifacts.",
          type: "Career",
          done: false
        }
      ]
    }
  ],
  projects: [
    {
      id: "status-copilot",
      title: "Engineering Status Copilot",
      status: "Not started",
      evidence: "Structured project summaries, risks, blockers, decisions, next actions, and human review."
    },
    {
      id: "knowledge-assistant",
      title: "Team Knowledge Assistant",
      status: "Not started",
      evidence: "Source-backed Q&A for onboarding docs, runbooks, and architecture notes."
    },
    {
      id: "delivery-risk-agent",
      title: "AI Delivery Risk Reviewer",
      status: "Not started",
      evidence: "Agentic workflow that finds vague ownership, dependencies, and blocked decisions."
    },
    {
      id: "quality-playbook",
      title: "AI Quality Playbook",
      status: "Not started",
      evidence: "Evaluation cases, release gates, observability, fallback, and governance checklist."
    }
  ],
  resources: [
    {
      id: "ai-for-everyone",
      title: "DeepLearning.AI - AI For Everyone",
      category: "Foundation",
      url: "https://www.deeplearning.ai/courses/ai-for-everyone/"
    },
    {
      id: "gen-ai-everyone",
      title: "DeepLearning.AI - Generative AI For Everyone",
      category: "Foundation",
      url: "https://www.deeplearning.ai/courses/generative-ai-for-everyone/"
    },
    {
      id: "openai-docs",
      title: "OpenAI Platform Docs",
      category: "Hands-on engineering",
      url: "https://platform.openai.com/docs"
    },
    {
      id: "openai-agents",
      title: "OpenAI Agents Guide",
      category: "Agents",
      url: "https://platform.openai.com/docs/guides/agents"
    },
    {
      id: "openai-evals",
      title: "OpenAI Evals Guide",
      category: "Quality",
      url: "https://platform.openai.com/docs/guides/evals"
    },
    {
      id: "openai-cookbook",
      title: "OpenAI Cookbook",
      category: "Implementation examples",
      url: "https://cookbook.openai.com/"
    },
    {
      id: "huggingface-agents",
      title: "Hugging Face Agents Course",
      category: "Agents",
      url: "https://huggingface.co/learn/agents-course"
    },
    {
      id: "huggingface-nlp",
      title: "Hugging Face NLP Course",
      category: "NLP and retrieval",
      url: "https://huggingface.co/learn/nlp-course"
    },
    {
      id: "ms-gen-ai",
      title: "Microsoft Generative AI For Beginners",
      category: "Learning path",
      url: "https://microsoft.github.io/generative-ai-for-beginners/"
    },
    {
      id: "pair-guidebook",
      title: "Google People + AI Guidebook",
      category: "Human-centered AI",
      url: "https://pair.withgoogle.com/guidebook/"
    },
    {
      id: "nist-ai-rmf",
      title: "NIST AI Risk Management Framework",
      category: "Risk",
      url: "https://www.nist.gov/itl/ai-risk-management-framework"
    },
    {
      id: "owasp-llm",
      title: "OWASP Top 10 For LLM Applications",
      category: "Security",
      url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/"
    },
    {
      id: "github-copilot",
      title: "GitHub Copilot Adoption At Scale",
      category: "Developer productivity",
      url: "https://docs.github.com/en/copilot/rolling-out-github-copilot-at-scale"
    },
    {
      id: "atlassian-playbook",
      title: "Atlassian Team Playbook",
      category: "Team practices",
      url: "https://www.atlassian.com/team-playbook"
    },
    {
      id: "google-rework",
      title: "Google re:Work",
      category: "Leadership",
      url: "https://rework.withgoogle.com/"
    },
    {
      id: "responsible-ai",
      title: "Microsoft Responsible AI",
      category: "Responsible AI",
      url: "https://www.microsoft.com/ai/responsible-ai"
    }
  ]
};
