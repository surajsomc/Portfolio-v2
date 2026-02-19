"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    title: "Software Engineer",
    company: "Amazon Web Services (RDS & Aurora)",
    period: "Nov 2024 – Present",
    desc: "Work on the dataplane team, building and optimizing the API services and infrastructure behind AWS RDS and Aurora. I love diving deep into distributed systems problems and making things work reliably at scale.",
    achievements: [
      "Led migration of Aurora Platform Services from EC2 to ECS on Fargate — full VPC migration using Route53 weighted routing with zero downtime",
      "Integrated ALB for cross-service load balancing and implemented certificate management through AWS ACM",
      "Own feature development for critical Postgres capabilities including Blue-Green Deployments, Logical Replication, and IAM Authentication",
      "Found and fixed inefficiencies in internal services that significantly reduced compute costs",
      "Serve as Primary RDS Postgres On-Call, debugging complex dataplane issues like IPTables misconfigurations and replication lag",
      "Improved Aurora MCP + Ops Console API integration to streamline onboarding for new engineers",
    ],
    tech: ["Java", "Spring", "Rust", "Ruby", "Python", "AWS CDK", "ECS", "DynamoDB", "Route53"],
  },
  {
    title: "Founding Software Engineer",
    company: "VAmaze",
    period: "Sep 2023 – Nov 2024",
    desc: "Joined early and wore many hats — built the BI dashboard from scratch, set up data pipelines, managed cloud infrastructure, and owned the security posture of the platform.",
    achievements: [
      "Built an interactive BI dashboard with React, Next.js, Redux, D3.js, and Chart.js for real-time data visualization",
      "Engineered ETL pipelines using Python and Apache NiFi, unifying multiple disparate data sources into a single dashboard",
      "Managed cloud deployment on AWS with Docker and Kubernetes, handling scaling and reliability",
      "Implemented OAuth 2.0 and ran bi-monthly security audits with OpenVAS to keep the platform secure",
    ],
    tech: ["React", "Next.js", "Redux", "D3.js", "Python", "Apache NiFi", "Docker", "Kubernetes", "AWS"],
  },
  {
    title: "Software Engineer Intern",
    company: "VAmaze",
    period: "May 2023 – Aug 2023",
    desc: "Worked on machine learning projects focused on improving data processing and predictive analytics — got hooked on the intersection of systems engineering and ML.",
    achievements: [
      "Implemented caching strategies and database optimizations to speed up data retrieval for large datasets",
      "Improved model accuracy through hyperparameter tuning and cross-validation",
      "Optimized predictive models for business forecasting, helping the team make better data-driven decisions",
    ],
    tech: ["Python", "TensorFlow", "Scikit-learn", "PostgreSQL", "ML"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="mb-24">
      <div className="section-label flex items-center gap-3 mb-7">
        <span className="block w-5 h-px bg-[#818cf8]" />
        // EXPERIENCE
      </div>

      <div className="space-y-0.5">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0.92, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="grid grid-cols-[140px_1fr] gap-6 py-6 border-b border-white/[0.07] last:border-b-0"
          >
            <div className="font-mono text-[0.72rem] text-[#6b7280] pt-1 whitespace-nowrap">
              {exp.period}
            </div>
            <div>
              <h3 className="text-base font-semibold tracking-[-0.01em] mb-1">
                {exp.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">{exp.company}</p>
              <p className="text-[0.88rem] text-muted-foreground leading-relaxed mb-3">
                {exp.desc}
              </p>

              {/* Achievements */}
              <ul className="space-y-1.5 mb-4">
                {exp.achievements.map((a, j) => (
                  <li
                    key={j}
                    className="text-[0.84rem] text-muted-foreground flex gap-2 leading-relaxed"
                  >
                    <span className="text-[#818cf8] mt-1 shrink-0 text-xs">▹</span>
                    {a}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {exp.tech.map((t) => (
                  <span key={t} className="stack-tag">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
