export type Lens = 'ai' | 'quant';
export type Track = Lens | 'both';

export const person = {
  name: 'Meet Babariya',
  email: 'meetbabariya001@gmail.com',
  links: {
    github: 'https://github.com/MeetBabariya',
    linkedin: 'https://www.linkedin.com/in/meet-babariya-3044b0196/',
    kaggle: 'https://www.kaggle.com/meetbabariya',
  },
  cv: { ai: '/Meet_Babariya_AI_CV.pdf', quant: '/Meet_Babariya_Quant_CV.pdf' },
} as const;

export const experience: { org: string; note: string; title: string; period: string; text: string; href?: string; link?: string; only?: Lens }[] = [
  {
    org: 'micro1', note: 'US company, remote', title: 'AI Trainer, ML Engineering (freelance)', period: 'Nov 2026 to now',
    text: 'I build coding tasks that test AI agents, each with a Docker environment, a reference solution and hidden tests. I also review agent runs to find out if a failure comes from the model or from the task.',
  },
  {
    org: 'Datacurve', note: 'Y Combinator start-up, remote', title: 'ML Benchmark Engineer (freelance)', period: 'Sep 2026 to now',
    text: 'I design the challenges used to train and test AI agents: the data, the scoring and a reference solution. More than 25 designs so far.',
    href: '/work/benchmark-design', link: 'How I design a benchmark',
  },
  {
    org: 'Jainam Broking', note: 'Surat, India', title: 'Derivatives Trader', period: 'Apr 2022 to Dec 2024', only: 'quant',
    text: 'I created and backtested trading strategies, monitored open trades, kept positions delta-neutral and prepared equity research.',
  },
  {
    org: 'Furtwangen University', note: 'Germany', title: 'B.Sc. International Business Information Systems', period: 'Mar 2025 to now',
    text: 'Current grade 1.55. Applied Mathematics, Applied Statistics, Object-oriented Programming and Financial Accounting: 1.0 each.',
  },
];

export const ranks: { event: string; what: string; result: string; rank?: number; of?: number }[] = [
  { event: 'IMC Prosperity 4', what: 'Algorithmic trading. 12th in Germany.', result: '230th', rank: 230, of: 18803 },
  { event: 'Kaggle ranking', what: 'Competitions Expert.', result: '3,393rd', rank: 3393, of: 224241 },
  { event: 'Kaggle CIBMTR', what: 'Survival prediction, team of three. Silver medal.', result: '120th', rank: 120, of: 3325 },
  { event: 'Kaggle MITSUI&CO.', what: 'Commodity price prediction. Bronze medal.', result: '165th', rank: 165, of: 1711 },
  { event: 'Kaggle Solana Skill Sprint', what: 'Predicting token outcomes from early trading data.', result: '7th' },
];

export const skills: { group: string; items: string }[] = [
  { group: 'AI and LLMs', items: 'AI agents and tool use, RAG, fine-tuning (LoRA), LLM evaluation, benchmark design, Claude and Gemini APIs' },
  { group: 'Machine learning', items: 'PyTorch, scikit-learn, Hugging Face, time series, computer vision' },
  { group: 'Quant and risk', items: 'Model validation, credit scorecards, options pricing, volatility models, delta hedging, backtesting, Value-at-Risk, portfolio optimisation' },
  { group: 'Engineering', items: 'Python, SQL, TypeScript, FastAPI, PostgreSQL, Docker, GitHub Actions, Excel and VBA' },
  { group: 'Certificates', items: 'Deep Learning Specialization (DeepLearning.AI), Applied Data Science Lab (WorldQuant University), NISM Research Analyst and Equity Derivatives (India)' },
  { group: 'Languages', items: 'English fluent (IELTS 7.0), German A1 and learning' },
];

export const archive = [
  { title: 'Financial Analyst Agent', note: 'An agent that picks its own tools for risk calculations', href: 'https://github.com/MeetBabariya/financial-analyst-agent' },
  { title: 'Excel VBA Risk Toolkit', note: 'A one-click risk report with chart', href: 'https://github.com/MeetBabariya/excel-vba-portfolio-toolkit' },
  { title: 'Black-Scholes vs Heston', note: 'Two option pricing models side by side', href: 'https://github.com/MeetBabariya/Black-Scholes-vs.-Heston-Model' },
  { title: 'Delta-Hedging Simulator', note: 'What hedging costs when volatility surprises you', href: 'https://github.com/MeetBabariya/hedging-simulator' },
];
