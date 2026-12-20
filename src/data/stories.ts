// Project write-ups served at /projects/<slug>/. Content is drawn from each project's GitHub repository.

export type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][]; caption?: string }
  | { kind: "flow"; steps: string[]; caption?: string }
  | { kind: "code"; text: string; caption?: string };

export type Fact = { label: string; value: string; href?: string };
export type StorySection = { heading: string; blocks: Block[] };
export type Story = { overview: string[]; facts: Fact[]; sections: StorySection[] };

export const stories: Record<string, Story> = {
  "baremetal-llm": {
    overview: [
      "Baremetal LLM is a from-scratch PyTorch implementation of the modern language-model stack, written to understand how each piece works rather than calling a library trainer. Every component, from attention to reinforcement learning from human feedback, is plain nn.Module code.",
      "The project is organised as a nine-part curriculum. It starts with a visualisation of a single attention layer and ends with a policy trained by Group Relative Policy Optimization (GRPO). Models are deliberately small (byte or character level, a few million parameters) so the full curriculum runs on a laptop CPU in about ten minutes.",
    ],
    facts: [
      { label: "Language", value: "Python, PyTorch" },
      { label: "Scope", value: "Transformer, tokenizer, MoE, SFT, reward model, PPO, GRPO" },
      { label: "Runs on", value: "Laptop CPU, about 10 minutes end to end" },
      { label: "Documentation", value: "rashal10.github.io/baremetal-llm", href: "https://rashal10.github.io/baremetal-llm/" },
      { label: "Try it", value: "Colab notebook", href: "https://colab.research.google.com/github/Rashal10/baremetal-llm/blob/main/notebooks/01_quick_demo.ipynb" },
    ],
    sections: [
      {
        heading: "Architecture",
        blocks: [
          { kind: "p", text: "The code is split into three phases that build on each other. Each phase lives in its own module of the core library, and each lesson is a runnable script that writes its outputs to disk." },
          { kind: "flow", steps: ["Foundation: attention, RoPE, SwiGLU, KV cache", "Scaling: BPE tokenizer, mixture of experts, instruction tuning", "Alignment: reward model, PPO, GRPO"], caption: "The three phases of the curriculum." },
          { kind: "p", text: "Each layer of the main model (ModernLM) is a pre-norm Transformer block: RMSNorm, then attention with rotary position embeddings, optional grouped-query attention and a key–value cache, then a residual connection; RMSNorm again, then a SwiGLU feed-forward network and a second residual. A simpler TinyLM with learned positions and LayerNorm serves as a baseline." },
        ],
      },
      {
        heading: "The nine-part curriculum",
        blocks: [
          { kind: "table", head: ["Part", "Topic", "Output"], rows: [
            ["1", "Attention, visualised", "Attention heatmap"],
            ["2", "Character-level TinyLM", "Model checkpoint and loss plot"],
            ["3", "ModernLM with KV cache", "Model checkpoint"],
            ["4", "Training a BPE tokenizer", "Tokenizer files"],
            ["5", "Mixture-of-experts routing", "Expert routing plot"],
            ["6", "Supervised fine-tuning", "Instruction-tuned model"],
            ["7", "Reward modelling (Bradley–Terry)", "Reward model"],
            ["8", "PPO", "Policy checkpoint"],
            ["9", "GRPO", "Policy checkpoint"],
          ] },
        ],
      },
      {
        heading: "Mixture of experts and alignment",
        blocks: [
          { kind: "list", items: [
            "Mixture of experts: a learned gate sends each token to its top-k experts, and an auxiliary load-balancing loss keeps expert usage even.",
            "Reward model: a preference scorer trained with the Bradley–Terry loss on chosen and rejected response pairs.",
            "PPO: a clipped policy objective with a separate value head (actor–critic).",
            "GRPO: group-relative advantages computed by comparing rewards across several responses to the same prompt, removing the need for a value network.",
          ] },
        ],
      },
      {
        heading: "Design decisions",
        blocks: [
          { kind: "table", head: ["Choice", "Reason"], rows: [
            ["Rotary embeddings instead of learned positions", "Better generalisation to longer sequences and no extra embedding table at inference"],
            ["Grouped-query attention", "Fewer key–value heads, so less memory during generation"],
            ["Byte-level vocabulary (256) in parts 1–3", "No tokenizer file is needed for the early lessons"],
            ["BPE from part 4 onward", "Closer to how production models tokenize text"],
          ] },
        ],
      },
      {
        heading: "Engineering",
        blocks: [
          { kind: "list", items: [
            "Command-line interface to run any single part or the whole curriculum.",
            "Gradio app for clicking through the lessons, with an option to share a temporary public link.",
            "Colab notebooks for a quick demo and the full curriculum.",
            "pytest suite covering the foundation, scaling and alignment modules, run in GitHub Actions CI.",
            "MkDocs documentation site published with GitHub Pages.",
          ] },
          { kind: "code", text: "pip install -e \".[dev,demo]\"\npython -m baremetal_llm.cli demo --part 2   # one lesson\npython -m baremetal_llm.cli demo --cpu      # full curriculum", caption: "Running the curriculum locally." },
        ],
      },
    ],
  },

  decodoc: {
    overview: [
      "DecoDoc helps researchers read papers faster. Given an arXiv ID, a DOI, a pasted abstract or a PDF, it produces a structured breakdown: a summary, an explanation of the methods, limitations, quality scores, citation context, flashcards and study notes.",
      "Summaries and flashcards link back to the passage they came from, so every claim can be checked against the paper. Results can be exported to Anki, BibTeX or Markdown, and libraries can be imported from Zotero.",
    ],
    facts: [
      { label: "Frontend", value: "React 19, TypeScript, Vite, Tailwind CSS" },
      { label: "Backend", value: "Node.js, Express, PostgreSQL (Drizzle ORM)" },
      { label: "Models", value: "Llama 3.3 70B via Groq, OpenRouter fallback, Gemini embeddings" },
      { label: "Sources", value: "arXiv, Crossref, Semantic Scholar" },
      { label: "Live", value: "deco-doc.vercel.app", href: "https://deco-doc.vercel.app/" },
    ],
    sections: [
      {
        heading: "How a paper is analysed",
        blocks: [
          { kind: "flow", steps: ["Paper input: arXiv ID, DOI, abstract or PDF", "Metadata lookup and text extraction", "LLM analysis with source-linked quotes", "Cached in PostgreSQL by paper ID", "Reader, flashcards and exports"], caption: "Analysis pipeline." },
          { kind: "p", text: "PDF text is extracted in the browser with PDF.js before upload (up to 30 MB), so the server never parses raw PDFs. Analyses are cached by paper ID: a repeat request for a public paper reuses the saved result instead of calling the model again. Long analyses run as background jobs that the client polls, and each API instance generates at most three analyses at once, queueing the rest." },
        ],
      },
      {
        heading: "Features",
        blocks: [
          { kind: "list", items: [
            "Structured analysis: summary, methods, limitations, validity scores, citation context and study notes.",
            "Ask a question about a paper, or compare two to four papers side by side.",
            "Semantic search over analysed papers and related-paper suggestions, using Gemini embeddings.",
            "Spaced-repetition review deck that syncs across devices (the newest review wins).",
            "Personal library with bookmarks, notes and collections.",
            "Export to Anki, BibTeX and Markdown; import from Zotero.",
          ] },
        ],
      },
      {
        heading: "Accounts, privacy and limits",
        blocks: [
          { kind: "p", text: "Anonymous visitors get three free analyses and signed-in users get ten a day. Pasted abstracts and uploaded PDFs stay private to that account or browser session, while arXiv and DOI papers are shared so their analyses can be reused. Anonymous sessions are only created by endpoints that need one, so health checks and crawlers never write to the database. Signing in moves a session's private papers onto the account." },
          { kind: "p", text: "Authentication supports email and password, Google OAuth and password reset by email. Every response carries a request ID that appears on each structured log line it produced, which makes failures traceable across the stack." },
        ],
      },
      {
        heading: "Engineering and deployment",
        blocks: [
          { kind: "table", head: ["Area", "Approach"], rows: [
            ["Hosting", "React client on Vercel; API and PostgreSQL on Render"],
            ["Database", "Numbered Drizzle migrations, applied automatically on server start"],
            ["Local development", "Embedded PostgreSQL starts automatically when none is running"],
            ["Security", "Content Security Policy restricting API origins; secrets kept out of the repository"],
            ["Testing", "Unit tests, plus Playwright end-to-end and accessibility tests with a mocked API"],
            ["CI", "Lint, unit tests, build and browser tests on every push and pull request"],
          ] },
        ],
      },
    ],
  },

  "podcastgen-agent": {
    overview: [
      "PodcastGen-Agent turns a single topic into a complete podcast episode, with no human in the loop. It researches the topic, writes a host–guest conversation, critiques and revises the script, voices each speaker, generates music and mixes everything into an MP3.",
      "It uses only open-source models and is designed for free-tier GPUs such as Google Colab and Kaggle. 4-bit quantization and careful memory management keep the whole pipeline within about 6 GB of GPU memory.",
    ],
    facts: [
      { label: "Orchestration", value: "LangGraph with SQLite checkpointing" },
      { label: "Script model", value: "Qwen2.5-7B-Instruct (4-bit, bitsandbytes)" },
      { label: "Speech", value: "Coqui XTTS-v2, eSpeak fallback" },
      { label: "Music", value: "MusicGen via Hugging Face Transformers" },
      { label: "Runs on", value: "Colab or Kaggle T4, about 6 GB VRAM" },
    ],
    sections: [
      {
        heading: "Agent workflow",
        blocks: [
          { kind: "flow", steps: ["Research", "Script generation", "Script critic", "Voice synthesis (per segment)", "Music generation", "Audio assembly"], caption: "The LangGraph state machine. The critic can send the script back for a rewrite, and voice synthesis loops over dialogue segments." },
          { kind: "p", text: "The workflow is a stateful LangGraph graph. After each node, a conditional edge checks for errors and routes to a dedicated failure node instead of crashing. The critic node scores the draft script and either approves it for voicing or sends it back to the script generator with feedback. Voice synthesis then loops over each dialogue segment before music generation and final assembly." },
        ],
      },
      {
        heading: "Research sources",
        blocks: [
          { kind: "table", head: ["Provider", "API key", "Used for"], rows: [
            ["Wikipedia", "No", "General topics and stable summaries"],
            ["arXiv", "No", "AI, ML and technical papers"],
            ["Tavily", "Yes", "Agent-style web search"],
            ["Brave Search", "Yes", "General web search"],
            ["DuckDuckGo", "No", "Last-resort fallback"],
          ], caption: "Providers run in a configurable order; any without a key are skipped." },
        ],
      },
      {
        heading: "Voices and audio",
        blocks: [
          { kind: "list", items: [
            "Host and guest get distinct XTTS-v2 preset voices, or can be cloned from 6–30 second reference recordings.",
            "XTTS splits sentences for more natural prosody, with optional abbreviation expansion (for example, AI to A.I.).",
            "MusicGen writes intro and outro music, and pydub and FFmpeg mix it with the dialogue.",
            "If XTTS or MusicGen cannot load, the pipeline falls back to eSpeak speech and generated musical stings, so a run still produces an MP3.",
          ] },
        ],
      },
      {
        heading: "Reproducibility and observability",
        blocks: [
          { kind: "p", text: "Runs can be seeded for reproducibility and resumed after interruption thanks to LangGraph's SQLite checkpoints. Each run writes its own output folder containing the segment audio, the transcript, an RSS feed and a run manifest with per-node timings and an estimated GPU cost, so a bad episode can be traced to the stage where it went wrong." },
          { kind: "code", text: "python -m podcast_gen_agent.main \"The Future of AI\" --duration 10 --seed 42\npython -m podcast_gen_agent.main --resume <run_id>", caption: "Generating and resuming an episode." },
          { kind: "p", text: "A small FastAPI service exposes health and readiness checks for Docker deployments. The test suite covers the graph, research sources, audio utilities, voice fallback and state handling." },
        ],
      },
    ],
  },

  "language-systems": {
    overview: [
      "Language Systems Lab is independent research on constraint-aware fine-tuning for high-stakes text, where standard methods tend to lose information that matters. It contains two projects: AmbiGov, which simplifies legal and bureaucratic text without dropping binding details, and ClicNotes, which summarises clinical discharge notes on consumer hardware.",
    ],
    facts: [
      { label: "Models", value: "T5 and BART (AmbiGov); Llama 3 8B (ClicNotes)" },
      { label: "Fine-tuning", value: "Custom composite loss; QLoRA with PEFT and TRL" },
      { label: "Evaluation", value: "Element recall, ROUGE-1/2/L, METEOR" },
      { label: "Hardware", value: "RTX 3060 (6 GB) with gradient checkpointing" },
    ],
    sections: [
      {
        heading: "AmbiGov: simplifying legal text without losing obligations",
        blocks: [
          { kind: "p", text: "Simplification models are usually trained for fluency, and they routinely drop the details that give legal text its meaning: dates that set deadlines, modal verbs such as \"shall\" that set the strength of an obligation, and conditions such as \"unless\" that define exceptions. AmbiGov penalises those omissions directly during training." },
          { kind: "flow", steps: ["Extract critical elements from the source", "Generate a simplified draft (T5/BART)", "Compare elements in draft and source", "Weight the penalty by section"], caption: "How the omission penalty is computed." },
          { kind: "code", text: "L_total = L_lm × w_section + α × L_omission", caption: "Composite loss: cross-entropy scaled by section weight (e.g. deadlines 2.0, general text 0.8), plus a weighted penalty for missing elements (α = 0.3)." },
          { kind: "table", head: ["Metric", "Result"], rows: [
            ["Critical element recall", "94.2%"],
            ["Date preservation", "97.1%"],
            ["Compression ratio", "0.58"],
            ["Readability improvement", "+4.2 grade levels"],
          ] },
          { kind: "table", head: ["Omission weight α", "Element recall", "Compression"], rows: [
            ["0.0", "71.3%", "0.42"],
            ["0.3", "94.2%", "0.58"],
            ["0.5", "96.1%", "0.73"],
          ], caption: "Ablation: a higher α preserves more elements but compresses less. α = 0.3 balances the two." },
          { kind: "p", text: "Example. Before (grade 16): \"The applicant shall submit Form 1040-EZ no later than April 15, 2024, unless a valid extension has been filed pursuant to Section 6081.\" After (grade 8): \"Submit Form 1040-EZ by April 15, 2024. You can file for an extension under Section 6081.\" The form number, deadline, section reference and extension condition are all preserved." },
        ],
      },
      {
        heading: "ClicNotes: clinical summarisation on a 6 GB GPU",
        blocks: [
          { kind: "p", text: "Discharge notes are long and unstructured, which adds work for the clinicians who read them next. ClicNotes fine-tunes Llama 3 8B to turn them into structured summaries covering the chief complaint, hospital course and discharge plan." },
          { kind: "list", items: [
            "QLoRA: the base model is loaded in 4-bit NF4 with bitsandbytes and trained through low-rank adapters with PEFT, so the full weights are never updated.",
            "Training uses TRL's SFTTrainer with gradient checkpointing and FlashAttention 2 to fit long clinical contexts in memory.",
            "Data loaders support the open Asclepius dataset, credentialed MIMIC-III notes and custom data.",
            "Section-aware prompts guide extraction of each part of the summary.",
            "Evaluation with ROUGE-1/2/L and METEOR against reference summaries.",
          ] },
          { kind: "p", text: "Example. Input: a 65-year-old man with hypertension and type 2 diabetes presents with chest pain, troponin 2.5; catheterisation shows 90% LAD stenosis treated with a drug-eluting stent. Output: chief complaint, chest pain; hospital course, NSTEMI treated with PCI to the LAD; discharge, stable with cardiology follow-up in two weeks." },
        ],
      },
    ],
  },
};
