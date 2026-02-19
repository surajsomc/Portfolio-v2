"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    name: "Languages",
    skills: ["Java", "Python", "Rust", "Ruby", "TypeScript", "JavaScript", "Go", "C/C++", "SQL", "Bash"],
  },
  {
    name: "Frameworks",
    skills: ["Spring Boot", "Rails", "React", "Next.js", "Node.js", "Express", "Flask", "Django", "React Native", "LangChain", "LangGraph"],
  },
  {
    name: "Cloud & Infra",
    skills: ["AWS (EC2, S3, RDS, Lambda, CDK, ECS, Route53, ACM)", "Docker", "Kubernetes", "Terraform", "CI/CD", "GitHub Actions", "Google Cloud"],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "Redis", "Aurora", "FAISS", "ScyllaDB"],
  },
  {
    name: "ML & AI",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "NVIDIA NIM", "RAG", "LLMs", "Streamlit", "Gemini API"],
  },
  {
    name: "Practices",
    skills: ["System Design", "REST APIs", "gRPC", "Microservices", "Agile/Scrum", "ETL", "Linux", "Git"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="mb-24">
      <div className="section-label flex items-center gap-3 mb-7">
        <span className="block w-5 h-px bg-[#818cf8]" />
        // SKILLS
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
        {skillCategories.map((category, i) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0.92, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="bg-card border border-white/[0.07] p-5 clip-corners hover:border-white/[0.14] hover:bg-[#151d2e] transition-all"
          >
            <div className="font-mono text-[0.68rem] text-[#6b7280] tracking-[0.1em] uppercase mb-2.5">
              {category.name}
            </div>
            <div className="flex flex-wrap gap-x-1 gap-y-0.5">
              {category.skills.map((skill, j) => (
                <span
                  key={skill}
                  className="text-[0.82rem] font-medium text-foreground"
                >
                  {skill}{j < category.skills.length - 1 && (
                    <span className="text-[#6b7280] mx-1">·</span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
