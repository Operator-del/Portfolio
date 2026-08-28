export const portfolioData = {
  personal: {
    name: "Het Mehta.",
    title: "AI Engineer & Full Stack Developer",
    quote: '"Crafting digital experiences that feel physical, memorable, and meticulously engineered."',
    heroTags: [
      "AI & Machine Learning",
      "Cybersecurity (OSINT)",
      "Full-Stack Development",
      "Parul University"
    ],
    status: "Available for Internships",
    bioSnippet: "Hey, I'm Het — an AI Engineering student from Vadodara, currently in my third year at Parul University.",
    cgpa: "8.17 / 10",
    location: "Vadodara, Gujarat, India",
    email: "hetmehta0907@gmail.com",
    education: {
      institution: "Parul University",
      location: "Vadodara, India",
      degree: "Bachelor of Engineering in Artificial Intelligence",
      period: "May 2023 – Apr 2027",
      cgpa: "8.17 / 10",
      coursework: [
        "Data Structures",
        "Algorithms",
        "Databases & SQL",
        "Artificial Intelligence",
        "Machine Learning",
        "Computer Networks",
        "Operating System"
      ]
    },
    socials: {
      linkedin: "https://www.linkedin.com/in/het-mehta-81b65a383",
      github: "https://github.com/Operator-del",
      leetcode: "https://leetcode.com/u/HetMehtaYt",
      email: "mailto:hetmehta0907@gmail.com"
    }
  },

  projects: [
    {
      id: "opentrace",
      number: "01",
      title: "OpenTrace",
      subtitle: "AI-Powered Cyber Risk & Digital Footprint Analyzer",
      period: "Apr 2026 – May 2026",
      category: "Cybersecurity & AI",
      badge: "Featured AI Project",
      image: "/images/opentrace.jpg",
      description: "An advanced cybersecurity intelligence platform that performs ethical OSINT reconnaissance to analyze public digital footprints, detect cross-platform account correlation, and provide actionable AI privacy hardening guidelines.",
      metrics: [
        { label: "Platforms Scanned", val: "GitHub, LinkedIn, Instagram" },
        { label: "AI Model", val: "Groq LPU LLM Engine" },
        { label: "Graph Engine", val: "React Flow Visualizer" },
        { label: "Security", val: "JWT + Bcrypt Hashing" }
      ],
      highlights: [
        "Developed an AI-powered system to analyze public digital footprints using ethical OSINT techniques.",
        "Built a multi-platform username scanner for GitHub, LinkedIn, and Instagram profiles.",
        "Designed a futuristic cybersecurity telemetry dashboard using React.js and Tailwind CSS principles.",
        "Implemented interactive graph visualization using React Flow for connected account relationship mapping.",
        "Engineered real-time privacy vulnerability audits and AI recommendations powered by Groq API.",
        "Secured application layer with enterprise JWT authentication and bcrypt password hashing."
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Groq API", "React Flow", "JWT"],
      githubUrl: "https://github.com/Operator-del",
      simulationType: "osint"
    },
    {
      id: "ev-locator",
      number: "02",
      title: "EV Charging Station Locator AI",
      subtitle: "Intelligent Spatial Routing & Station Proximity Engine",
      period: "Dec 2025 – Mar 2026",
      category: "AI & Geo-Algorithms",
      badge: "Algorithm Optimization",
      image: "/images/ev_locator.jpg",
      description: "An intelligent geospatial navigation and proximity computing platform designed to locate and recommend optimal electric vehicle charging stations with 40% reduced query latency using custom distance optimization algorithms.",
      metrics: [
        { label: "Query Speedup", val: "40% Faster Search" },
        { label: "Station Records", val: "100+ Live Nodes" },
        { label: "Tested Datasets", val: "3 Rigorous Batches" },
        { label: "Recommendation", val: "Top 5 Nearest" }
      ],
      highlights: [
        "Architected an intelligent spatial algorithm to identify nearest EV charging stations from current coordinates.",
        "Processed and indexed multi-source geographic datasets containing 100+ charging stations.",
        "Reduced spatial search computational latency by 40% using optimized distance matrix algorithms.",
        "Integrated Google Maps API for real-time turnkey directions and interactive pin overlays.",
        "Engineered dynamic top-5 nearest station ranking with power rating and availability indicators.",
        "Validated and benchmarked precision across 3 distinct real-world geospatial datasets."
      ],
      technologies: ["Python", "Google Maps API", "Pandas", "NumPy", "Geospatial Distance Algorithms", "Flask"],
      githubUrl: "https://github.com/Operator-del",
      simulationType: "ev"
    }
  ],

  skillCategories: [
    {
      category: "Artificial Intelligence & ML",
      icon: "🧠",
      skills: [
        { name: "Machine Learning Basics", level: "Core" },
        { name: "XGBoost", level: "Tabular" },
        { name: "Classification Models", level: "Predictive" },
        { name: "Hugging Face Transformers", level: "NLP" },
        { name: "Groq LLM Integration", level: "GenAI" },
        { name: "Scikit-Learn", level: "Modeling" }
      ]
    },
    {
      category: "Programming Languages",
      icon: "💻",
      skills: [
        { name: "Python", level: "Primary" },
        { name: "SQL", level: "Databases" },
        { name: "JavaScript", level: "Web" },
        { name: "HTML / CSS", level: "UI Structure" },
        { name: "Data Structures & Algorithms", level: "CS Core" }
      ]
    },
    {
      category: "Frameworks & Backend",
      icon: "⚡",
      skills: [
        { name: "Django", level: "Python" },
        { name: "Flask", level: "Microservices" },
        { name: "React.js", level: "Frontend" },
        { name: "Node.js & Express.js", level: "REST APIs" },
        { name: "React Flow", level: "Graph Viz" },
        { name: "JWT Authentication", level: "Security" }
      ]
    },
    {
      category: "Data Science & Databases",
      icon: "📊",
      skills: [
        { name: "Pandas & NumPy", level: "Analytics" },
        { name: "Matplotlib", level: "Data Viz" },
        { name: "MySQL", level: "Relational" },
        { name: "MongoDB", level: "NoSQL" },
        { name: "Power BI", level: "Dashboards" }
      ]
    },
    {
      category: "Tools & DevOps",
      icon: "🛠️",
      skills: [
        { name: "Git & GitHub", level: "VCS" },
        { name: "Docker", level: "Containers" },
        { name: "Postman", level: "API Testing" },
        { name: "VS Code", level: "Development" },
        { name: "Jupyter Notebook", level: "Data Science" }
      ]
    }
  ],

  journalEntries: [
    {
      id: 1,
      role: "GenAI Data Analytics Simulation",
      company: "Tata Group (Forage)",
      date: "2026",
      details: [
        "Delivered predictive data modeling, exploratory business analytics, and generative AI data translation for enterprise stakeholder decisions.",
        "Engineered synthetic data pipelines and contextual prompt templates."
      ]
    },
    {
      id: 2,
      role: "Computer Networks & Internet Protocol",
      company: "NPTEL, IIT Kharagpur",
      date: "2025",
      details: [
        "In-depth academic qualification covering routing protocols, TCP/IP stack layers, network security architectures, and distributed systems.",
        "Achieved certified proficiency under IIT Kharagpur examination standards."
      ]
    },
    {
      id: 3,
      role: "Hugging Face Transformers & NLP",
      company: "Simplilearn SkillUp",
      date: "2026",
      details: [
        "Trained on transformer attention mechanisms, tokenizers, BERT fine-tuning, and open-source Hugging Face model deployment.",
        "Evaluated self-attention head distributions on classification datasets."
      ]
    },
    {
      id: 4,
      role: "IoT and Digital Transformation",
      company: "Cisco Networking Academy",
      date: "2025",
      details: [
        "Mastered edge computing telemetry, sensor network topologies, and industrial IoT architecture standards.",
        "Conducted simulation experiments on packet delivery and latency under network congestion."
      ]
    },
    {
      id: 5,
      role: "Model United Nations Delegate",
      company: "UNHCR & 10+ MUN Debates",
      date: "2024 – 2025",
      details: [
        "Participated as delegate in over 10 MUN conferences, conducting policy research, resolution drafting, and multilateral negotiations.",
        "Awarded recognition in the UNHCR MUN Refugee Challenge for drafting humanitarian policy frameworks."
      ]
    },
    {
      id: 6,
      role: "State Level Chess Competitor",
      company: "Gujarat State Chess Championship",
      date: "Strategic Excellence",
      details: [
        "Competed in high-stakes state tournament against 50+ rated players.",
        "Demonstrated deep tactical calculation, patience, and rapid decision-making under intense tournament clock conditions."
      ]
    }
  ],

  linkedinShareKit: {
    profileUrl: "https://www.linkedin.com/in/het-mehta-81b65a383",
    samplePost: `🚀 Pleased to share my new Architectural Editorial Portfolio!

As an AI Engineering student at Parul University (CGPA: 8.17/10), I build intelligent systems at the intersection of Machine Learning, Ethical Cyber Intelligence (OSINT), and modern web architectures.

Featured in this archive:
🛡️ OpenTrace — AI-powered Cyber Risk & OSINT digital footprint analyzer (React.js, Groq API, React Flow)
⚡ EV Charging Station Locator AI — Geospatial navigation engine with 40% latency reduction
🧠 Interactive Neural Skills Matrix & live dossier telemetry
📄 Official ATS-ready Resume viewer & one-click download

🔗 Check out the interactive experience and let me know your thoughts!
Open to AI internships, software engineering roles, and innovative collaborations.

#ArtificialIntelligence #MachineLearning #WebDevelopment #ThreeJS #CyberSecurity #OSINT #ParulUniversity #Portfolio #HetMehta`
  }
};
