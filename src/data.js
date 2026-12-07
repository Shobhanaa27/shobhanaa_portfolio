// ===== Edit everything about the site from this file =====

export const profile = {
  name: "Shobhanaa R",
  title: "Aspiring Software Developer | Java Full Stack Developer | CSE Graduate (2026)",
  roles: ["Aspiring Software Developer", "Java Full Stack Developer"],
  intro:
    "I build practical software applications with Java, Spring Boot, React.js and Python, and I enjoy turning real problems into clean, working products.",
  summary:
    "Computer Science Engineering graduate, passionate about software development, full-stack web technologies, and AI-driven applications. Interested in building practical applications using Java, Spring Boot, React.js, Python, and modern technologies. Enthusiastic about learning new technologies and developing scalable software solutions.",
  email: "shobhanaa2004@gmail.com",
  github: "https://github.com/Shobhanaa27",
  linkedin: "https://www.linkedin.com/in/shobhanaa-r-160932269",
};

export const education = [
  {
    institution: "Sona College of Technology",
    degree: "B.E. Computer Science and Engineering",
    period: "2022 – 2026",
    score: "CGPA: 8.96/10",
  },
  {
    institution: "Holy Angels’ Girls Matric Higher Secondary School",
    degree: "Higher Secondary (12th)",
    period: "2021 – 2022",
    score: "88.6%",
  },
  {
    institution: "Holy Angels’ Girls Matric Higher Secondary School",
    degree: "SSLC (10th)",
    period: "2019 – 2020",
    score: "83%",
  },
];

export const aboutPoints = [
  "Focused on Java Full Stack Development, from REST APIs and databases to React interfaces.",
  "Comfortable across frontend and backend development, including Spring Boot, Flask and FastAPI.",
  "Interested in AI, LLM applications and cloud computing, with hands-on RAG work.",
  "Strong problem-solving mindset and a habit of continuous learning.",
  "Built academic and practical software projects, from idea to working application.",
];

export const skills = {
  "Programming Languages": ["Java", "C Programming", "Python", "JavaScript", "MySQL"],
  Frontend: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap"],
  Backend: ["Java", "Spring Boot", "REST APIs", "Python Flask", "FastAPI"],
  "Cloud Technologies": ["AWS" ,"EC2", "S3", "IAM Fundamentals","Docker"],
  "AI and Technologies": [
    "Retrieval-Augmented Generation (RAG)",
    "Large Language Models (LLMs)",
    "FAISS",
    "Sentence Transformers",
  ],
  "Tools and Platforms": ["Git", "GitHub", "VS Code", "Eclipse", "MySQL Workbench", "AWS"],
};

// github / demo: leave "" to hide the button.
export const projects = [
  {
    title: "Placement Advisory System using RAG-based LLM",
    description: "An AI-powered advisory system that answers placement questions from institutional placement data.",
    features: [
      "Semantic retrieval using FAISS and Sentence Transformers",
      "Qwen2.5-3B-Instruct generates context-aware responses",
      "Best Paper Award at ICCICS 2026",
    ],
    tech: ["Python", "FastAPI", "React.js", "FAISS", "Sentence Transformers", "Qwen LLM"],
    github: "https://github.com/Shobhanaa27/PlacementAdvisoryLLM",
    demo: "",
  },
  {
    title: "Sona R&D Web Portal",
    description: "A web portal to manage and track institutional research and development activities.",
    features: ["Projects module for department-wise project management", "Structured tracking of research activities"],
    tech: ["Java", "Spring Boot", "React.js", "MySQL"],
    // github: "https://github.com/your-username/sona-rnd-portal",
    demo: "",
  },
  {
    title: "HelpNet – Community Help Portal",
    description: "A web application that connects people who need assistance with individuals willing to help.",
    features: ["Post and browse help requests", "Volunteers can offer help", "Community-focused listings"],
    tech: ["Java", "Spring Boot", "React.js", "MySQL"],
    github: "https://github.com/Shobhanaa27/HelpNet-A-Community-Help-Portal",
    demo: "",
  },
  {
    title: "Vaccination Slot Booking System",
    description: "A web application for managing vaccination slot bookings.",
    features: ["Slot booking and management", "Availability tracking"],
    tech: ["Java", "Spring Boot", "React.js", "MySQL"],
    github: "https://github.com/Shobhanaa27/Vaxicare-Vaccination-Slot-Booking-System",
    demo: "",
  },
];

export const experience = [
  {
    role: "Java Full Stack Developer",
    org: "Infosys SpringBoard Internship 5.0",
    period: "February 2025 – April 2025",
    mode: "Virtual",
    points: [
      "Participated in a virtual internship focused on Java Full Stack Development.",
      "Worked on an Expense Management System.",
      "Gained practical exposure to frontend, backend and database integration.",
    ],
  },
];

export const certifications = [
  { name: "AWS Certified Cloud Practitioner", detail: "Score: 781/1000" },
  { name: "Java Foundation Certification", detail: "" },
  { name: "HackerRank SQL Basics", detail: "" },
  { name: "NPTEL – Design Thinking", detail: "" },
  { name: "NPTEL – Problem Solving through C", detail: "" },
  { name: "NPTEL – Programming in Java", detail: "" },
];

export const achievements = [
  {
    title: "Best Paper Award – ICCICS 2026",
    detail: "For the Placement Advisory System using RAG-based LLM.",
    featured: true,
  },
  { title: "Academic Excellence Award", detail: "Received for Four consecutive years." },
  { title: "Second Prize – Green Computing- Responsible AI Poster Presentation", detail: "2024" },
  { title: "Smart India Hackathon 2023", detail: "Participant" },
  { title: "Sona Techathon 2025", detail: "Participant" },
  { title: "Technical workshops and events", detail: "Regular participation" },
];

export const navLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Certifications",
  "Achievements",
  "Contact",
];