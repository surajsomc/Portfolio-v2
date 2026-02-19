"use client";

import { motion } from "framer-motion";
import { Github, Trophy } from "lucide-react";

const projects = [
  {
    title: "AI Agent — Contest Winner",
    description:
      "Intelligent AI agent using LangChain and NVIDIA NIM microservices that autonomously researches topics, synthesizes information from multiple sources, and generates comprehensive reports.",
    impact: "1st Place — AI Engineering Contest",
    tech: ["Python", "LangChain", "FAISS", "NVIDIA NIM", "RAG"],
    github: "https://github.com/surajsomc",
    award: true,
  },
  {
    title: "FoodHub — MadHacks Winner",
    description:
      "\"Tinder for restaurants\" — a social dining discovery platform where users create rooms and collectively swipe through restaurant options. Won Best Use of MongoDB at MadHacks Fall 2023. Integrated Yelp dataset for comprehensive restaurant selection.",
    impact: "Best Use of MongoDB — MadHacks Fall 2023",
    tech: ["React Native", "MongoDB Atlas", "Node.js", "Google Cloud", "Docker", "Kubernetes"],
    github: "https://github.com/surajsomc",
    award: true,
  },
  {
    title: "Automated Savings App — MLH Hackathon",
    description:
      "Full-stack mobile app that automates savings and investments through round-up functionality, directing spare change into diversified investment portfolios with real-time tracking.",
    impact: "Honorable Mention — Major League Hacking",
    tech: ["React Native", "Node.js", "PostgreSQL", "iOS", "Android"],
    github: "https://github.com/surajsomc",
    award: false,
  },
];

export function Projects() {
  return (
    <section id="projects" className="mb-24">
      <div className="section-label flex items-center gap-3 mb-7">
        <span className="block w-5 h-px bg-[#818cf8]" />
        // PROJECTS
      </div>

      <div className="space-y-0.5">
        {projects.map((project, i) => (
          <motion.a
            key={i}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0.92, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group block relative bg-card border border-white/[0.07] p-7 clip-corners gradient-top-border hover:border-white/[0.14] hover:bg-[#151d2e] transition-all"
          >
            <div className="flex items-start justify-between mb-2.5">
              <div className="flex items-center gap-2.5">
                <h3 className="font-heading text-[1.1rem] font-semibold tracking-[-0.02em]">
                  {project.title}
                </h3>
                <span className="text-[#6b7280] group-hover:text-[#818cf8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-sm">
                  ↗
                </span>
              </div>
              <div className="flex items-center gap-3">
                {project.award && (
                  <span className="flex items-center gap-1.5 text-amber-400 text-xs font-medium font-mono">
                    <Trophy className="w-3.5 h-3.5" />
                    Winner
                  </span>
                )}
                <Github className="w-4 h-4 text-[#6b7280] group-hover:text-foreground transition-colors" />
              </div>
            </div>

            <p className="text-[0.88rem] text-muted-foreground leading-relaxed mb-3">
              {project.description}
            </p>

            <div className="impact-line mb-3">{project.impact}</div>

            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="stack-tag">{t}</span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
