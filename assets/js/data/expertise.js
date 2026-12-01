/* ==========================================================================
   EXPERTISE — the numbered cards on the "Expertise" page.
   Copy a { ... } block to add a new area. Fields:
     icon        – cpu, sparkles, server, code, layers, book, award
     title       – card heading
     paragraphs  – 1–2 short paragraphs (simple HTML allowed)
     stack       – tech pills shown under "TECH STACK"
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

PORTFOLIO.expertise = [
  {
    icon: "sparkles",
    title: "Generative AI & LLMs",
    paragraphs: [
      "I build applications on top of large language models: RAG pipelines, AI assistants and automation tools. At Perscitus Solutions I work on generative AI applications powered by LLMs and RAG.",
      "I work with embeddings, vector databases and several LLM providers, and I compare models on accuracy, speed and cost before choosing one."
    ],
    stack: [
      "LLMs", "RAG", "LangChain", "NLP", "OpenAI API", "Groq API", "GPT-5.6", "Gemini 2.5 Flash",
      "AWS Bedrock", "Vertex AI", "BGE-M3", "ChromaDB", "FAISS"
    ]
  },
  {
    icon: "layers",
    title: "Agentic AI",
    paragraphs: [
      "I've worked on agentic AI: systems where an LLM plans a task, picks the right tools, remembers context and acts across several steps instead of answering a single prompt.",
      "I focus on reliable agents: clear tool definitions, good context management, grounded answers through RAG, and checks on every step. I'm also Oracle certified in Agentic AI."
    ],
    stack: [
      "Agentic AI", "AI Agents", "Tool Use", "Function Calling", "Memory", "Context Engineering",
      "Multi-step Reasoning", "RAG", "LangChain", "FastAPI", "Vector Databases"
    ]
  },
  {
    icon: "cpu",
    title: "Machine Learning & Deep Learning",
    paragraphs: [
      "I build ML and deep learning models end to end: cleaning data, engineering features, then training and evaluating. I've used CNNs and LSTMs to classify Indian ragas from audio, and TF-IDF, Naive Bayes and K-Means to score resumes.",
      "I also work with computer vision, like an OpenCV platform for motion detection and task-time analysis."
    ],
    stack: [
      "Python", "TensorFlow", "PyTorch", "Keras", "Scikit-learn", "Pandas", "NumPy", "Matplotlib",
      "EDA", "Data Preprocessing", "Feature Engineering", "Statistical Analysis", "Data Visualization",
      "CNN", "LSTM", "TF-IDF", "Naive Bayes", "K-Means", "Computer Vision", "OpenCV"
    ]
  },
  {
    icon: "server",
    title: "Deployment & Engineering",
    paragraphs: [
      "I turn models into working applications: APIs with FastAPI and Flask, dashboards with Streamlit, and Docker containers so everything runs the same way everywhere.",
      "I follow MLOps practices, use Git and GitHub, and work with MySQL and cloud platforms like OCI and AWS."
    ],
    stack: [
      "Python", "C", "C++", "SQL", "HTML/CSS", "FastAPI", "Flask", "Streamlit", "Docker", "MLOps",
      "MySQL", "Git", "GitHub", "OCI", "AWS"
    ]
  }
];
