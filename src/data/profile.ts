export type PortfolioLink = { label: string; href: string };
export type TimelineEntry = { title: string; organization: string; period: string; description: string };
export type PortfolioProject = { slug: string; title: string; displayTitle: string; category: string; description: string; details: string[]; tags: string[]; href?: string; sourceHref?: string; result?: string; figure?: ProjectFigure };
export type ProjectFigure = { src: string; alt: string; caption: string };
export type Profile = { name: string; headline: string; role: string; eyebrow: string; intro: string; about: string; focus: string; location: string; email: string; cvUrl: string; links: PortfolioLink[]; experience: TimelineEntry[]; education: TimelineEntry[]; projects: PortfolioProject[]; skills: { label: string; items: string[] }[]; research: { interests: string[]; agenda: { introduction: string[]; directions: { title: string; description: string }[]; conclusion: string } }; certifications: string[] };

export const profile: Profile = {
  "name": "Rashal Jeet Singh",
  "headline": "Machine learning engineer & student researcher",
  "role": "Machine learning engineer",
  "eyebrow": "Machine learning engineer",
  "intro": "I build language models from scratch, study how to explain heart disease risk, and develop speech and vision systems for factory floors.",
  "about": "I am an undergraduate in Computer Science and Engineering. My research interest is in mechanistic interpretability: how language models form and revise beliefs, how they are influenced by other agents, and how that understanding can make AI systems safer. Before research, I built language models from scratch and shipped speech systems for factory floors.",
  "focus": "Language models · Interpretable ML · Applied AI",
  "location": "India",
  "email": "rashaljeet766@gmail.com",
  "cvUrl": "https://drive.google.com/file/d/1yBrW5cJnTXmp8-PzRn8RSghYFVtMsQ3W/view?usp=drive_link",
  "links": [
    {
      "label": "GitHub",
      "href": "https://github.com/Rashal10"
    },
    {
      "label": "LinkedIn",
      "href": "https://www.linkedin.com/in/rashaljeetsingh"
    }
  ],
  "experience": [
    {
      "title": "Student Researcher",
      "organization": "SRM Institute of Science and Technology",
      "period": "Nov 2026 — Present",
      "description": "Investigating a cardiometabolic world model with visceral adiposity as a latent state. Developing interpretable heart disease risk estimates from 14 clinical measurements, implementing regularized logistic regression in pure Python, and designing nested cross-validation with planned recall and calibration checks."
    },
    {
      "title": "Machine Learning & AI Intern",
      "organization": "BeeAI",
      "period": "May 2026 — July 2026",
      "description": "Built four heart disease classification models with 13 clinical features, achieving 84.5% AUC and 79% accuracy on held-out data with five-fold stratified cross-validation. Developed housing price and Titanic survival pipelines with scaling, imputation, and categorical encoding."
    },
    {
      "title": "Freelance AI Engineer",
      "organization": "Industrial speech recognition & computer vision",
      "period": "Freelance",
      "description": "Evaluated and fine-tuned ASR models for English, Tamil, and Hindi inventory logging. Kept concurrent inference below 1.8 seconds on Intel hybrid CPUs. Deployed Raspberry Pi kiosks with read-only filesystem overlays and watchdogs, plus defect detection models and remote inspection dashboards."
    }
  ],
  "education": [
    {
      "title": "B.Tech. in Computer Science and Engineering",
      "organization": "SRM Institute of Science and Technology",
      "period": "2024 — 2028 (expected)",
      "description": "CGPA 9.45 / 10."
    }
  ],
  "projects": [
    {
      "slug": "baremetal-llm",
      "result": "All nine stages, from tokenizer to PPO and GRPO, train end-to-end on a laptop CPU with saved checkpoints for each stage.",
      "title": "Baremetal LLM",
      "displayTitle": "Baremetal LLM",
      "category": "Language models / First principles",
      "description": "A decoder-only Transformer, tokenizer, and RLHF training stack built from PyTorch tensors.",
      "details": [
        "Implemented grouped-query attention, rotary embeddings, RMSNorm, SwiGLU, sparse mixture-of-experts routing, byte-pair tokenization, and key–value caching.",
        "Built supervised fine-tuning, a Bradley–Terry preference reward model, and PPO and GRPO training loops to study advantage estimation.",
        "Designed nine independently runnable stages for a laptop CPU, with checkpoints and visualizations of loss, attention, and expert routing."
      ],
      "tags": [
        "PyTorch",
        "Transformers",
        "RLHF",
        "PPO / GRPO"
      ],
      "href": "https://github.com/Rashal10/baremetal-llm"
    },
    {
      "slug": "decodoc",
      "result": "Analyses are cached by paper ID, so a repeat request for a paper skips the model call entirely.",
      "title": "DecoDoc",
      "displayTitle": "DecoDoc",
      "category": "Research tools / Applied AI",
      "description": "A research assistant that turns a paper into contributions, methodology explanations, limitations, citation context, and flashcards.",
      "details": [
        "Built a multi-model pipeline with browser-side text extraction for PDFs up to 30 MB, Llama 3.3 70B via Groq, Gemini embeddings, and OpenRouter fallback inference.",
        "Used paper-ID caching in PostgreSQL to reuse analyses and avoid redundant model calls.",
        "Deployed a nine-endpoint API on Render and a React client on Vercel with GitHub Actions CI."
      ],
      "tags": [
        "React",
        "LLMs",
        "PostgreSQL",
        "Research"
      ],
      "href": "https://deco-doc.vercel.app/",
      "sourceHref": "https://github.com/Rashal10/DecoDoc"
    },
    {
      "slug": "podcastgen-agent",
      "result": "The full research-to-audio pipeline runs within a 6 GB GPU memory budget using 4-bit quantization.",
      "title": "PodcastGen-Agent",
      "displayTitle": "PodcastGen-Agent",
      "category": "Agents / Multimodal generation",
      "description": "A LangGraph agent that transforms a topic into a researched, voiced, and mixed podcast.",
      "details": [
        "Retrieves material from arXiv and Wikipedia and uses Qwen2.5-7B to draft host–guest dialogue.",
        "Assigns distinct XTTS-v2 voices and mixes dialogue with MusicGen tracks using FFmpeg, with 4-bit quantization targeting a 6 GB GPU memory budget.",
        "Includes seeded generation, resumable execution, stage timing logs, transcripts, and intermediate audio for tracing errors."
      ],
      "tags": [
        "LangGraph",
        "Qwen",
        "XTTS-v2",
        "Audio"
      ],
      "href": "https://github.com/Rashal10/PodcastGen-Agent"
    },
    {
      "slug": "language-systems",
      "result": "AmbiGov retained over 94% of deadlines, conditions and modal verbs (element recall) in simplified legal text.",
      "title": "Language Systems Research",
      "displayTitle": "Language Systems",
      "category": "Research / Language adaptation",
      "description": "Legal simplification and clinical summarization with task-specific fine-tuning and evaluation.",
      "details": [
        "AmbiGov achieved over 94% element recall for deadlines, conditions, and modal verbs in simplified legal text using a composite loss that penalizes omissions.",
        "ClicNotes fine-tuned Llama 3 8B for clinical discharge summaries with QLoRA and 4-bit NF4 weights.",
        "Combined FlashAttention and gradient checkpointing for memory efficiency. Evaluated on MIMIC-III and Asclepius with ROUGE-L and METEOR."
      ],
      "tags": [
        "QLoRA",
        "PEFT",
        "Llama 3",
        "NLP"
      ],
      "href": "https://github.com/Rashal10/LanguageSystemsLab"
    }
  ],
  "skills": [
    {
      "label": "Programming",
      "items": [
        "Python",
        "C++",
        "C",
        "Java",
        "JavaScript",
        "TypeScript",
        "HTML",
        "CSS"
      ]
    },
    {
      "label": "Machine learning",
      "items": [
        "PyTorch",
        "Hugging Face Transformers",
        "PEFT",
        "QLoRA",
        "OpenCV",
        "LangGraph"
      ]
    },
    {
      "label": "Methods",
      "items": [
        "Preference learning",
        "Reward modeling",
        "Reinforcement learning",
        "Model distillation",
        "Nested cross-validation"
      ]
    },
    {
      "label": "Data & systems",
      "items": [
        "NumPy",
        "pandas",
        "PostgreSQL",
        "MySQL",
        "Git",
        "Docker",
        "GitHub Actions"
      ]
    },
    {
      "label": "Web development",
      "items": [
        "React",
        "Node.js",
        "Express",
        "REST APIs",
        "Drizzle ORM",
        "Vercel",
        "Render"
      ]
    }
  ],
  "research": {
    "interests": [
      "My research interests lie at the intersection of Mechanistic Interpretability, Multi-Agent Systems, and AI Safety. I am particularly interested in understanding the internal mechanisms underlying language model reasoning and decision-making, and how these mechanisms evolve through interaction, feedback, and social influence.",
      "I am interested in studying how LLMs form and revise beliefs, how information from other agents influences their decisions, and whether these behavioural changes reflect genuine evidence-based reasoning or socially induced agreement. More broadly, I want to understand how we can make increasingly capable AI systems more interpretable, reliable, and robust in interactive environments."
    ],
    "agenda": {
      "introduction": [
        "My broader research goal is to understand and improve the reliability of intelligent systems by studying the internal mechanisms that drive their reasoning, decisions, and interactions.",
        "I am particularly interested in three interconnected directions:"
      ],
      "directions": [
        {
          "title": "Mechanistic Interpretability of LLM Reasoning and Decision-Making",
          "description": "Understanding how language models internally represent information, form beliefs, and arrive at decisions. I am interested in investigating how internal representations evolve during reasoning and whether we can identify the mechanisms responsible for specific behavioural patterns through causal interventions."
        },
        {
          "title": "Interpretability and Social Influence in Multi-Agent Systems",
          "description": "Studying how agents influence one another during interaction, particularly how peer suggestions, authority, shared information, and social pressure affect their decisions. An important question I want to investigate is whether agents distinguish between evidence-based belief revision and socially induced agreement, and how these processes can be identified through internal representations."
        },
        {
          "title": "Interpretability for AI Safety and Reliable Agentic Systems",
          "description": "Investigating how interpretability can help identify and prevent undesirable behaviours in increasingly autonomous AI systems. I am interested in understanding how agents respond to conflicting instructions, misleading information, and institutional pressure, as well as developing interpretable mechanisms for oversight, verification, and robust decision-making."
        }
      ],
      "conclusion": "Ultimately, I want to connect mechanistic understanding of individual models with the behaviour of larger interactive systems, developing methods that make AI systems not only more capable but also more understandable and reliable."
    }
  },
  "certifications": [
    "IBM AI Fundamentals Certificate",
    "IBM Generative AI Certification",
    "AWS Certified Cloud Practitioner",
    "AWS Certified AI Practitioner"
  ]
};
