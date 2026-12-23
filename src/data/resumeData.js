export const RESUME_PDF_PATH = '/Dhyey_Desai_Resume.pdf';

export const education = [
  {
    school: 'University of Southern California',
    period: 'Aug 2024 \u2013 May 2026',
    degree: 'Master of Science, Applied Data Science',
    gpa: 'GPA: 3.76',
    coursework: 'Foundations of Data Management, Machine Learning for Data Science, Foundations and Applications of Data Mining',
  },
  {
    school: 'Manipal University Jaipur, Rajasthan',
    period: 'Jul 2020 \u2013 May 2024',
    degree: 'Bachelor of Technology, Computer Science and Engineering',
    gpa: 'GPA: 3.85',
    coursework: 'Data Science And Machine Learning, Image Processing And Pattern Analysis, Artificial Intelligence, Regression Analysis And Forecasting',
  },
];

export const technicalSkills = [
  { category: 'Languages & Engineering', items: 'Python, SQL, Java, Scala, TypeScript, FastAPI, Pydantic, REST APIs, pytest, Ruff, Mypy, Git' },
  { category: 'AI / ML', items: 'RAG, hybrid retrieval (BM25 + dense), reranking, LangGraph, LlamaIndex, MCP, agent workflows, QLoRA fine-tuning, PyTorch, TensorFlow, Hugging Face, scikit-learn, XGBoost, Spark' },
  { category: 'LLM Evaluation', items: 'Model bake-offs, blind LLM judges, prompt evaluation, citation checks, fixed-set recall and nDCG tests, cost and latency benchmarking' },
  { category: 'Data, Cloud & MLOps', items: 'AWS (Bedrock, Lambda, Aurora PostgreSQL, S3, SQS), Azure Container Apps, Docker, GitHub Actions, GitLab CI, PostgreSQL, pgvector, Chroma, Redis, Firebase, MongoDB' },
  { category: 'AI-Native Delivery', items: 'Cursor, Claude, GitHub Copilot, Ollama' },
];

export const experience = [
  {
    company: 'Momentuum Blue (A Coforge Company)',
    location: 'Princeton, New Jersey',
    label: 'Cross-Industry Enterprise AI',
    role: 'Associate Forward Deployed Engineer',
    period: 'Aug 2026 \u2013 Present',
    current: true,
    project: 'Momentuum Blue enterprise AI delivery',
    // `brief` is the compact version used in the chatbot prompt (src/data/qaContext.js).
    brief: 'Card-dispute copilot (rules + Jev ranker + LLM, human approval before any case; Azure Container Apps guide); policy RAG over 100 versioned documents (hybrid BM25 + dense, Matryoshka search, Cohere reranking, restricted-document checks) scored in CI: recall@5 1.0, nDCG 0.96, zero restricted-document leaks on 36 questions; claims-intake API, task tracker, support-ticket service (3 core workflows); local-first inference; demoing and customer engagement training.',
    bullets: [
      'Built a human-in-the-loop card-dispute copilot that turns a customer complaint into a cited dispute draft, classified by rules, a Jev ranker, and an LLM call, with no case created without human approval.',
      'Containerized the copilot and wrote its Azure Container Apps deployment layout and guide.',
      'Built a policy RAG system over 100 versioned documents, with hybrid BM25 and dense retrieval, Matryoshka two-stage search, Cohere reranking, and restricted-document access checks.',
      'Scored the RAG system with a fixed evaluation harness gated in CI: recall@5 of 1.0, nDCG of 0.96, and zero restricted-document leaks on a 36-question set.',
      'Shipped a claims-intake API, a task tracker, and a support-ticket service through tests, code review, static typing, and CI, supporting 3 core workflows.',
      'Designed deployments that keep inference local when a cloud call is unnecessary, with a swappable model and data store, and completed demoing and customer engagement training.',
    ],
    stack: 'Python, LangGraph, FastAPI, ChromaDB, pgvector, BM25 hybrid retrieval, Cohere reranking, local Gemma models, pytest, Docker, Azure Container Apps, GitLab CI',
  },
  {
    company: 'Starcycle',
    location: 'United States',
    label: 'LegalTech',
    brief: 'Slack RAG assistant (incremental sync, Vue front end, PII redaction); CRM sync planning with staged, payload-validating sync; state-by-state closure reference used by operations for wind-downs.',
    role: 'Data Science Intern',
    period: 'Feb 2026 \u2013 May 2026',
    bullets: [
      'Built a Slack RAG assistant for internal Q&A, summaries, and insights, with incremental sync, a Vue front end, and PII redaction. Answers returned in seconds and cut manual information requests.',
      'Planned the CRM sync, including API research, webhooks, and field mapping, and designed a staged sync that validates payloads before production.',
      'Built the state-by-state closure reference the operations team uses for wind-downs, with exports that reduced manual matching.',
    ],
  },
  {
    company: 'Onawa Pet',
    location: 'United States',
    label: 'PetTech',
    brief: 'RAG assistant with OpenAI function calling + Firebase over 500+ voice notes (3 dashboards); transcription and summarization pipeline cutting manual review 60% across 200+ audio files; Scala + Redis chart engine (45% faster renders).',
    role: 'AI/ML Engineer Intern',
    period: 'May 2025 \u2013 Jul 2025',
    link: { label: 'pet-voice-notes on GitHub', url: 'https://github.com/dhyeynala/pet-voice-notes' },
    bullets: [
      'Built a RAG assistant with OpenAI function calling and Firebase over 500+ voice notes, delivering pet health analytics across 3 dashboards.',
      'Developed a transcription and summarization pipeline that cut manual document review time 60% across 200+ audio files.',
      'Engineered a Scala chart engine with Redis caching that cut chart render time 45% for 100+ daily queries.',
    ],
  },
  {
    company: 'Genpact',
    location: 'India',
    label: 'IT Consulting / Digital Transformation',
    brief: 'GPT-based conversational assistant for querying several purchase orders in one conversation; prompt checks for accuracy, relevance, and robustness before release.',
    role: 'Generative AI Engineer Intern',
    period: 'Apr 2024 \u2013 Jun 2024',
    bullets: [
      'Built a GPT-based conversational assistant so staff could query several purchase orders in one conversation instead of opening each document.',
      'Wrote prompt checks for accuracy, relevance, and robustness, run before release.',
    ],
  },
];

// The five featured AI projects from the resume. The full portfolio is in projectsData.js.
export const resumeProjects = [
  {
    name: 'Model Grand Prix',
    link: 'https://github.com/DHYEY166/model-grand-prix',
    bullets: [
      'Winning entry of the AWS re:Invent 2026 Attendee Hackathon (one-hour build, 50 participants), built with Next.js, TypeScript, and Amazon Bedrock.',
      'Races four Bedrock models in parallel on the same prompt, tracks latency, tokens, and true cost including JSON-repair retries, scores answers with a blind judge, and names the model to ship.',
    ],
  },
  {
    name: 'Bedrock model bake-off',
    link: 'https://github.com/DHYEY166/bedrock-model-bakeoff',
    bullets: [
      'Python, Amazon Bedrock, Streamlit harness that runs one labeled task across seven Bedrock models and scores accuracy, valid JSON, true cost, and p50/p95 latency.',
      'On 74 synthetic card-dispute cases, gpt-oss-20b was the ship pick at 97.3% accuracy.',
    ],
  },
  {
    name: 'CleanStack',
    link: 'https://github.com/DHYEY166/CleanStack',
    bullets: [
      'Data-cleaning pipeline (Next.js, AWS Lambda, Aurora PostgreSQL) that profiles each upload, has Claude on Amazon Bedrock propose transform rules for a human to approve, and runs approved rules on AWS Lambda.',
      'Quality score went from 89 to 99 in the demo run.',
    ],
  },
  {
    name: 'BEACON | Emergency Decision Support for First Responders',
    link: 'https://github.com/DHYEY166/BEACON',
    bullets: [
      'Fine-tuned Gemma 4 E4B with QLoRA on 700 instruction pairs grounded in WHO, SPHERE, and IMCI protocols, returning an urgency level and actions in six languages from voice, photo, or text.',
      'Offline-capable BM25 RAG; FastAPI backend (Docker), Next.js web app, and React Native mobile app.',
    ],
  },
  {
    name: 'Onboarding copilot',
    link: 'https://github.com/DHYEY166/onboarding-copilot',
    bullets: [
      'Forward deployed engineering onboarding copilot (TypeScript, eve, Vercel) that runs discovery on customer material, maps a messy CSV onto a target schema with flagged mappings held for human approval, and shows a customer dashboard.',
      'Live eval passed 28 of 28 checks across 7 transcripts.',
    ],
  },
];

export const achievements = [
  'AWS re:Invent 2026 Attendee Hackathon \u2013 First Place: won "Prompt and Circumstance" with Model Grand Prix, a one-hour build with 50 participants.',
  'Origin Weekend: IMPACT S26 \u2013 First Place: won a USC Viterbi startup launch sprint organized with USC, Google, and TIE Hub.',
  'AWS re:Invent: All Builders Welcome Grant recipient (2025) and Alumni Advisor (2026), with the re:Invent Alumni Advisor grant.',
  'Community: writes on AWS Builder Center and supports the Central NJ AWS community.',
  'Graduate Teaching Assistant, Foundations of Data Management (DSCI 551 graduate and DSCI 351 undergraduate), USC: supported 100+ students, led weekly sections, and designed assignments with faculty.',
  "Dean's List (2023).",
  'Advanced Deep Learning Research, National University of Singapore: conducted privacy-preserving facial analysis research, improving model accuracy by 10% and reducing TensorFlow inference latency by 40% on 3\u00d7 larger batches.',
];
