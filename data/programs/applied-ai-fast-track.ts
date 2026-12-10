import type { AppliedAIProgramData } from './applied-ai'

export const appliedAIFastTrackData: AppliedAIProgramData = {
  id: 'applied-ai-engineering-fast-track',
  slug: 'applied-ai-engineering-fast-track',
  title: 'Applied AI Engineering — Fast-Track',
  tagline: 'Engineer complete AI systems in 7 focused months.',
  label: '02 · APPLIED AI ENGINEERING — FAST-TRACK',
  heroDescription:
    'The streamlined 7-month version of our Applied AI Engineering Program. Built for university students, graduates, and developers in Pakistan who want the full 6-phase engineering stack — from Python and PostgreSQL to PyTorch, Transformers, RAG, and MLOps — at a flat PKR 5,000/month.',
  formUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSc8N15slSrE-VQpqqkPzJP1behAmdR3Nxtj65_sFdbbw8DKYg/viewform',
  metadata: {
    duration: '7 Months',
    phasesCount: '6 Phases',
    monthlyRate: 'PKR 5,000 / Mo',
    format: 'Project-Based',
    mentorship: 'Mentor-Guided',
    cohortSize: 'Max 6–8 Students',
  },
  whatIs: {
    heading: 'What Is Applied AI Engineering — Fast-Track?',
    paragraphs: [
      'Applied AI Engineering — Fast-Track is the accelerated, 7-month edition of INFERENCE Lab’s Applied AI Engineering Program, preserving all six technical phases while focusing strictly on high-signal, production-relevant tools and engineering workflows.',
      'Designed around the realities of Pakistan’s tech and university ecosystem, it fits cleanly within two academic semesters or a focused career transition window — taking you from reliable Python and SQL engineering through Classical ML, PyTorch, Hugging Face Transformers, FastAPI LLM/RAG applications, and Dockerized cloud deployment.',
      'Instead of paying a lump sum upfront or spending over a year on disconnected theory, you progress phase-by-phase at PKR 5,000/month and ship six progressively stronger capstone systems to your public GitHub portfolio.',
    ],
    lifecycleSteps: [
      'ENGINEERING',
      'DATA',
      'MACHINE LEARNING',
      'DEEP LEARNING & NLP',
      'LLM ENGINEERING',
      'DEPLOYMENT',
      'PRODUCTION AI SYSTEM',
    ],
  },
  audience: {
    heading: 'Who Is the 7-Month Fast-Track For?',
    intro:
      'Built for motivated learners across Pakistan who already know basic programming and want to reach production AI engineering readiness faster without sacrificing engineering standards.',
    prerequisite: 'Recommended starting point: Basic Python syntax and programming fundamentals are required.',
    cards: [
      {
        title: 'CS / SE / AI University Students',
        description:
          'Students preparing for Final Year Projects (FYPs), technical internships, or graduation who want production AI systems on GitHub within 7 months.',
      },
      {
        title: 'Recent Graduates & Job Seekers',
        description:
          'Graduates aiming to stand out in Pakistan’s competitive AI/ML job market with verifiable, deployed LLM, ML, and MLOps capstones rather than certificates alone.',
      },
      {
        title: 'Software & Backend Developers',
        description:
          'Working developers transitioning into AI engineering who want a focused, no-fluff path into PyTorch, RAG pipelines, FastAPI AI services, and Docker deployment.',
      },
      {
        title: 'Data & ML Learners',
        description:
          'Learners familiar with notebooks or Kaggle who want disciplined software engineering, MLflow experiment tracking, CI/CD, and cloud monitoring.',
      },
      {
        title: 'Budget-Conscious Serious Builders',
        description:
          'Learners seeking direct mentor code reviews and small-cohort guidance at an accessible flat PKR 5,000/month phase-by-phase fee.',
      },
    ],
  },
  domains: {
    heading: 'What You Will Learn',
    items: [
      {
        number: '01',
        title: 'Engineering Foundations',
        topics: 'Python engineering · Type hints · Dataclasses · OOP · Clean code · Error handling & Logging · Linux & Bash · Git & GitHub · SQL & PostgreSQL',
      },
      {
        number: '02',
        title: 'Data Engineering & Visualization',
        topics: 'NumPy · Pandas · Matplotlib · Seaborn · Descriptive statistics · Probability · Hypothesis testing (t-tests, Chi-square) · Correlation · Feature encoding',
      },
      {
        number: '03',
        title: 'Machine Learning Engineering',
        topics: 'Scikit-learn · Pipelines & ColumnTransformer · Classification & Regression · ROC-AUC & F1 · GridSearchCV · SMOTE · MLflow tracking & registry',
      },
      {
        number: '04',
        title: 'Deep Learning & NLP',
        topics: 'Neural networks · PyTorch Tensors & Autograd · CNNs & Transfer learning · RNN & LSTM basics · Transformers & Self-attention · BERT & XLM-RoBERTa · Whisper ASR',
      },
      {
        number: '05',
        title: 'AI Systems & LLM Engineering',
        topics: 'Production FastAPI & Pydantic · OpenAI, Anthropic & open weights · Structured JSON outputs · Guardrails · ChromaDB · RAG evaluation · Tool use & ReAct Agents',
      },
      {
        number: '06',
        title: 'MLOps & Deployment',
        topics: 'Docker & Multi-stage builds · Docker Compose · GitHub Actions CI/CD · Render & AWS · Health checks & Rollback · Prometheus & Grafana monitoring',
      },
    ],
  },
  phases: [
    {
      number: 'PHASE 0',
      title: 'Engineering Foundations',
      duration: '1 MONTH',
      monthlyFee: 'PKR 5,000 / month',
      fee: 'PKR 5,000 phase total',
      description: 'Build the software engineering foundation required for practical AI development.',
      skills: [
        'Python engineering (Type hints, Dataclasses & Object-oriented programming)',
        'Clean code, Modular design, Error handling & Logging',
        'File I/O & Serialization',
        'Linux terminal & Bash basics',
        'Git & GitHub team workflows',
        'Relational Databases, SQL & PostgreSQL',
      ],
      project: {
        title: 'Student Record Management System',
        description:
          'A PostgreSQL-backed application with a CLI interface, relational schema, CRUD operations, type validation, and automated CSV export.',
      },
    },
    {
      number: 'PHASE 1',
      title: 'Data Engineering & Visualization',
      duration: '1 MONTH',
      monthlyFee: 'PKR 5,000 / month',
      fee: 'PKR 5,000 phase total',
      description: 'Learn how to turn raw data into reliable, understandable datasets for analysis and machine learning.',
      skills: [
        'NumPy & Pandas (Vectorized operations, DataFrames & Series)',
        'Matplotlib & Seaborn visualization',
        'Descriptive statistics & Probability distributions',
        'Hypothesis testing (t-tests, Chi-square)',
        'Correlation analysis',
        'Data cleaning & Missing value imputation',
        'Data transformation & Feature encoding',
      ],
      project: {
        title: 'Exploratory Data Analysis (EDA) Project',
        description:
          'Data analysis on a real-world dataset with statistical hypothesis testing, visualizations, PostgreSQL integration, and a short technical report.',
      },
    },
    {
      number: 'PHASE 2',
      title: 'Machine Learning Engineering',
      duration: '1.5 MONTHS',
      monthlyFee: 'PKR 5,000 / month',
      fee: 'PKR 7,500 phase total',
      description: 'Move from studying machine learning algorithms to building complete, reproducible machine learning workflows.',
      skills: [
        'Scikit-learn architecture, Pipelines & ColumnTransformer',
        'Classification & Regression algorithms (including Linear regression)',
        'Feature engineering & Feature scaling',
        'Model evaluation (Precision, Recall, F1, ROC-AUC)',
        'Cross-validation & Hyperparameter tuning (GridSearchCV, RandomizedSearch)',
        'Handling imbalanced data (SMOTE, class weights)',
        'MLflow experiment tracking, model registry & Versioning',
      ],
      project: {
        title: 'End-to-End Machine Learning Pipeline',
        description:
          'Compare multiple ML algorithms, track experiments with MLflow, log metrics and artifacts, save the production model, and prepare it for real-time inference.',
      },
    },
    {
      number: 'PHASE 3',
      title: 'Deep Learning & NLP',
      duration: '1.5 MONTHS',
      monthlyFee: 'PKR 5,000 / month',
      fee: 'PKR 7,500 phase total',
      description:
        'Develop practical experience with neural networks, modern deep learning architectures, NLP, transformers, and model fine-tuning.',
      skills: [
        'Neural networks, Backpropagation, Gradient descent & Optimization (with a short RNN & LSTM introduction)',
        'PyTorch Tensors, Autograd & Training loops',
        'Convolutional Neural Networks (CNNs) & Transfer learning with pretrained vision models',
        'Transformer architecture, Self-attention, BERT & GPT model families',
        'Hugging Face Transformers & Datasets ecosystem',
        'Fine-tuning XLM-RoBERTa & BERT models',
        'Speech AI (Whisper ASR)',
      ],
      project: {
        title: 'Fine-Tuned Transformer System',
        description:
          'Fine-tune an open-source Transformer on specialized text/audio data, publish evaluation reports with model cards, and provide a runnable inference pipeline.',
      },
    },
    {
      number: 'PHASE 4',
      title: 'AI Systems & LLM Engineering',
      duration: '1 MONTH',
      monthlyFee: 'PKR 5,000 / month',
      fee: 'PKR 5,000 phase total',
      description: 'Learn how modern language models are integrated into complete, resilient AI applications.',
      skills: [
        'Production FastAPI & Pydantic schemas (Async endpoints, API authentication)',
        'LLM APIs (OpenAI, Anthropic, open weights), Structured outputs & JSON enforcement',
        'Token management & Prompt engineering (few-shot, CoT)',
        'LLM failure modes & Guardrails',
        'Text embeddings, Similarity search & Vector databases (ChromaDB)',
        'Retrieval-Augmented Generation (RAG) pipelines, Chunking & Evaluation',
        'Function calling, Tool use & basic AI Agents (ReAct framework)',
      ],
      project: {
        title: 'Complete Production AI Application',
        description:
          'A domain-specific RAG chatbot or NLP system with a FastAPI backend and interactive Streamlit UI, integrated with vector search and deployed publicly.',
      },
    },
    {
      number: 'PHASE 5',
      title: 'MLOps & Deployment',
      duration: '1 MONTH',
      monthlyFee: 'PKR 5,000 / month',
      fee: 'PKR 5,000 phase total',
      description:
        'Learn how to move AI systems from development environments into reproducible, monitored, deployable cloud services.',
      skills: [
        'Docker containerization, Dockerfiles & Multi-stage builds',
        'Docker Compose & Multi-container services (volumes & networking)',
        'GitHub Actions CI/CD pipelines',
        'Cloud deployment (Render, AWS)',
        'Health checks & Automated rollback',
        'Secrets management & Environment isolation',
        'Structured logging, Prometheus metrics, Grafana dashboards & Model monitoring in production',
      ],
      project: {
        title: 'Production-Grade Containerized AI System',
        description:
          'A fully containerized, cloud-deployed AI service with automated CI/CD pipelines, live health monitoring, Grafana metrics, and architectural documentation.',
      },
    },
  ],
  projectDriven: {
    heading: 'Six Phases. Six Verifiable Systems in 7 Months.',
    copy:
      'Like our flagship 12.5-month program, the Fast-Track is built around real implementation rather than passive video watching or certificate collection. Every phase ends with a concrete capstone submitted and reviewed through GitHub pull requests.\n\nBy month seven, your public portfolio demonstrates clear progression from PostgreSQL CLI systems and MLflow pipelines to fine-tuned Transformers, RAG backends, and Prometheus-monitored Docker deployments.',
  },
  engineeringWorkflow: {
    heading: 'Not Just Models. Complete Systems.',
    copy: 'Every phase reinforces the full AI application lifecycle — moving cleanly from raw data and reproducible experiments to FastAPI services, Docker containers, CI/CD, and production observability.',
    steps: [
      'PROBLEM',
      'DATA',
      'MODEL',
      'APPLICATION',
      'API',
      'DEPLOYMENT',
      'MONITORING',
      'IMPROVEMENT',
    ],
  },
  outcomes: {
    heading: 'What You Build in 7 Months',
    items: [
      {
        title: 'Engineering Foundation',
        description: 'Type-safe Python, Git workflows, Linux/Bash basics, SQL, and PostgreSQL CLI systems.',
      },
      {
        title: 'Data & ML Pipeline',
        description: 'Statistical EDA on real datasets plus reproducible Scikit-learn & MLflow experiment pipelines.',
      },
      {
        title: 'Deep Learning & Speech/NLP',
        description: 'PyTorch training loops, CNN transfer learning, fine-tuned BERT/XLM-RoBERTa, and Whisper ASR.',
      },
      {
        title: 'LLM & RAG Applications',
        description: 'FastAPI backends, ChromaDB vector search, guardrails, RAG evaluation, and ReAct agents.',
      },
      {
        title: 'Cloud & MLOps Stack',
        description: 'Multi-stage Docker builds, Compose, GitHub Actions CI/CD, Render/AWS hosting, and Grafana metrics.',
      },
      {
        title: 'Public Engineering Portfolio',
        description: 'Six documented capstones, model cards, and live deployed endpoints verifiable by technical recruiters.',
      },
    ],
  },
  careers: {
    heading: 'Where Can This Lead?',
    intro:
      'The 7-month Fast-Track builds practical, portfolio-backed readiness for technical roles across Pakistan’s local software houses, remote international AI teams, and freelance engineering engagements.',
    roles: [
      {
        title: 'Applied AI Engineer',
        description: 'Design, integrate, and ship practical AI features, RAG systems, and ML services into production apps.',
      },
      {
        title: 'Machine Learning Engineer',
        description: 'Build reproducible training, evaluation, and inference pipelines with Scikit-learn, PyTorch, and MLflow.',
      },
      {
        title: 'LLM & RAG Systems Developer',
        description: 'Engineer reliable FastAPI backends, structured outputs, vector databases, and tool-using AI agents.',
      },
      {
        title: 'Junior MLOps Engineer',
        description: 'Containerize models with Docker, automate releases via GitHub Actions, and monitor production APIs.',
      },
      {
        title: 'NLP & Speech AI Developer',
        description: 'Fine-tune multilingual Transformers like XLM-RoBERTa and deploy Whisper-based speech workflows.',
      },
      {
        title: 'AI-Focused Full-Stack / Backend Dev',
        description: 'Combine clean Python backend architecture and PostgreSQL with modern generative AI capabilities.',
      },
    ],
    footnote:
      'Want extra time per phase for deeper research theory, SQLAlchemy ORM, Qdrant, and extended practice? Explore our 12.5-month Applied AI Engineering Program.',
  },
  structure: {
    heading: 'How the Program Works',
    items: [
      {
        title: 'Live Weekend Sessions',
        description: 'Interactive mentor-led Saturday and Sunday sessions covering core concepts, live coding, and architectural trade-offs.',
      },
      {
        title: 'GitHub PR Submissions',
        description: 'Assignments and phase capstones are submitted through GitHub pull requests and reviewed for code quality and reproducibility.',
      },
      {
        title: 'Phase Gate Assessments',
        description: 'Students complete each phase’s capstone evaluation before progressing, ensuring zero knowledge gaps in the compressed timeline.',
      },
      {
        title: 'Focused Pacing',
        description: 'Streamlined curriculum trims redundant overlap while retaining every core production tool required by modern AI teams.',
      },
    ],
  },
  cohortModel: {
    heading: 'Fast-Track Pace. Small Cohorts.',
    description:
      'Because the 7-month curriculum moves briskly through six engineering phases, cohorts are kept strictly small so mentors can review every pull request and unblock you quickly.',
    badge: 'MAXIMUM 6–8 STUDENTS PER COHORT',
  },
  investment: {
    heading: 'Program Investment',
    intro:
      'The program is divided into six phases. Students pay phase-by-phase rather than committing to the full program upfront — at a flat PKR 5,000/month across every phase.',
    phases: [
      {
        phase: 'Phase 0 · Engineering Foundations',
        duration: '1 month',
        monthlyFee: 'PKR 5,000',
        totalFee: 'PKR 5,000',
      },
      {
        phase: 'Phase 1 · Data Engineering & Visualization',
        duration: '1 month',
        monthlyFee: 'PKR 5,000',
        totalFee: 'PKR 5,000',
      },
      {
        phase: 'Phase 2 · Machine Learning Engineering',
        duration: '1.5 months',
        monthlyFee: 'PKR 5,000',
        totalFee: 'PKR 7,500',
      },
      {
        phase: 'Phase 3 · Deep Learning & NLP',
        duration: '1.5 months',
        monthlyFee: 'PKR 5,000',
        totalFee: 'PKR 7,500',
      },
      {
        phase: 'Phase 4 · AI Systems & LLM Engineering',
        duration: '1 month',
        monthlyFee: 'PKR 5,000',
        totalFee: 'PKR 5,000',
      },
      {
        phase: 'Phase 5 · MLOps & Deployment',
        duration: '1 month',
        monthlyFee: 'PKR 5,000',
        totalFee: 'PKR 5,000',
      },
    ],
    fullProgramTotal: 'PKR 35,000',
    fullProgramDuration: '7 months',
    paymentNote:
      'Fees are due at the start of each month. Payment is accepted through JazzCash, Easypaisa, or direct bank transfer. Payment plans discussed during the application interview.',
  },
  policies: [
    {
      title: 'Progression & Gate Assessments',
      content:
        'Students must pass a practical gate assessment at the conclusion of each phase before advancing to the next phase.',
    },
    {
      title: 'Attendance & Session Recordings',
      content:
        'Live sessions are held every Saturday and Sunday. Recordings are provided for missed sessions. Consistent absence beyond two consecutive sessions may result in suspension.',
    },
    {
      title: 'Assignment Submissions',
      content:
        'Assignments are submitted exclusively through GitHub pull requests to the INFERENCE Lab organization. Email submissions are not accepted.',
    },
    {
      title: 'Refund Policy',
      content:
        'No refund is available after the second session of a phase. Each phase is billed independently.',
    },
    {
      title: 'Certificates & Verification',
      content:
        'A completion certificate is issued at the end of each phase. Certificates include a QR-verified link to the student’s deployed project and GitHub repository.',
    },
  ],
  faqs: [
    {
      question: 'How is the 7-Month Fast-Track different from the 12.5-Month Applied AI Engineering Program?',
      answer:
        'Both programs follow the exact same 6-phase engineering progression (Foundations, Data, ML, Deep Learning & NLP, LLM Systems, and MLOps). The 7-month Fast-Track concentrates on the core high-signal tools at a faster pace and a flat PKR 5,000/month (PKR 35,000 total), whereas the 12.5-month track offers extended practice time, deeper statistics (ANOVA), SQLAlchemy ORM, Qdrant, and multi-step agent memory (PKR 99,000 total).',
    },
    {
      question: 'Do I need prior programming experience to join?',
      answer:
        'Yes. Basic Python syntax and programming fundamentals are expected before entering the Fast-Track so you can keep up with the 1-month Phase 0 pace. Complete beginners with zero coding background should start with the AI Builder Program.',
    },
    {
      question: 'Do I have to pay PKR 35,000 upfront?',
      answer:
        'No. The program is divided into six phases and students pay phase-by-phase (PKR 5,000/month, due at the start of each month) rather than committing to the full program upfront. JazzCash, Easypaisa, and direct bank transfers are accepted.',
    },
    {
      question: 'Will I still learn LLMs, RAG, Transformers, and MLOps in 7 months?',
      answer:
        'Yes. Phase 3 covers PyTorch, Transformers, fine-tuning BERT/XLM-RoBERTa, and Whisper ASR; Phase 4 covers production FastAPI, LLM APIs, ChromaDB, RAG evaluation, and ReAct agents; Phase 5 covers Docker, Docker Compose, GitHub Actions CI/CD, Render/AWS, Prometheus, and Grafana.',
    },
    {
      question: 'Is this suitable for university students doing a Final Year Project (FYP)?',
      answer:
        'Yes. The 7-month timeline and PKR 5,000/month fee structure are specifically well-suited for CS, SE, and AI university students in Pakistan who want structured guidance to ship production-quality projects alongside their degree.',
    },
    {
      question: 'Do I receive a verifiable certificate?',
      answer:
        'Yes. Completing each phase’s capstone and gate assessment earns an official INFERENCE Lab certificate verifiable via QR code on our verification portal.',
    },
    {
      question: 'Is employment guaranteed after completing the program?',
      answer:
        'No. We do not sell job guarantees. The program equips you with deployed systems, GitHub pull-request history, model cards, and real engineering experience that stand up to technical interviews.',
    },
  ],
}
