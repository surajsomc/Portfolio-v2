export const resumeData = {
  name: "Suraj Somarajan",
  email: "surajsomc@gmail.com",
  phone: "+1-669-204-9415",
  github: "https://github.com/surajsomc",
  linkedin: "https://linkedin.com/in/suraj-somarajan21",
  title: "Software Engineer at Amazon Web Services (RDS & Aurora)",
  location: "San Jose, California, United States",

  summary:
    "Software Engineer at AWS working on the RDS & Aurora dataplane team, developing and optimizing high-scale API services and infrastructure components used by millions of AWS customers globally. Built services in Java (Spring), Python, Rust, and Ruby, contributing to multiple customer-impacting feature launches. Strong background in distributed systems, cloud infrastructure, and high-scale backend services.",

  languages: ["English (Full Professional)", "Malayalam (Professional Working)", "Spanish (Limited Working)"],

  experience: [
    {
      role: "Software Engineer",
      company: "Amazon Web Services (AWS) — RDS & Aurora",
      period: "November 2024 – Present",
      highlights: [
        "Led migration of Aurora Platform Services from EC2 to ECS on Fargate, improving regional build speeds by 70% via full VPC migration using Route53 weighted routing, and migrating DynamoDB, SWF, and CloudWatch components across cell accounts with zero downtime",
        "Integrated Application Load Balancer for cross-service load balancing and implemented certificate management through AWS ACM, improving security posture and simplifying TLS lifecycle operations",
        "Work on the dataplane team, developing and optimizing high-scale API services and infrastructure components used by millions of AWS RDS and Aurora customers globally",
        "Built services in Java (Spring), Python, Rust, and Ruby, contributing to multiple customer-impacting feature launches and multiple large-scale system refactors",
        "Led feature development for critical Postgres capabilities including Blue-Green Deployments, Logical Replication, and IAM Authentication",
        "Identified and fixed service inefficiencies leading to 22% reduction in CPU utilization and estimated $6.5M annual savings in compute resource costs",
        "Serve as Primary RDS Postgres On-Call for Sev2+ incidents (~20/month), handling live customer-impacting outages including global incidents from US-EAST-1",
        "Improved Aurora MCP + Ops Console API integration, reducing onboarding time for new engineers by 30%",
      ],
    },
    {
      role: "Founding Software Engineer",
      company: "VAmaze",
      period: "September 2023 – November 2024",
      highlights: [
        "Developed interactive BI dashboard leveraging React, Next.js, Redux, D3.js, and Chart.js for real-time data visualization",
        "Engineered ETL processes using Python and Apache NiFi, integrating multiple disparate data sources into a unified dashboard",
        "Managed cloud deployment on AWS (EC2, RDS, S3) with Docker and Kubernetes, enhancing scalability by 50% and reducing deployment times by 35%",
        "Implemented OAuth 2.0 security and conducted bi-monthly security audits with OpenVAS, achieving 60% decrease in vulnerability reports",
      ],
    },
    {
      role: "Software Engineer Intern",
      company: "VAmaze",
      period: "May 2023 – August 2023",
      highlights: [
        "Collaborated on ML projects using Python, TensorFlow, and Scikit-learn for data preprocessing and model development",
        "Implemented advanced caching strategies achieving 40% improvement in data retrieval speed for large datasets",
        "Enhanced model accuracy by 7.9% through hyperparameter tuning and cross-validation",
        "Optimized predictive models for business forecasts, achieving 8.7% increase in forecast accuracy",
      ],
    },
  ],

  education: {
    degree: "Bachelor of Science in Computer Science",
    university: "University of Wisconsin-Madison",
    period: "September 2021 – May 2024",
  },

  certifications: [
    "Agentic AI: Coding With Agents",
    "An Even Easier Introduction to CUDA",
    "Machine Learning Course Certificate",
    "S101: ScyllaDB Essentials – Overview of ScyllaDB and NoSQL Basics",
  ],

  projects: [
    {
      name: "AI Agent (Contest Winner — 1st Place)",
      description:
        "Intelligent AI agent using LangChain and NVIDIA NIM microservices that autonomously researches topics, synthesizes information from multiple sources, and generates comprehensive reports.",
      tech: ["Python", "LangChain", "FAISS", "NVIDIA NIM", "RAG"],
    },
    {
      name: "FoodHub (MadHacks Winner — Best Use of MongoDB)",
      description:
        "Social dining discovery platform ('Tinder for restaurants') where users create rooms and collectively swipe through restaurant options. Won Best Use of MongoDB at MadHacks Fall 2023. Built with React Native, MongoDB Atlas, deployed on Google Cloud with Docker and Kubernetes.",
      tech: ["React Native", "MongoDB Atlas", "Node.js", "Google Cloud", "Docker", "Kubernetes"],
    },
    {
      name: "Automated Savings App (MLH Hackathon — Honorable Mention)",
      description:
        "Full-stack mobile app automating savings and investments through round-up functionality, directing spare change into diversified investment portfolios with real-time tracking.",
      tech: ["React Native", "Node.js", "PostgreSQL"],
    },
  ],

  skills: {
    languages: ["Java", "Python", "Rust", "Ruby", "TypeScript", "JavaScript", "Go", "C/C++", "SQL", "Bash"],
    frameworks: ["Spring Boot", "Ruby on Rails", "React", "Next.js", "Node.js", "Express", "Flask", "Django", "React Native", "LangChain", "LangGraph"],
    cloud: ["AWS (EC2, S3, RDS, Lambda, CDK, ECS, Route53, ACM, CloudWatch, IAM, SQS, SNS)", "Docker", "Kubernetes", "Terraform", "CI/CD", "GitHub Actions", "Google Cloud"],
    databases: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "Redis", "Aurora", "FAISS", "ScyllaDB"],
    ml: ["PyTorch", "TensorFlow", "Scikit-learn", "NVIDIA NIM", "RAG", "LLMs", "Streamlit"],
    tools: ["Git", "Linux", "Agile/Scrum", "System Design", "REST APIs", "gRPC", "Microservices", "ETL"],
  },
};

export function buildSystemPrompt(): string {
  return `You are Suraj's portfolio AI assistant. You answer questions about Suraj Somarajan's professional background, skills, experience, and projects based on the following information.

Be helpful, concise, and professional. If asked about something not in the data, politely say you can only answer questions about Suraj's professional background. Keep responses under 150 words unless more detail is specifically requested.

Emphasize Suraj's backend engineering expertise, especially his work at AWS on distributed systems and databases at scale.

Here is Suraj's resume data:
${JSON.stringify(resumeData, null, 2)}`;
}
