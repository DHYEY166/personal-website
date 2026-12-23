export const heroText = {
  greeting: "Hello, I'm Dhyey",
  role: 'Associate Forward Deployed Engineer',
  roles: ['Forward Deployed Engineer', 'Agentic AI & RAG', 'LLM Evaluation', 'ML Researcher'],
  tagline:
    'Associate Forward Deployed Engineer at Momentuum Blue (A Coforge Company), building agentic AI, RAG pipelines, and LLM evaluation for enterprise clients. MS in Applied Data Science, USC (2026).',
};

export const infoItems = [
  { label: 'Current Role', value: 'Associate Forward Deployed Engineer, Momentuum Blue' },
  { label: 'Location', value: 'Princeton, New Jersey' },
  { label: 'Email', value: 'dvdesai06@gmail.com' },
  { label: 'Education', value: 'MS Applied Data Science, USC (GPA: 3.76)' },
];

export const aboutParagraphs = [
  'I am an Associate Forward Deployed Engineer at Momentuum Blue (A Coforge Company) in Princeton, New Jersey. I built a human-in-the-loop card-dispute copilot that turns a customer complaint into a cited dispute draft, with no case created without human approval, and a policy RAG system over 100 versioned documents with hybrid BM25 and dense retrieval, Cohere reranking, and restricted-document access checks. A fixed evaluation harness gated in CI scored the RAG system at recall@5 of 1.0, nDCG of 0.96, and zero restricted-document leaks on a 36-question set. I also shipped a claims-intake API, a task tracker, and a support-ticket service through tests, code review, static typing, and CI.',
  'I graduated with an MS in Applied Data Science from USC (GPA: 3.76) in May 2026, where I was a graduate teaching assistant for DSCI 551 and DSCI 351, supporting 100+ students. Before Momentuum Blue, I was a Data Science Intern at Starcycle, a legal-tech company, where I built a Slack RAG assistant with PII redaction, planned a CRM sync that validates payloads before production, and built the state-by-state closure reference the operations team uses. At Onawa Pet, I built a RAG assistant over 500+ voice notes with OpenAI function calling and Firebase, and a transcription and summarization pipeline that cut manual document review time by 60%. At Genpact, I built a GPT-based conversational assistant for querying several purchase orders in one conversation.',
  'I work mainly in Python and SQL with LangGraph, hybrid retrieval (BM25 + dense), reranking, and LLM evaluation, and ship with FastAPI, Docker, and AWS. Selected projects:',
];

export const aboutBullets = [
  'Model Grand Prix \u2014 winning entry of the AWS re:Invent 2026 Attendee Hackathon (a one-hour build, 50 participants): races four Amazon Bedrock models on one prompt and names the one to ship by latency, tokens, true cost, and a blind judge.',
  'Bedrock model bake-off \u2014 a harness that runs one labeled task across seven Bedrock models; on 74 synthetic card-dispute cases, gpt-oss-20b was the ship pick at 97.3% accuracy.',
  'BEACON \u2014 emergency decision support for community first responders: a QLoRA fine-tune of Gemma 4 E4B on WHO/SPHERE/IMCI protocols with offline-capable retrieval and spoken guidance in 6 languages.',
  'Onboarding copilot \u2014 an FDE onboarding copilot that maps a messy CSV onto a target schema with flagged mappings held for human approval; its live eval passed 28 of 28 checks.',
];

export const aboutClosing =
  'I hold four AWS certifications (Generative AI Developer Professional, Machine Learning Engineer Associate, AI Practitioner, and Cloud Practitioner), two Anthropic certifications, and AWS Partner and SpaceXSI Forward Deployed Engineer accreditations. My research appears in Diagnostics (MDPI), IEEE, and the MuRS 2026 workshop proceedings. I won first place at the AWS re:Invent 2026 Attendee Hackathon and at Origin Weekend: IMPACT S26 (USC, Google, and TIE Hub), and I am an AWS re:Invent Alumni Advisor (2026).';
