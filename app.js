/* ============================================================
   SkillPath — Application Logic
   ============================================================ */

/* ── DATA ── */

const COURSES = [
  /* AI & ML */
  {
    id: 1, category: "ai",
    title: "Machine Learning Specialization",
    desc: "Andrew Ng's iconic ML course covering supervised, unsupervised & reinforcement learning.",
    platform: "coursera", platformLabel: "Coursera",
    rating: 4.9, reviews: "182K", price: "₹2,499/mo", duration: "3 months",
    emoji: "🧠",
    color: "linear-gradient(135deg, #1e3a5f, #0f172a)",
    url: "https://www.coursera.org/specializations/machine-learning-introduction"
  },
  {
    id: 2, category: "ai",
    title: "Complete AI & ML Bootcamp",
    desc: "Hands-on bootcamp covering Python, Pandas, Scikit-learn, TensorFlow and PyTorch.",
    platform: "udemy", platformLabel: "Udemy",
    rating: 4.7, reviews: "94K", price: "₹499", duration: "44 hrs",
    emoji: "🤖",
    color: "linear-gradient(135deg, #3b1f60, #0f172a)",
    url: "https://www.udemy.com/course/machinelearning/"
  },
  {
    id: 3, category: "ai",
    title: "Deep Learning with PyTorch",
    desc: "Build CNNs, RNNs, Transformers and LLMs from scratch using PyTorch.",
    platform: "udemy", platformLabel: "Udemy",
    rating: 4.8, reviews: "41K", price: "₹599", duration: "30 hrs",
    emoji: "⚡",
    color: "linear-gradient(135deg, #1a1640, #0f172a)",
    url: "https://www.udemy.com/course/pytorch-for-deep-learning/"
  },
  {
    id: 4, category: "ai",
    title: "Natural Language Processing Specialization",
    desc: "Master NLP: attention models, word embeddings, transformers and sequence models.",
    platform: "coursera", platformLabel: "Coursera",
    rating: 4.8, reviews: "29K", price: "₹2,499/mo", duration: "4 months",
    emoji: "💬",
    color: "linear-gradient(135deg, #0f2744, #0f172a)",
    url: "https://www.coursera.org/specializations/natural-language-processing"
  },
  {
    id: 5, category: "ai",
    title: "LLMs & Generative AI for Developers",
    desc: "Build RAG systems, fine-tune LLMs, and deploy AI apps with LangChain & OpenAI APIs.",
    platform: "microsoft", platformLabel: "Microsoft",
    rating: 4.9, reviews: "18K", price: "Free", duration: "12 hrs",
    emoji: "🌌",
    color: "linear-gradient(135deg, #1e1f5e, #0f172a)",
    url: "https://learn.microsoft.com/en-us/training/paths/introduction-generative-ai/"
  },

  /* Cybersecurity */
  {
    id: 6, category: "cyber",
    title: "Google Cybersecurity Certificate",
    desc: "Job-ready cybersecurity skills: threat analysis, SIEM tools, Python for security.",
    platform: "coursera", platformLabel: "Coursera",
    rating: 4.8, reviews: "67K", price: "₹2,499/mo", duration: "6 months",
    emoji: "🛡️",
    color: "linear-gradient(135deg, #0f2d1a, #0f172a)",
    url: "https://www.coursera.org/professional-certificates/google-cybersecurity"
  },
  {
    id: 7, category: "cyber",
    title: "The Complete Ethical Hacking Course",
    desc: "From zero to advanced hacker. Penetration testing, exploitation, Kali Linux & more.",
    platform: "udemy", platformLabel: "Udemy",
    rating: 4.6, reviews: "103K", price: "₹449", duration: "27 hrs",
    emoji: "🔐",
    color: "linear-gradient(135deg, #2d1a1a, #0f172a)",
    url: "https://www.udemy.com/course/learn-ethical-hacking-from-scratch/"
  },
  {
    id: 8, category: "cyber",
    title: "CompTIA Security+ Prep",
    desc: "Comprehensive prep for Security+ certification — network security, cryptography, risk.",
    platform: "linkedin", platformLabel: "LinkedIn",
    rating: 4.7, reviews: "22K", price: "₹1,799/mo", duration: "20 hrs",
    emoji: "🔒",
    color: "linear-gradient(135deg, #1a2d2d, #0f172a)",
    url: "https://www.linkedin.com/learning/paths/prepare-for-the-comptia-security-plus-exam"
  },

  /* Software Dev */
  {
    id: 9, category: "dev",
    title: "The Web Developer Bootcamp 2025",
    desc: "HTML, CSS, JS, Node, Express, MongoDB — the most popular full-stack web dev course.",
    platform: "udemy", platformLabel: "Udemy",
    rating: 4.8, reviews: "268K", price: "₹499", duration: "63 hrs",
    emoji: "🌐",
    color: "linear-gradient(135deg, #1f2d0f, #0f172a)",
    url: "https://www.udemy.com/course/the-web-developer-bootcamp/"
  },
  {
    id: 10, category: "dev",
    title: "Full-Stack React & Django",
    desc: "Build production-ready full-stack apps with React, Django REST Framework and PostgreSQL.",
    platform: "udemy", platformLabel: "Udemy",
    rating: 4.6, reviews: "38K", price: "₹549", duration: "38 hrs",
    emoji: "⚛️",
    color: "linear-gradient(135deg, #0d2233, #0f172a)",
    url: "https://www.udemy.com/course/react-django-full-stack/"
  },
  {
    id: 11, category: "dev",
    title: "CS50: Introduction to Computer Science",
    desc: "Harvard's legendary intro to CS — algorithms, data structures, C, Python, SQL and more.",
    platform: "edx", platformLabel: "edX",
    rating: 4.9, reviews: "510K", price: "Free", duration: "12 weeks",
    emoji: "🎓",
    color: "linear-gradient(135deg, #2d0f1a, #0f172a)",
    url: "https://www.edx.org/course/introduction-computer-science-harvardx-cs50x"
  },
  {
    id: 12, category: "dev",
    title: "System Design for Interviews",
    desc: "Master distributed systems, scalability, caching, microservices — crack FAANG interviews.",
    platform: "udemy", platformLabel: "Udemy",
    rating: 4.7, reviews: "51K", price: "₹499", duration: "19 hrs",
    emoji: "🏗️",
    color: "linear-gradient(135deg, #1a0f2d, #0f172a)",
    url: "https://www.udemy.com/course/system-design-a-comprehensive-guide/"
  },

  /* Data Science */
  {
    id: 13, category: "data",
    title: "IBM Data Science Professional Certificate",
    desc: "10-course program: Python, SQL, data viz, ML, Jupyter, Watson Studio.",
    platform: "coursera", platformLabel: "Coursera",
    rating: 4.6, reviews: "188K", price: "₹2,499/mo", duration: "5 months",
    emoji: "📊",
    color: "linear-gradient(135deg, #0f1e44, #0f172a)",
    url: "https://www.coursera.org/professional-certificates/ibm-data-science"
  },
  {
    id: 14, category: "data",
    title: "Data Analysis with Python & Pandas",
    desc: "Hands-on data analysis, wrangling, visualization with Pandas, NumPy and Matplotlib.",
    platform: "freecodecamp", platformLabel: "freeCodeCamp",
    rating: 4.8, reviews: "75K", price: "Free", duration: "Self-paced",
    emoji: "🐼",
    color: "linear-gradient(135deg, #1a2d1a, #0f172a)",
    url: "https://www.freecodecamp.org/learn/data-analysis-with-python/"
  },
  {
    id: 15, category: "data",
    title: "SQL for Data Science",
    desc: "Master SQL queries, joins, aggregations, window functions and database design.",
    platform: "coursera", platformLabel: "Coursera",
    rating: 4.7, reviews: "89K", price: "₹2,499/mo", duration: "4 weeks",
    emoji: "🗄️",
    color: "linear-gradient(135deg, #2d1a0f, #0f172a)",
    url: "https://www.coursera.org/learn/sql-for-data-science"
  },

  /* Cloud & DevOps */
  {
    id: 16, category: "cloud",
    title: "AWS Certified Solutions Architect",
    desc: "Prepare for the SAA-C03 exam. EC2, S3, RDS, Lambda, VPC, IAM and more.",
    platform: "udemy", platformLabel: "Udemy",
    rating: 4.7, reviews: "174K", price: "₹499", duration: "27 hrs",
    emoji: "☁️",
    color: "linear-gradient(135deg, #1a2d2d, #0f172a)",
    url: "https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/"
  },
  {
    id: 17, category: "cloud",
    title: "Docker & Kubernetes: The Complete Guide",
    desc: "Containerize apps, orchestrate with K8s, deploy on AWS, GCP and more.",
    platform: "udemy", platformLabel: "Udemy",
    rating: 4.8, reviews: "93K", price: "₹549", duration: "22 hrs",
    emoji: "🐳",
    color: "linear-gradient(135deg, #0f1a2d, #0f172a)",
    url: "https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/"
  },
  {
    id: 18, category: "cloud",
    title: "Google Cloud Professional DevOps Engineer",
    desc: "CI/CD pipelines, SRE practices, monitoring, incident management on GCP.",
    platform: "google", platformLabel: "Google",
    rating: 4.8, reviews: "12K", price: "Free", duration: "8 hrs",
    emoji: "🚀",
    color: "linear-gradient(135deg, #1f0f2d, #0f172a)",
    url: "https://cloud.google.com/learn/certification/cloud-devops-engineer"
  },
  {
    id: 19, category: "cloud",
    title: "Terraform & Infrastructure as Code",
    desc: "Automate cloud infrastructure with Terraform — AWS, Azure, GCP from zero to pro.",
    platform: "udemy", platformLabel: "Udemy",
    rating: 4.7, reviews: "44K", price: "₹499", duration: "24 hrs",
    emoji: "⚙️",
    color: "linear-gradient(135deg, #2d1f0f, #0f172a)",
    url: "https://www.udemy.com/course/terraform-beginner-to-advanced/"
  },
  {
    id: 20, category: "cloud",
    title: "MIT OpenCourseWare: Distributed Systems",
    desc: "Explore fault tolerance, consistency, concurrency and distributed algorithms.",
    platform: "mit", platformLabel: "MIT OCW",
    rating: 4.9, reviews: "28K", price: "Free", duration: "Self-paced",
    emoji: "🌐",
    color: "linear-gradient(135deg, #2d0f0f, #0f172a)",
    url: "https://ocw.mit.edu/courses/6-824-distributed-computer-systems-engineering-spring-2006/"
  }
];

const JOBS = [
  {
    id: 1, emoji: "🤖",
    title: "ML Engineer – LLM Products",
    company: "Google DeepMind · Bangalore, IN",
    location: "Bangalore", salary: "₹40–70 LPA",
    tags: ["full-time", "hybrid"], tagLabels: ["Full-time", "Hybrid"],
    domain: "AI", source: "linkedin", sourceLabel: "LinkedIn",
    posted: "2d ago", experience: "3–6 yrs",
    url: "https://www.linkedin.com/jobs/google-deepmind-ml-engineer"
  },
  {
    id: 2, emoji: "🛡️",
    title: "Senior Cybersecurity Analyst",
    company: "Infosys · Remote",
    location: "Remote", salary: "₹18–30 LPA",
    tags: ["full-time", "remote"], tagLabels: ["Full-time", "Remote"],
    domain: "Cybersecurity", source: "naukri", sourceLabel: "Naukri",
    posted: "1d ago", experience: "4–8 yrs",
    url: "https://www.naukri.com/job-listings-senior-cybersecurity-analyst-infosys"
  },
  {
    id: 3, emoji: "⚛️",
    title: "Full-Stack Engineer (React + Node)",
    company: "Swiggy · Bangalore, IN",
    location: "Bangalore", salary: "₹22–40 LPA",
    tags: ["full-time", "hybrid"], tagLabels: ["Full-time", "Hybrid"],
    domain: "Software", source: "linkedin", sourceLabel: "LinkedIn",
    posted: "3d ago", experience: "2–5 yrs",
    url: "https://www.linkedin.com/jobs/swiggy-full-stack-engineer"
  },
  {
    id: 4, emoji: "📊",
    title: "Data Scientist – Finance",
    company: "Zerodha · Bangalore, IN",
    location: "Bangalore", salary: "₹25–45 LPA",
    tags: ["full-time"], tagLabels: ["Full-time"],
    domain: "Data", source: "glassdoor", sourceLabel: "Glassdoor",
    posted: "5d ago", experience: "2–5 yrs",
    url: "https://www.glassdoor.co.in/job-listing/zerodha-data-scientist"
  },
  {
    id: 5, emoji: "☁️",
    title: "Cloud Infrastructure Engineer",
    company: "Razorpay · Remote",
    location: "Remote", salary: "₹28–52 LPA",
    tags: ["full-time", "remote"], tagLabels: ["Full-time", "Remote"],
    domain: "Cloud", source: "wellfound", sourceLabel: "Wellfound",
    posted: "1d ago", experience: "3–7 yrs",
    url: "https://wellfound.com/jobs/razorpay-cloud-infrastructure-engineer"
  },
  {
    id: 6, emoji: "🤖",
    title: "AI Research Intern",
    company: "Microsoft Research · Hyderabad, IN",
    location: "Hyderabad", salary: "₹80K–1.2L/mo",
    tags: ["internship", "hybrid"], tagLabels: ["Internship", "Hybrid"],
    domain: "AI", source: "linkedin", sourceLabel: "LinkedIn",
    posted: "4h ago", experience: "0–1 yr",
    url: "https://www.linkedin.com/jobs/microsoft-research-ai-intern"
  },
  {
    id: 7, emoji: "🔐",
    title: "Penetration Tester",
    company: "HackerOne · Remote",
    location: "Remote", salary: "$80–120K / yr",
    tags: ["freelance", "remote"], tagLabels: ["Freelance", "Remote"],
    domain: "Cybersecurity", source: "indeed", sourceLabel: "Indeed",
    posted: "2d ago", experience: "2–5 yrs",
    url: "https://www.indeed.com/jobs/hackerone-penetration-tester"
  },
  {
    id: 8, emoji: "📱",
    title: "Android Developer",
    company: "Meesho · Bangalore, IN",
    location: "Bangalore", salary: "₹15–30 LPA",
    tags: ["full-time"], tagLabels: ["Full-time"],
    domain: "Software", source: "naukri", sourceLabel: "Naukri",
    posted: "6d ago", experience: "1–3 yrs",
    url: "https://www.naukri.com/job-listings-android-developer-meesho"
  },
  {
    id: 9, emoji: "🌐",
    title: "DevOps Engineer – Kubernetes",
    company: "Freshworks · Chennai, IN",
    location: "Chennai", salary: "₹20–38 LPA",
    tags: ["full-time", "hybrid"], tagLabels: ["Full-time", "Hybrid"],
    domain: "Cloud", source: "glassdoor", sourceLabel: "Glassdoor",
    posted: "3d ago", experience: "2–6 yrs",
    url: "https://www.glassdoor.co.in/job-listing/freshworks-devops-engineer"
  },
  {
    id: 10, emoji: "📊",
    title: "Data Analytics Intern",
    company: "Flipkart · Bangalore, IN",
    location: "Bangalore", salary: "₹50–70K/mo",
    tags: ["internship", "hybrid"], tagLabels: ["Internship", "Hybrid"],
    domain: "Data", source: "unstop", sourceLabel: "Unstop",
    posted: "12h ago", experience: "0–1 yr",
    url: "https://unstop.com/internship/data-analytics-intern-flipkart"
  },
  {
    id: 11, emoji: "🤖",
    title: "Generative AI Engineer",
    company: "NVIDIA · Remote",
    location: "Remote", salary: "$130–180K / yr",
    tags: ["full-time", "remote"], tagLabels: ["Full-time", "Remote"],
    domain: "AI", source: "linkedin", sourceLabel: "LinkedIn",
    posted: "1d ago", experience: "3–6 yrs",
    url: "https://www.linkedin.com/jobs/nvidia-generative-ai-engineer"
  },
  {
    id: 12, emoji: "🔐",
    title: "SOC Analyst – Level II",
    company: "TCS · Pune, IN",
    location: "Pune", salary: "₹8–15 LPA",
    tags: ["full-time"], tagLabels: ["Full-time"],
    domain: "Cybersecurity", source: "naukri", sourceLabel: "Naukri",
    posted: "7d ago", experience: "1–4 yrs",
    url: "https://www.naukri.com/job-listings-soc-analyst-tcs"
  }
];

const ROADMAPS = {
  ai: {
    title: "AI Engineering Roadmap",
    desc: "From programming fundamentals to deploying production-grade AI systems",
    emoji: "🤖",
    phases: [
      {
        phase: "Phase 1", title: "Foundations",
        duration: "0–3 months",
        skills: ["Python", "NumPy", "Pandas", "Linear Algebra", "Statistics", "Probability", "Git", "Jupyter Notebooks"]
      },
      {
        phase: "Phase 2", title: "Machine Learning Core",
        duration: "3–6 months",
        skills: ["Scikit-learn", "Supervised Learning", "Unsupervised Learning", "Feature Engineering", "Model Evaluation", "Cross Validation", "Ensemble Methods", "Hyperparameter Tuning"]
      },
      {
        phase: "Phase 3", title: "Deep Learning",
        duration: "6–10 months",
        skills: ["Neural Networks", "TensorFlow / PyTorch", "CNNs", "RNNs / LSTMs", "Transfer Learning", "Object Detection", "Image Segmentation", "GANs"]
      },
      {
        phase: "Phase 4", title: "NLP & Transformers",
        duration: "10–14 months",
        skills: ["Tokenization", "Word Embeddings", "BERT / GPT", "Transformers", "Fine-tuning LLMs", "RAG Systems", "LangChain", "Vector Databases"]
      },
      {
        phase: "Phase 5", title: "MLOps & Deployment",
        duration: "14–18 months",
        skills: ["Docker", "Kubernetes", "MLflow", "FastAPI", "CI/CD for ML", "Model Monitoring", "Feature Stores", "Cloud AI Services (AWS/GCP/Azure)"]
      }
    ]
  },
  cyber: {
    title: "Cybersecurity Roadmap",
    desc: "From networking basics to ethical hacking, blue team, and security engineering",
    emoji: "🛡️",
    phases: [
      {
        phase: "Phase 1", title: "Foundations",
        duration: "0–2 months",
        skills: ["Networking (TCP/IP, DNS, HTTP)", "Linux CLI", "Windows Security", "Cryptography Basics", "CompTIA A+", "Virtual Machines", "Wireshark", "Command Line"]
      },
      {
        phase: "Phase 2", title: "Core Security Concepts",
        duration: "2–5 months",
        skills: ["CompTIA Security+", "CIA Triad", "Authentication & Authorization", "Firewalls / IDS / IPS", "OWASP Top 10", "Vulnerability Assessment", "Risk Management", "SIEM Basics"]
      },
      {
        phase: "Phase 3", title: "Ethical Hacking",
        duration: "5–9 months",
        skills: ["Kali Linux", "Penetration Testing Methodology", "Nmap / Metasploit", "Burp Suite", "SQL Injection", "XSS / CSRF", "Social Engineering", "CTF Competitions"]
      },
      {
        phase: "Phase 4", title: "Specialization",
        duration: "9–14 months",
        skills: ["CEH / OSCP Certification", "Malware Analysis", "Forensic Investigation", "Threat Intelligence", "SOC Operations", "Incident Response", "Cloud Security", "Zero Trust Architecture"]
      }
    ]
  },
  swe: {
    title: "Software Engineering Roadmap",
    desc: "From coding fundamentals to system design and senior engineering roles",
    emoji: "💻",
    phases: [
      {
        phase: "Phase 1", title: "Programming Foundations",
        duration: "0–3 months",
        skills: ["Python or JavaScript", "Data Structures", "Algorithms", "OOP Concepts", "Git & GitHub", "Terminal / CLI", "VS Code", "Problem Solving (LeetCode Easy)"]
      },
      {
        phase: "Phase 2", title: "Web Development",
        duration: "3–7 months",
        skills: ["HTML5 & CSS3", "JavaScript (ES6+)", "React or Vue.js", "REST APIs", "Node.js / Express", "SQL & NoSQL Databases", "HTTP & Authentication", "Responsive Design"]
      },
      {
        phase: "Phase 3", title: "Backend & Databases",
        duration: "7–11 months",
        skills: ["PostgreSQL / MongoDB", "Redis", "GraphQL", "Microservices", "Message Queues (Kafka)", "Testing (Unit, Integration)", "Docker", "API Design Patterns"]
      },
      {
        phase: "Phase 4", title: "System Design & DSA",
        duration: "11–15 months",
        skills: ["LeetCode Medium / Hard", "System Design Interviews", "Distributed Systems", "Load Balancing", "Caching Strategies", "Database Sharding", "CAP Theorem", "FAANG Interview Prep"]
      },
      {
        phase: "Phase 5", title: "Senior Engineering",
        duration: "15–24 months",
        skills: ["Technical Leadership", "Architecture Decisions", "Code Review Culture", "Mentoring", "Performance Optimization", "Security Engineering", "CI/CD Mastery", "Open Source Contribution"]
      }
    ]
  },
  data: {
    title: "Data Science Roadmap",
    desc: "From data analysis basics to advanced ML and business intelligence leadership",
    emoji: "📊",
    phases: [
      {
        phase: "Phase 1", title: "Foundations",
        duration: "0–2 months",
        skills: ["Python", "SQL", "Excel / Google Sheets", "Statistics Basics", "Pandas & NumPy", "Matplotlib", "Seaborn", "Jupyter Notebooks"]
      },
      {
        phase: "Phase 2", title: "Data Analysis",
        duration: "2–5 months",
        skills: ["Exploratory Data Analysis", "Data Cleaning", "Feature Engineering", "Tableau / Power BI", "A/B Testing", "Business Metrics", "Hypothesis Testing", "Storytelling with Data"]
      },
      {
        phase: "Phase 3", title: "Machine Learning",
        duration: "5–9 months",
        skills: ["Scikit-learn", "Regression & Classification", "Clustering", "Recommendation Systems", "Time Series Forecasting", "Model Evaluation", "XGBoost / LightGBM", "Cross Validation"]
      },
      {
        phase: "Phase 4", title: "Advanced & Production",
        duration: "9–15 months",
        skills: ["Deep Learning for Data", "Big Data (Spark, Hadoop)", "Cloud Data Platforms (BigQuery, Redshift)", "MLOps Basics", "Data Engineering Fundamentals", "Airflow / ETL Pipelines", "Real-time Analytics", "Causal Inference"]
      }
    ]
  },
  cloud: {
    title: "Cloud & DevOps Roadmap",
    desc: "From Linux basics to cloud architect and SRE roles at scale",
    emoji: "☁️",
    phases: [
      {
        phase: "Phase 1", title: "Foundations",
        duration: "0–2 months",
        skills: ["Linux / Bash", "Networking Fundamentals", "Git", "Python Scripting", "YAML / JSON", "HTTP / REST", "SSH", "Cron Jobs"]
      },
      {
        phase: "Phase 2", title: "Containerization",
        duration: "2–5 months",
        skills: ["Docker", "Docker Compose", "Container Registries", "Image Optimization", "Kubernetes Basics", "Helm Charts", "Service Mesh (Istio)", "Persistent Volumes"]
      },
      {
        phase: "Phase 3", title: "Cloud Platforms",
        duration: "5–9 months",
        skills: ["AWS / GCP / Azure Core", "IAM & Security", "VPC & Networking", "S3 / Storage", "Lambda / Serverless", "RDS & Managed DBs", "CloudFormation / Terraform", "Cloud Certifications"]
      },
      {
        phase: "Phase 4", title: "CI/CD & Automation",
        duration: "9–13 months",
        skills: ["GitHub Actions / Jenkins", "GitOps / ArgoCD", "Ansible", "Terraform Advanced", "Secret Management", "Blue/Green Deployments", "Canary Releases", "Infrastructure Testing"]
      },
      {
        phase: "Phase 5", title: "SRE & Observability",
        duration: "13–18 months",
        skills: ["SLI / SLO / Error Budgets", "Prometheus & Grafana", "ELK Stack", "Distributed Tracing (Jaeger)", "Incident Management", "Chaos Engineering", "FinOps / Cost Optimization", "Multi-cloud Strategy"]
      }
    ]
  }
};

/* ── STATE ── */
let currentCourseFilter = 'all';
let currentRoadmap = 'ai';
let allCourses = [...COURSES];
let allJobs = [...JOBS];

/* ── NAVBAR ── */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
});

function updateActiveNavLink() {
  const sections = ['explore', 'courses', 'jobs', 'roadmaps'];
  const scrollPos = window.scrollY + 120;

  sections.forEach(id => {
    const section = document.getElementById(id);
    const link = document.querySelector(`[data-section="${id}"]`);
    if (!section || !link) return;

    const { offsetTop, offsetHeight } = section;
    if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

/* Hamburger */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.addEventListener('click', (e) => {
  if (e.target.classList.contains('nav-link')) {
    navLinks.classList.remove('open');
  }
});

/* ── HERO SEARCH ── */
document.getElementById('searchBtn').addEventListener('click', () => {
  const val = document.getElementById('skillInput').value.trim();
  if (val) performSearch(val);
});

document.getElementById('skillInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const val = e.target.value.trim();
    if (val) performSearch(val);
  }
});

function quickSearch(term) {
  document.getElementById('skillInput').value = term;
  performSearch(term);
}

function performSearch(term) {
  const lower = term.toLowerCase();

  // Map term to category
  const catMap = {
    'ai engineering': 'ai', 'machine learning': 'ai', 'deep learning': 'ai', 'llm': 'ai', 'artificial intelligence': 'ai',
    'cybersecurity': 'cyber', 'ethical hacking': 'cyber', 'security': 'cyber',
    'software engineering': 'dev', 'web development': 'dev', 'react': 'dev', 'node': 'dev', 'full stack': 'dev',
    'data science': 'data', 'data analysis': 'data', 'sql': 'data', 'analytics': 'data',
    'cloud computing': 'cloud', 'devops': 'cloud', 'docker': 'cloud', 'kubernetes': 'cloud', 'aws': 'cloud'
  };

  let matchedCat = null;
  for (const [key, cat] of Object.entries(catMap)) {
    if (lower.includes(key) || key.includes(lower)) {
      matchedCat = cat;
      break;
    }
  }

  if (matchedCat) {
    filterCourses(matchedCat);
    switchRoadmap(matchedCat === 'dev' ? 'swe' : matchedCat);
  } else {
    filterCourses('all');
  }

  // Smooth scroll to courses
  document.getElementById('courses').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ── STATS COUNTER ANIMATION ── */
function animateCounter(el, target) {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current = Math.min(current + increment, target);
    el.textContent = Math.floor(current).toLocaleString('en-IN');
    if (current >= target) clearInterval(timer);
  }, 24);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(el => {
        animateCounter(el, parseInt(el.dataset.target));
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ── COURSES ── */
function renderCourses(filter = 'all') {
  const grid = document.getElementById('coursesGrid');
  const filtered = filter === 'all' ? allCourses : allCourses.filter(c => c.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <p>No courses found for this category.</p>
        <button onclick="filterCourses('all')" style="margin-top:16px;background:var(--gradient-primary);color:#fff;border:none;border-radius:var(--radius-full);padding:10px 24px;font-size:14px;font-weight:600;cursor:pointer;font-family:var(--font-base)">View All Courses</button>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(course => `
    <div class="course-card fade-in" onclick="openCourseModal(${course.id})" id="course-${course.id}" tabindex="0" role="button" aria-label="View ${course.title}">
      <div class="course-thumb" style="background:${course.color}">
        <span style="filter:drop-shadow(0 4px 12px rgba(0,0,0,0.4))">${course.emoji}</span>
      </div>
      <div class="course-body">
        <span class="course-platform platform-${course.platform}">${course.platformLabel}</span>
        <h4>${course.title}</h4>
        <p>${course.desc}</p>
        <div class="course-meta">
          <span class="course-rating">★ ${course.rating} <span style="color:var(--text-muted);font-weight:400">(${course.reviews})</span></span>
          <span class="course-price ${course.price === 'Free' ? 'free' : ''}">${course.price}</span>
          <span class="course-duration">${course.duration}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Stagger animation
  grid.querySelectorAll('.course-card').forEach((card, i) => {
    card.style.animationDelay = `${i * 0.06}s`;
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter') card.click();
    });
  });
}

function filterCourses(filter) {
  currentCourseFilter = filter;

  // Update button states
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });

  renderCourses(filter);
}

function openCourseModal(id) {
  const course = COURSES.find(c => c.id === id);
  if (!course) return;

  document.getElementById('modalContent').innerHTML = `
    <div style="background:${course.color};border-radius:16px;padding:40px;text-align:center;margin-bottom:24px;font-size:64px">
      ${course.emoji}
    </div>
    <span class="course-platform platform-${course.platform}" style="margin-bottom:12px;display:inline-block">${course.platformLabel}</span>
    <h2 style="font-family:var(--font-display);font-size:22px;font-weight:700;margin-bottom:10px;line-height:1.3">${course.title}</h2>
    <p style="color:var(--text-secondary);font-size:14px;line-height:1.7;margin-bottom:20px">${course.desc}</p>
    <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;margin-bottom:24px">
      <div style="text-align:center">
        <div style="font-size:20px;font-weight:700;color:#fbbf24">★ ${course.rating}</div>
        <div style="font-size:12px;color:var(--text-muted)">${course.reviews} reviews</div>
      </div>
      <div style="text-align:center">
        <div style="font-size:20px;font-weight:700;color:var(--text-primary)">${course.duration}</div>
        <div style="font-size:12px;color:var(--text-muted)">Duration</div>
      </div>
      <div style="text-align:center">
        <div style="font-size:20px;font-weight:700;${course.price === 'Free' ? 'color:#34d399' : 'color:var(--text-primary)'}">${course.price}</div>
        <div style="font-size:12px;color:var(--text-muted)">Price</div>
      </div>
    </div>
    <a href="${course.url}" target="_blank" rel="noopener noreferrer" style="display:block;text-align:center;background:var(--gradient-primary);color:#fff;text-decoration:none;border-radius:var(--radius-full);padding:14px 28px;font-weight:600;font-size:15px;transition:var(--transition-smooth)" onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'">
      Enroll Now on ${course.platformLabel} →
    </a>
    <p style="text-align:center;margin-top:12px;font-size:12px;color:var(--text-muted)">You'll be redirected to ${course.platformLabel}'s official page</p>
  `;
  openModal();
}

/* ── JOBS ── */
function renderJobs(jobs) {
  const list = document.getElementById('jobsList');
  if (jobs.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:60px;color:var(--text-muted)">No jobs found matching your filters.</div>`;
    return;
  }

  list.innerHTML = jobs.map(job => `
    <div class="job-card fade-in" id="job-${job.id}" onclick="openJobModal(${job.id})" tabindex="0" role="button" aria-label="View ${job.title} at ${job.company}">
      <div class="job-logo">${job.emoji}</div>
      <div class="job-info">
        <div class="job-title">${job.title}</div>
        <div class="job-company">${job.company}</div>
        <div class="job-tags">
          ${job.tags.map((t, i) => `<span class="job-tag ${t}">${job.tagLabels[i]}</span>`).join('')}
          <span class="job-tag">${job.domain}</span>
          <span class="job-tag">${job.experience}</span>
        </div>
      </div>
      <div class="job-meta">
        <div class="job-salary">${job.salary}</div>
        <div class="job-location">${job.location} · ${job.posted}</div>
        <span class="job-source source-${job.source}">${job.sourceLabel}</span>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('.job-card').forEach((card, i) => {
    card.style.animationDelay = `${i * 0.05}s`;
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter') card.click();
    });
  });
}

function filterJobs() {
  const query = document.getElementById('jobSearchInput').value.toLowerCase();
  const type = document.getElementById('jobTypeFilter').value;
  const domain = document.getElementById('jobDomainFilter').value;

  const filtered = allJobs.filter(job => {
    const matchQuery = !query || job.title.toLowerCase().includes(query) || job.company.toLowerCase().includes(query) || job.location.toLowerCase().includes(query);
    const matchType = !type || job.tags.includes(type);
    const matchDomain = !domain || job.domain === domain;
    return matchQuery && matchType && matchDomain;
  });

  renderJobs(filtered);
}

function openJobModal(id) {
  const job = JOBS.find(j => j.id === id);
  if (!job) return;

  document.getElementById('modalContent').innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px">
      <div style="width:64px;height:64px;border-radius:16px;background:rgba(99,102,241,0.1);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:32px;flex-shrink:0">${job.emoji}</div>
      <div>
        <h2 style="font-family:var(--font-display);font-size:20px;font-weight:700;margin-bottom:4px">${job.title}</h2>
        <p style="color:var(--text-secondary);font-size:14px">${job.company}</p>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px">
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:14px;text-align:center">
        <div style="font-size:18px;font-weight:700;margin-bottom:4px">${job.salary}</div>
        <div style="font-size:12px;color:var(--text-muted)">Salary Range</div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:14px;text-align:center">
        <div style="font-size:18px;font-weight:700;margin-bottom:4px">${job.experience}</div>
        <div style="font-size:12px;color:var(--text-muted)">Experience</div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:14px;text-align:center">
        <div style="font-size:18px;font-weight:700;margin-bottom:4px">${job.location}</div>
        <div style="font-size:12px;color:var(--text-muted)">Location</div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:14px;text-align:center">
        <div style="font-size:18px;font-weight:700;margin-bottom:4px">${job.posted}</div>
        <div style="font-size:12px;color:var(--text-muted)">Posted</div>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px">
      ${job.tags.map((t, i) => `<span class="job-tag ${t}" style="font-size:13px;padding:5px 14px">${job.tagLabels[i]}</span>`).join('')}
      <span class="job-tag" style="font-size:13px;padding:5px 14px">${job.domain}</span>
    </div>
    <a href="${job.url}" target="_blank" rel="noopener noreferrer" style="display:block;text-align:center;background:var(--gradient-primary);color:#fff;text-decoration:none;border-radius:var(--radius-full);padding:14px 28px;font-weight:600;font-size:15px" onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'">
      Apply on ${job.sourceLabel} →
    </a>
    <p style="text-align:center;margin-top:12px;font-size:12px;color:var(--text-muted)">You'll be redirected to ${job.sourceLabel}'s listing</p>
  `;
  openModal();
}

/* ── ROADMAPS ── */
const PHASE_PROGRESS = [18, 38, 58, 78, 95]; // % width per phase index

function renderRoadmap(key) {
  const roadmap = ROADMAPS[key];
  if (!roadmap) return;

  const container = document.getElementById('roadmapContainer');

  const html = `
    <div class="roadmap-view active" id="roadmap-${key}">
      <div class="roadmap-header">
        <h3>${roadmap.emoji} ${roadmap.title}</h3>
        <p>${roadmap.desc}</p>
      </div>
      <div class="roadmap-timeline">
        ${roadmap.phases.map((phase, i) => {
          const pct = PHASE_PROGRESS[i] || Math.round((i + 1) / roadmap.phases.length * 95);
          const phaseCard = `
            <div class="roadmap-phase-content">
              <div class="phase-num">${phase.phase}</div>
              <div class="phase-title">${phase.title}</div>
              <span class="phase-duration">⏱ ${phase.duration}</span>
              <div class="phase-skills">
                ${phase.skills.map(s => `<span class="skill-chip">${s}</span>`).join('')}
              </div>
              <div class="phase-progress">
                <div class="phase-progress-fill" data-width="${pct}%" style="width:0%"></div>
              </div>
            </div>`;
          const dot = `<div class="roadmap-phase-dot"></div>`;
          const spacer = `<div class="roadmap-phase-spacer"></div>`;
          return `<div class="roadmap-phase">${i % 2 === 0 ? phaseCard + dot + spacer : spacer + dot + phaseCard}</div>`;
        }).join('')}
      </div>
    </div>
  `;

  container.innerHTML = html;

  // Animate phases in
  container.querySelectorAll('.roadmap-phase-content').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, i * 120);
  });
}

function switchRoadmap(key) {
  currentRoadmap = key;
  document.querySelectorAll('.roadmap-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.roadmap === key);
  });
  renderRoadmap(key);
}

/* ── EXPLORE CARDS ── */
function activateSection(section) {
  const el = document.getElementById(section);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ── MODAL ── */
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ── CTA BUTTONS ── */
document.getElementById('navGetStarted').addEventListener('click', () => {
  document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('navSignIn').addEventListener('click', () => {
  document.getElementById('modalContent').innerHTML = `
    <div style="text-align:center;margin-bottom:28px">
      <div style="font-size:48px;margin-bottom:14px">👋</div>
      <h2 style="font-family:var(--font-display);font-size:24px;font-weight:700;margin-bottom:6px">Welcome to SkillPath</h2>
      <p style="color:var(--text-secondary);font-size:14px">Sign in to save your progress and get personalized recommendations</p>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <button onclick="closeModal()" style="background:var(--gradient-primary);color:#fff;border:none;border-radius:var(--radius-full);padding:14px;font-size:15px;font-weight:600;cursor:pointer;font-family:var(--font-base)">Continue with Google</button>
      <button onclick="closeModal()" style="background:rgba(255,255,255,0.06);color:var(--text-primary);border:1px solid var(--border);border-radius:var(--radius-full);padding:14px;font-size:15px;font-weight:600;cursor:pointer;font-family:var(--font-base)">Continue with LinkedIn</button>
      <button onclick="closeModal()" style="background:rgba(255,255,255,0.06);color:var(--text-primary);border:1px solid var(--border);border-radius:var(--radius-full);padding:14px;font-size:15px;font-weight:600;cursor:pointer;font-family:var(--font-base)">Continue with GitHub</button>
    </div>
    <p style="text-align:center;margin-top:16px;font-size:12px;color:var(--text-muted)">By signing in, you agree to our Terms & Privacy Policy</p>
  `;
  openModal();
});

document.getElementById('ctaStart').addEventListener('click', () => {
  document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('ctaLearn').addEventListener('click', () => {
  document.getElementById('modalContent').innerHTML = `
    <div style="text-align:center">
      <h2 style="font-family:var(--font-display);font-size:22px;font-weight:700;margin-bottom:16px">SkillPath in Action</h2>
      <div style="background:linear-gradient(135deg,#1a1f3a,#0f172a);border-radius:16px;padding:60px 20px;margin-bottom:20px;border:1px solid var(--border)">
        <div style="font-size:64px;margin-bottom:16px">🎬</div>
        <p style="color:var(--text-secondary);font-size:14px">Demo video coming soon!</p>
        <p style="color:var(--text-muted);font-size:13px;margin-top:8px">In the meantime, explore the platform directly below.</p>
      </div>
      <button onclick="closeModal();document.getElementById('explore').scrollIntoView({behavior:'smooth'})" style="background:var(--gradient-primary);color:#fff;border:none;border-radius:var(--radius-full);padding:14px 32px;font-size:15px;font-weight:600;cursor:pointer;font-family:var(--font-base)">Explore Now →</button>
    </div>
  `;
  openModal();
});

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.08 });

/* ── INIT ── */
function init() {
  // Remove loading gate so CSS animations play after first paint
  requestAnimationFrame(() => {
    document.body.classList.remove('loading');
  });

  // Initial renders
  renderCourses('all');
  renderJobs(allJobs);
  renderRoadmap('ai');

  // Scroll reveal for sections
  document.querySelectorAll('.section-header, .explore-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s`;
    revealObserver.observe(el);
  });

  // Explore card keyboard support
  document.querySelectorAll('.explore-card').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter') card.click();
    });
  });

  // Animate roadmap progress bars when they scroll into view
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.phase-progress-fill');
        if (bar) bar.style.width = bar.dataset.width;
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.roadmap-phase-content').forEach(el => barObserver.observe(el));

  console.log('%cSkillPath Loaded ✓', 'color:#a78bfa;font-size:16px;font-weight:700');
}

document.addEventListener('DOMContentLoaded', init);
