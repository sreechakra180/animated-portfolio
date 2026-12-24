import os

projects = [
    # AI & Machine Learning
    {"id": "soul-echo", "title": "Soul Echo AI", "cat": "AI & ML", "desc": "Emotion-aware GenAI conversation app.", "tech": ["Python", "PyTorch", "LLMs"], "icon": "psychology"},
    {"id": "deepfake-classifier", "title": "Deepfake Classifier", "cat": "AI & ML", "desc": "Fake News/Deepfake classification using Transformers.", "tech": ["PyTorch", "Transformers", "BERT"], "icon": "verified_user"},
    {"id": "facial-expression", "title": "Facial Expression CNN", "cat": "AI & ML", "desc": "Real-time facial expression recognition using CNNs.", "tech": ["OpenCV", "TensorFlow", "Keras"], "icon": "mood"},
    {"id": "drone-nav", "title": "RL Drone Nav", "cat": "AI & ML", "desc": "Reinforcement Learning navigation system for autonomous drones.", "tech": ["PyBullet", "StableBaselines3", "RL"], "icon": "flight_takeoff"},
    {"id": "resume-screener", "title": "AI Resume Screener", "cat": "AI & ML", "desc": "Automated resume parsing and candidate matching.", "tech": ["NLP", "SpaCy", "Scikit-learn"], "icon": "description"},
    {"id": "doc-summarizer", "title": "Document Summarizer", "cat": "AI & ML", "desc": "End-to-end document summarization pipeline.", "tech": ["HuggingFace", "T5", "Python"], "icon": "auto_stories"},
    {"id": "neural-art", "title": "Neural Art Generator", "cat": "AI & ML", "desc": "Style transfer and generative art using GANs.", "tech": ["PyTorch", "GANs", "Art"], "icon": "palette"},
    {"id": "obj-detection", "title": "Object Detection Bot", "cat": "AI & ML", "desc": "High-accuracy object detection for industrial robots.", "tech": ["YOLOv8", "CUDA", "TensorRT"], "icon": "precision_manufacturing"},
    {"id": "clinical-assistant", "title": "Clinical Assistant", "cat": "AI & ML", "desc": "Speech-to-text assistant for medical professionals.", "tech": ["Whisper", "NLP", "Python"], "icon": "medical_services"},
    {"id": "gan-art", "title": "Generative Art Engine", "cat": "AI & ML", "desc": "Creating unique digital assets using GAN architectures.", "tech": ["StyleGAN", "PyTorch", "GPU"], "icon": "draw"},
    
    # Data Science
    {"id": "churn-prediction", "title": "Churn Prediction", "cat": "Data Science", "desc": "System with 92% accuracy to predict customer turnover.", "tech": ["XGBoost", "Pandas", "Sklearn"], "icon": "trending_down"},
    {"id": "volatility-forecast", "title": "Volatility Forecasting", "cat": "Data Science", "desc": "Predicting stock volatility for Tesla and GME.", "tech": ["LSTMs", "QuantLib", "Pandas"], "icon": "show_chart"},
    {"id": "spacex-analysis", "title": "SpaceX Data Lab", "cat": "Data Science", "desc": "Comprehensive analysis of SpaceX launch success factors.", "tech": ["Python", "Tableau", "StatsModels"], "icon": "rocket"},
    {"id": "retail-demand", "title": "Retail Demand Forecast", "cat": "Data Science", "desc": "Inventory optimization using time-series forecasting.", "tech": ["Prophet", "Sklearn", "BigQuery"], "icon": "shopping_cart"},
    {"id": "customer-seg", "title": "Customer Segmentation", "cat": "Data Science", "desc": "Advanced K-Means clustering for marketing strategy.", "tech": ["Unsupervised ML", "Matplotlib", "Sklearn"], "icon": "groups"},
    {"id": "credit-scoring", "title": "Credit Scoring Model", "cat": "Data Science", "desc": "Risk assessment model for financial lending.", "tech": ["Logistic Regression", "SQL", "Python"], "icon": "account_balance_wallet"},
    {"id": "fraud-detection", "title": "Fraud Detection", "cat": "Data Science", "desc": "Real-time anomaly detection for credit card transactions.", "tech": ["Isolation Forest", "TensorFlow", "Pandas"], "icon": "security"},
    {"id": "healthcare-outcomes", "title": "Healthcare Outcomes", "cat": "Data Science", "desc": "Predicting patient outcomes based on historical data.", "tech": ["R-lang", "Tidymodels", "Survival"], "icon": "health_and_safety"},
    {"id": "real-estate", "title": "Real Estate Estimator", "cat": "Data Science", "desc": "Multi-variable regression for property valuation.", "tech": ["Gradient Boosting", "Plotly", "GIS"], "icon": "home"},
    {"id": "sports-perf", "title": "Sports Performance", "cat": "Data Science", "desc": "Athlete performance tracking and injury prediction.", "tech": ["Pandas", "Seaborn", "Stats"], "icon": "fitness_center"},

    # Quantum & Scientific Computing
    {"id": "quantum-sim", "title": "Quantum Simulator", "cat": "Quantum", "desc": "High-speed quantum circuit simulation engine.", "tech": ["Q#", "Python", "NumPy"], "icon": "science"},
    {"id": "quantum-crypto", "title": "Quantum Crypto", "cat": "Quantum", "desc": "Prototype for post-quantum cryptographic security.", "tech": ["Cryptography", "Python", "Math"], "icon": "enhanced_encryption"},
    {"id": "quantum-opt", "title": "Portfolio Optimization", "cat": "Quantum", "desc": "Hybrid Quantum–ML portfolio optimization trials.", "tech": ["Qiskit", "ML", "Python"], "icon": "pie_chart"},
    {"id": "bell-state", "title": "Bell State Visualizer", "cat": "Quantum", "desc": "Visualizing quantum entanglement and Bell states.", "tech": ["Three.js", "JavaScript", "Quantum"], "icon": "share"},
    {"id": "shors-alg", "title": "Shor's Algorithm", "cat": "Quantum", "desc": "Implementation of Shor's integer factorization.", "tech": ["Qiskit", "Python", "Encryption"], "icon": "key"},
    {"id": "qrng", "title": "Quantum RNG", "cat": "Quantum", "desc": "True random number generation using quantum noise.", "tech": ["Physics", "Hardware API", "C++"], "icon": "casino"},
    {"id": "qiskit-chem", "title": "Quantum Chemistry", "cat": "Quantum", "desc": "Simulating molecular bonds using Qiskit Nature.", "tech": ["Qiskit", "Chemistry", "Python"], "icon": "molecule"},
    {"id": "qkd-bb84", "title": "QKD Prototype", "cat": "Quantum", "desc": "BB84 protocol simulation for secure key distribution.", "tech": ["Quantum", "Network", "Python"], "icon": "vpn_key"},
    {"id": "vqe-solver", "title": "VQE Solver", "cat": "Quantum", "desc": "Variational Quantum Eigensolver implementation.", "tech": ["Quantum", "Optimization", "Python"], "icon": "functions"},
    {"id": "grover-visual", "title": "Grover's Search", "cat": "Quantum", "desc": "Interactive visualization of Grover's search algorithm.", "tech": ["Three.js", "React (Ported)", "JS"], "icon": "search"},

    # Automation & Software Engineering
    {"id": "automation-os", "title": "Automation OS", "cat": "Automation", "desc": "500k+ automation lines in a cloud-native OS.", "tech": ["Rust", "Wasm", "Docker"], "icon": "settings_suggest"},
    {"id": "ml-pipeline", "title": "ML Pipeline Builder", "cat": "Automation", "desc": "Low-code interface for building ML training pipelines.", "tech": ["Node.js", "Docker", "Python"], "icon": "hub"},
    {"id": "serverless-etl", "title": "Serverless ETL", "cat": "Automation", "desc": "Data processing system using AWS Lambda & Step Functions.", "tech": ["AWS", "Python", "SQL"], "icon": "cloud_sync"},
    {"id": "task-scheduler", "title": "Task Scheduler", "cat": "Automation", "desc": "Distributed high-availability task scheduling engine.", "tech": ["Go", "Redis", "gRPC"], "icon": "schedule"},
    {"id": "ci-cd-layer", "title": "CI/CD Layer", "cat": "Automation", "desc": "Custom orchestration layer for enterprise CI/CD.", "tech": ["Jenkins", "K8s", "Shell"], "icon": "conveyor_belt"},
    {"id": "log-aggregator", "title": "Log Aggregator", "cat": "Automation", "desc": "Real-time log collection and anomaly alerting.", "tech": ["ELK Stack", "Grafana", "Go"], "icon": "analytics"},
    {"id": "api-gateway", "title": "API Gateway", "cat": "Automation", "desc": "High-performance gateway with JWT & Rate Limiting.", "tech": ["Nginx", "Lua", "Rust"], "icon": "lan"},
    {"id": "iac-modules", "title": "IaC Modules", "cat": "Automation", "desc": "Reusable Terraform & Ansible infrastructure modules.", "tech": ["Terraform", "Ansible", "Cloud"], "icon": "developer_board"},
    {"id": "msg-queue", "title": "Message Queue", "cat": "Automation", "desc": "High-concurrency pub-sub message broker.", "tech": ["Rust", "TCP", "Async"], "icon": "forum"},
    {"id": "security-scanner", "title": "Security Scanner", "cat": "Automation", "desc": "Audit tool for cloud infrastructure compliance.", "tech": ["Python", "Boto3", "Security"], "icon": "rule"},

    # Web, Apps & Gaming Tech
    {"id": "sree-connect", "title": "Sree Connect", "cat": "Web & Apps", "desc": "AI tool suite delivering accessible business tools.", "tech": ["React", "Firebase", "AI"], "icon": "bolt"},
    {"id": "agri-rental", "title": "Agri-Rental", "cat": "Web & Apps", "desc": "Platform for farmers to rent agricultural equipment.", "tech": ["Flutter", "Dart", "Firebase"], "icon": "agriculture"},
    {"id": "combat-ai", "title": "2D Combat AI", "cat": "Web & Apps", "desc": "State-machine based AI for a 2D fighting game.", "tech": ["C#", "Unity", "AI"], "icon": "sports_kabaddi"},
    {"id": "esports-dash", "title": "Esports Analytics", "cat": "Web & Apps", "desc": "Real-time match analytics for pro esports teams.", "tech": ["React", "D3.js", "Socket.io"], "icon": "videogame_asset"},
    {"id": "collab-editor", "title": "Collab Editor", "cat": "Web & Apps", "desc": "Real-time collaborative markdown editor.", "tech": ["WebSockets", "Node.js", "React"], "icon": "edit_note"},
    {"id": "voting-system", "title": "Blockchain Voting", "cat": "Web & Apps", "desc": "Secure, tamper-proof voting system on Ethereum.", "tech": ["Solidity", "Web3.js", "React"], "icon": "how_to_vote"},
    {"id": "indoor-nav", "title": "AR Indoor Nav", "cat": "Web & Apps", "desc": "Augmented Reality navigation for complex buildings.", "tech": ["ARCore", "Unity", "GIS"], "icon": "location_on"},
    {"id": "fitness-track", "title": "Fitness Tracker", "cat": "Web & Apps", "desc": "Health metrics and workout planning with social features.", "tech": ["React Native", "GraphQL", "HealthKit"], "icon": "directions_run"},
    {"id": "physics-pg", "title": "Physics Playground", "cat": "Web & Apps", "desc": "Browser-based 3D physics sandbox using WebGL.", "tech": ["Three.js", "Cannon.js", "JS"], "icon": "vibration"},
    {"id": "pwa-data", "title": "Offline Data PWA", "cat": "Web & Apps", "desc": "Progressive web app for resilient field data collection.", "tech": ["PWA", "IndexedDB", "React"], "icon": "signal_wifi_off"},

    # Research
    {"id": "ethical-ai", "title": "Ethical AI Lab", "cat": "Research", "desc": "Study on the ethical implications of Generative AI.", "tech": ["Policy", "Ethics", "GenAI"], "icon": "balance"},
    {"id": "qnn-vs-cnn", "title": "Quantum vs Classical", "cat": "Research", "desc": "Comparing Quantum NNs against Classical architectures.", "tech": ["PyTorch", "PennyLane", "Stats"], "icon": "compare_arrows"},
    {"id": "fed-learning", "title": "Federated Privacy", "cat": "Research", "desc": "Data privacy research in Federated Learning systems.", "tech": ["Privacy", "ML", "Security"], "icon": "lock"},
    {"id": "bias-recognition", "title": "Recognition Bias", "cat": "Research", "desc": "Analyzing bias in facial recognition algorithms.", "tech": ["Data Science", "Ethics", "Python"], "icon": "visibility_off"},
    {"id": "ai-labor", "title": "AI & Job Markets", "cat": "Research", "desc": "Economic study on the impact of AI on automation.", "tech": ["Economics", "Stats", "AI"], "icon": "work_history"},
    {"id": "xai-health", "title": "Explainable AI", "cat": "Research", "desc": "Improving interpretability of medical AI models.", "tech": ["SHAP", "LIME", "Healthcare"], "icon": "lightbulb"},
    {"id": "multi-agent", "title": "Multi-agent Systems", "cat": "Research", "desc": "Coordination strategies for autonomous swarms.", "tech": ["MAS", "Python", "Simulation"], "icon": "dynamic_feed"},
    {"id": "small-data", "title": "Self-Supervised Learning", "cat": "Research", "desc": "Learning from small datasets with high accuracy.", "tech": ["SSL", "PyTorch", "Research"], "icon": "dataset_lock"},
    {"id": "transformer-hw", "title": "HW Acceleration", "cat": "Research", "desc": "Optimizing Transformer hardware for low-latency.", "tech": ["FPGA", "Verilog", "AI"], "icon": "memory"},
    {"id": "green-data", "title": "Energy Efficiency", "cat": "Research", "desc": "Optimizing power consumption in large data centers.", "tech": ["Sustainability", "Big Data", "Infra"], "icon": "eco"},
]

template = """<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title} | SREE</title>
    <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="vfx.js" defer></script>
    <script id="tailwind-config">
        tailwind.config = {{ darkMode: "class", theme: {{ extend: {{ colors: {{ "primary": "#6366F1", "background-dark": "#0A0A0A" }}, fontFamily: {{ "display": ["Inter", "sans-serif"] }} }} }} }}
    </script>
</head>
<body class="bg-background-dark font-display text-slate-100 selection:bg-primary selection:text-white">
    <nav class="fixed top-0 w-full z-50 border-b border-white/5 bg-background-dark/80 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <a href="index.html" class="text-2xl font-black text-primary">SREE</a>
            <div class="flex items-center gap-10">
                <a href="projects.html" class="text-sm font-medium hover:text-primary transition-colors text-slate-400">← Back to Projects</a>
            </div>
        </div>
    </nav>

    <main class="pt-32 pb-24 max-w-4xl mx-auto px-6">
        <span class="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase rounded-full border border-primary/20 mb-6">{cat}</span>
        <h1 class="text-5xl md:text-7xl font-black mb-6" data-vfx="shuffle">{title}</h1>
        <p class="text-xl text-slate-400 mb-12">{desc}</p>

        <div class="w-full h-64 rounded-2xl bg-gradient-to-tr from-slate-800 to-primary/20 mb-12 border border-white/10 flex items-center justify-center">
            <span class="material-symbols-outlined text-6xl text-primary/50">{icon}</span>
        </div>

        <div class="space-y-8 text-slate-400">
            <p>This project is part of O. Sree Chakra Reddy's extensive technical portfolio, demonstrating high-performance execution and scalable architecture in the field of {cat}.</p>
            
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4 my-8">
                {tech_stack}
            </div>

            <h3 class="text-2xl font-bold text-white mb-4">Challenge & Solution</h3>
            <p>Built with focus on performance and simplicity, solving complex problems in {cat} through innovative technical approaches. This implementation serves as a benchmark for high-output engineering and efficient resource utilization.</p>
        </div>
    </main>
</body>
</html>"""

def tech_chip(t):
    return f'<div class="p-4 rounded-xl bg-white/5 border border-white/10 text-center"><span class="text-xs font-bold uppercase tracking-widest text-primary">{t}</span></div>'

for p in projects:
    tech_stack = "\\n".join([tech_chip(t) for t in p["tech"]])
    content = template.format(
        title=p["title"],
        cat=p["cat"],
        desc=p["desc"],
        icon=p["icon"],
        tech_stack=tech_stack
    )
    filename = f"{p['id']}.html"
    with open(filename, "w", encoding="utf-8") as f:
        f.write(content)

print(f"Generated {len(projects)} project pages.")
