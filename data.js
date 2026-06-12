const PHASES = [
  { label: "Phase 1: Foundations", color: "#7C3AED", bg: "#EDE9FE", text: "#4C1D95", border: "#C4B5FD" },
  { label: "Phase 2: Data Core",   color: "#059669", bg: "#D1FAE5", text: "#064E3B", border: "#6EE7B7" },
  { label: "Phase 3: Deep Learning", color: "#D97706", bg: "#FEF3C7", text: "#78350F", border: "#FCD34D" },
  { label: "Phase 4: AI Engineer", color: "#DC2626", bg: "#FEE2E2", text: "#7F1D1D", border: "#FCA5A5" },
  { label: "Final Integration",    color: "#2563EB", bg: "#DBEAFE", text: "#1E3A8A", border: "#93C5FD" }
];

const DAYS = [
  {
    date: "13 Jun", day: "Fri", phase: 0,
    title: "Python + SQL basics",
    topics: ["Variables & Data Types", "Loops & Functions", "OOP basics", "SELECT / WHERE / ORDER BY / GROUP BY"],
    dsa: "Arrays — 2 questions",
    project: "Student Management System",
    time: "8–10 hrs",
    yt: [
      { label: "Python full course — CampusX", url: "https://www.youtube.com/watch?v=7wnove7K-ZQ" },
      { label: "SQL basics — Apna College", url: "https://www.youtube.com/watch?v=hlGoQC332VM" }
    ]
  },
  {
    date: "14 Jun", day: "Sat", phase: 0,
    title: "NumPy, Pandas & SQL joins",
    topics: ["NumPy arrays", "Pandas DataFrames", "Data collection (CSV/Excel)", "SQL JOINs (INNER, LEFT, RIGHT)"],
    dsa: "Arrays — 3 questions",
    project: "Netflix Dataset Analysis",
    time: "8–10 hrs",
    yt: [
      { label: "NumPy & Pandas — CampusX", url: "https://www.youtube.com/watch?v=r-uOLxNrNk8" },
      { label: "SQL JOINs — Kudvenkat", url: "https://www.youtube.com/watch?v=2HVMiPPuPIM" }
    ]
  },
  {
    date: "15 Jun", day: "Sun", phase: 0,
    title: "Statistics + Excel",
    topics: ["Mean / Median / Mode", "Variance & Std Dev", "Pivot Tables", "VLOOKUP & IF formulas"],
    dsa: "Arrays — 3 questions",
    project: "Sales Analysis Dashboard",
    time: "8–10 hrs",
    yt: [
      { label: "Statistics for DS — CampusX", url: "https://www.youtube.com/watch?v=LZzq1zSL1bs" },
      { label: "Excel for data analysis — Leila Gharani", url: "https://www.youtube.com/watch?v=opJgMTjcMDE" }
    ]
  },
  {
    date: "16 Jun", day: "Mon", phase: 0,
    title: "Probability & visualisation",
    topics: ["Probability rules", "Sampling & CLT", "Matplotlib", "Seaborn"],
    dsa: "Hashing",
    project: "Titanic EDA",
    time: "8–10 hrs",
    yt: [
      { label: "Probability — CampusX", url: "https://www.youtube.com/watch?v=zSHdO-b5mr8" },
      { label: "Matplotlib & Seaborn — CampusX", url: "https://www.youtube.com/watch?v=EbHi43gS1ws" }
    ]
  },
  {
    date: "17 Jun", day: "Tue", phase: 1,
    title: "Advanced stats + window fns",
    topics: ["Hypothesis testing", "A/B testing", "SQL window functions"],
    dsa: "Hashing",
    project: "A/B Testing Case Study",
    time: "8–10 hrs",
    yt: [
      { label: "Hypothesis testing — StatQuest", url: "https://www.youtube.com/watch?v=0oc49DyA3hU" },
      { label: "SQL window functions — Alex the Analyst", url: "https://www.youtube.com/watch?v=H6OTMoXjNiM" }
    ]
  },
  {
    date: "18 Jun", day: "Wed", phase: 1,
    title: "EDA deep dive",
    topics: ["Missing values", "Outlier detection", "Feature understanding", "Histograms / Heatmaps"],
    dsa: "Strings",
    project: "Customer Churn Analysis",
    time: "8–10 hrs",
    yt: [
      { label: "EDA full tutorial — CampusX", url: "https://www.youtube.com/watch?v=fHFas3_GXx0" },
      { label: "Data visualisation — Ken Jee", url: "https://www.youtube.com/watch?v=x3zAFmH2yaA" }
    ]
  },
  {
    date: "19 Jun", day: "Thu", phase: 1,
    title: "ML intro & linear regression",
    topics: ["Supervised vs unsupervised", "Linear regression", "Loss functions", "Feature scaling"],
    dsa: "Strings",
    project: "House Price Prediction",
    time: "8–10 hrs",
    yt: [
      { label: "ML playlist — CampusX", url: "https://www.youtube.com/watch?v=7uwa9aPbBRU" },
      { label: "Linear regression — StatQuest", url: "https://www.youtube.com/watch?v=nk2CQITm_eo" }
    ]
  },
  {
    date: "20 Jun", day: "Fri", phase: 1,
    title: "Classification algorithms",
    topics: ["Logistic regression", "KNN", "Accuracy / Precision / Recall / F1"],
    dsa: "Linked List",
    project: "Spam Detection",
    time: "8–10 hrs",
    yt: [
      { label: "Logistic regression — CampusX", url: "https://www.youtube.com/watch?v=XNXzVfItWGY" },
      { label: "KNN — Normalized Nerd", url: "https://www.youtube.com/watch?v=CQveSaMyEwM" }
    ]
  },
  {
    date: "21 Jun", day: "Sat", phase: 1,
    title: "Tree models + Kaggle",
    topics: ["Decision Trees", "Random Forest", "Kaggle first competition"],
    dsa: "Linked List",
    project: "Customer Segmentation",
    time: "8–10 hrs",
    yt: [
      { label: "Decision Trees — CampusX", url: "https://www.youtube.com/watch?v=gwgmSSTdiXs" },
      { label: "Random Forest — StatQuest", url: "https://www.youtube.com/watch?v=J4Wdy0Wc_xQ" }
    ]
  },
  {
    date: "22 Jun", day: "Sun", phase: 2,
    title: "Neural networks + PyTorch",
    topics: ["Perceptrons", "Backpropagation", "PyTorch basics", "Training loop"],
    dsa: "Stack",
    project: "Digit Recognition",
    time: "8–10 hrs",
    yt: [
      { label: "Deep learning — CampusX", url: "https://www.youtube.com/watch?v=ER2It2mIagI" },
      { label: "PyTorch crash course — Daniel Bourke", url: "https://www.youtube.com/watch?v=V_xro1bcAuA" }
    ]
  },
  {
    date: "23 Jun", day: "Mon", phase: 2,
    title: "CNNs",
    topics: ["Convolution & pooling", "Image classification", "Transfer learning"],
    dsa: "Queue",
    project: "Image Classifier",
    time: "8–10 hrs",
    yt: [
      { label: "CNN — Andrej Karpathy", url: "https://www.youtube.com/watch?v=LxfUGhug-iQ" },
      { label: "CNN with PyTorch — CampusX", url: "https://www.youtube.com/watch?v=pDdP0TFzsoQ" }
    ]
  },
  {
    date: "24 Jun", day: "Tue", phase: 2,
    title: "RNN, LSTM & time series",
    topics: ["Recurrent networks", "LSTM", "Time series", "Forecasting basics"],
    dsa: "Binary Search",
    project: "Stock Prediction",
    time: "8–10 hrs",
    yt: [
      { label: "LSTM — Andrej Karpathy", url: "https://www.youtube.com/watch?v=iX5V1WpxxkY" },
      { label: "Time series forecasting — Rob Mulla", url: "https://www.youtube.com/watch?v=d4Sn6ny_5LI" }
    ]
  },
  {
    date: "25 Jun", day: "Wed", phase: 2,
    title: "Transformers",
    topics: ["Attention mechanism", "Self-attention", "Encoder–Decoder", "Read: Attention is All You Need"],
    dsa: "Binary Search",
    project: "Text Summarizer",
    time: "8–10 hrs",
    yt: [
      { label: "Build GPT from scratch — Karpathy", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY" },
      { label: "Illustrated Transformer — Yannic Kilcher", url: "https://www.youtube.com/watch?v=4Bdc55j80l8" }
    ]
  },
  {
    date: "26 Jun", day: "Thu", phase: 3,
    title: "LLM fundamentals",
    topics: ["Tokens & embeddings", "Context window", "Inference", "OpenAI API"],
    dsa: "Recursion",
    project: "AI Chatbot",
    time: "8–10 hrs",
    yt: [
      { label: "LLMs explained — Andrej Karpathy", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g" },
      { label: "OpenAI API quickstart — TechWithTim", url: "https://www.youtube.com/watch?v=c-g6epk3fFE" }
    ]
  },
  {
    date: "27 Jun", day: "Fri", phase: 3,
    title: "Vector databases",
    topics: ["ChromaDB", "FAISS", "Embeddings", "Semantic search"],
    dsa: "Recursion",
    project: "Resume Search Engine",
    time: "8–10 hrs",
    yt: [
      { label: "Vector databases — Fireship", url: "https://www.youtube.com/watch?v=klTvEwg3oJ4" },
      { label: "ChromaDB tutorial — Sam Witteveen", url: "https://www.youtube.com/watch?v=QSW2L8dkaZk" }
    ]
  },
  {
    date: "28 Jun", day: "Sat", phase: 3,
    title: "RAG with LangChain",
    topics: ["Chunking strategy", "Retrieval", "Generation", "LangChain basics"],
    dsa: "Trees (basic)",
    project: "PDF Q&A System",
    time: "8–10 hrs",
    yt: [
      { label: "RAG from scratch — LangChain", url: "https://www.youtube.com/watch?v=sVcwVQRHIc8" },
      { label: "LangChain crash course — Patrick Loeber", url: "https://www.youtube.com/watch?v=LbT1yp6quS8" }
    ]
  },
  {
    date: "29 Jun", day: "Sun", phase: 3,
    title: "AI agents",
    topics: ["Tools / function calling", "ReAct pattern", "AI safety", "Prompt injection & guardrails"],
    dsa: "Trees",
    project: "Multi-Agent Research Assistant",
    time: "8–10 hrs",
    yt: [
      { label: "AI agents explained — Sam Witteveen", url: "https://www.youtube.com/watch?v=DWUdGFCVSe8" },
      { label: "LangGraph agents — LangChain", url: "https://www.youtube.com/watch?v=sCFSqU4Azmg" }
    ]
  },
  {
    date: "30 Jun", day: "Mon", phase: 4,
    title: "Final integration day",
    topics: ["Revise Python · SQL · Stats · ML · DL · LLMs", "Build GitHub portfolio (6 repos)", "Update 3 resumes (AI Eng / DS / DA)"],
    dsa: "Trees (continue)",
    project: "GitHub Portfolio + 3 Resumes",
    time: "8–10 hrs",
    yt: [
      { label: "GitHub portfolio tips — Kevin Powell", url: "https://www.youtube.com/watch?v=G3I-d0Aw7EE" },
      { label: "Data/AI resume guide — Ken Jee", url: "https://www.youtube.com/watch?v=rVA0DHKGFCY" }
    ]
  },
  {
    date: "1 Jul", day: "Tue", phase: 2,
    title: "Math foundations for ML/DL",
    topics: [
      "Linear algebra — vectors, matrices, dot products, eigenvalues",
      "Calculus — derivatives, partial derivatives, chain rule",
      "Gradient descent variants (SGD, Adam, RMSProp)",
      "Probability distributions & Bayes' theorem deep dive"
    ],
    dsa: "Graphs — BFS & DFS (3 questions)",
    project: "Backprop & gradient descent from scratch (NumPy only)",
    time: "8–10 hrs",
    yt: [
      { label: "Essence of Linear Algebra — 3Blue1Brown", url: "https://www.youtube.com/watch?v=fNk_zzaMoSs" },
      { label: "Backprop calculus — 3Blue1Brown", url: "https://www.youtube.com/watch?v=tIeHLnjs5U8" }
    ]
  },
  {
    date: "2 Jul", day: "Wed", phase: 3,
    title: "Fine-tuning LLMs (LoRA · QLoRA · RLHF)",
    topics: [
      "PEFT & LoRA — low-rank adaptation theory",
      "QLoRA — 4-bit quantised fine-tuning",
      "Instruction tuning & chat templates",
      "RLHF, DPO & reward modelling"
    ],
    dsa: "Graphs — Dijkstra / shortest path (3 questions)",
    project: "Fine-tune Mistral-7B with QLoRA on a custom Q&A dataset (Colab)",
    time: "8–10 hrs",
    yt: [
      { label: "QLoRA fine-tuning — Trelis Research", url: "https://www.youtube.com/watch?v=XpoKB3usmKc" },
      { label: "LoRA explained in 8 min — Confident AI", url: "https://www.youtube.com/watch?v=wmCmrEijfQ0" }
    ]
  },
  {
    date: "3 Jul", day: "Thu", phase: 3,
    title: "Diffusion models & multimodal AI",
    topics: [
      "Latent diffusion — U-Net, VAE, noise scheduler",
      "GANs vs diffusion — pros & cons",
      "CLIP — contrastive image-language pretraining",
      "Vision-Language Models (LLaVA, GPT-4V) & multimodal embeddings"
    ],
    dsa: "Dynamic Programming — intro & 0/1 knapsack (3 questions)",
    project: "Image generation app (Stable Diffusion API) + CLIP-based semantic image search",
    time: "8–10 hrs",
    yt: [
      { label: "How Stable Diffusion works — Andrej Karpathy style (Outlier)", url: "https://www.youtube.com/watch?v=04ufQpU6MIM" },
      { label: "CLIP explained — Yannic Kilcher", url: "https://www.youtube.com/watch?v=T9XSU0pKX2E" }
    ]
  },
  {
    date: "4 Jul", day: "Fri", phase: 3,
    title: "LangGraph deep dive & multi-agent systems",
    topics: [
      "LangGraph state machines — nodes, edges, conditional routing",
      "Supervisor & worker agent patterns",
      "Short-term & long-term agent memory",
      "Human-in-the-loop, error handling & retry logic"
    ],
    dsa: "Dynamic Programming — LCS & coin change (3 questions)",
    project: "Multi-agent supervisor system: research agent + critique agent loop (LangGraph)",
    time: "8–10 hrs",
    yt: [
      { label: "LangGraph supervisor agents — LangChain", url: "https://www.youtube.com/watch?v=rclPM7dcWMA" },
      { label: "Multi-agent AI with LangGraph — Sam Witteveen", url: "https://www.youtube.com/watch?v=hvAPnpSfSGo" }
    ]
  },
  {
    date: "5 Jul", day: "Sat", phase: 4,
    title: "MLOps & production deployment",
    topics: [
      "FastAPI model serving — request/response schemas, async endpoints",
      "Docker — containerise ML app, multi-stage builds",
      "CI/CD for ML — GitHub Actions, model versioning",
      "Monitoring & logging — drift detection, Prometheus basics, cloud deploy (AWS/GCP)"
    ],
    dsa: "Graphs — topological sort & union-find (3 questions)",
    project: "Dockerised FastAPI ML microservice with GitHub Actions CI/CD pipeline",
    time: "8–10 hrs",
    yt: [
      { label: "Deploy ML with FastAPI & Docker — AssemblyAI", url: "https://www.youtube.com/watch?v=h5wLuVDr0oc" },
      { label: "MLOps full course — Made With ML", url: "https://www.youtube.com/watch?v=RpsHXhm4lUE" }
    ]
  }
];
