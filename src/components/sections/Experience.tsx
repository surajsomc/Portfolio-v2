"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    title: "Software Engineer",
    company: "Amazon Web Services (RDS & Aurora)",
    period: "Nov 2024 – Present",
    desc: "Work on the dataplane team, developing and optimizing high-scale API services and infrastructure components used by millions of AWS RDS and Aurora customers globally.",
    highlight: "$6.5M annual savings — 70% faster builds — 12+ feature launches — Primary on-call for Sev2+",
    achievements: [
      "Led migration of Aurora Platform Services from EC2 to ECS on Fargate with zero downtime, improving regional build speeds by 70% via full VPC migration using Route53 weighted routing",
      "Integrated Application Load Balancer for cross-service load balancing and implemented certificate management through AWS ACM, improving security posture and simplifying TLS lifecycle operations",
      "Led feature development for critical Postgres capabilities including Blue-Green Deployments, Logical Replication, and IAM Authentication, improving stability and enabling enterprise adoption",
      "Identified and fixed service inefficiencies leading to 22% reduction in CPU utilization and estimated $6.5M annual savings in compute resource costs",
      "Serve as Primary RDS Postgres On-Call for Sev2+ incidents (~20/month), handling live customer-impacting outages including global incidents from US-EAST-1",
      "Improved Aurora MCP + Ops Console API integration, reducing onboarding time for new engineers by 30%",
    ],
    tech: ["Java", "Spring", "Rust", "Ruby", "Python", "AWS CDK", "ECS", "DynamoDB", "Route53"],
  },
  {
    title: "Founding Software Engineer",
    company: "VAmaze",
    period: "Sep 2023 – Nov 2024",
    desc: "Built business intelligence dashboards, engineered ETL pipelines, and managed cloud deployments for a growing startup.",
    highlight: "50% scalability increase — 60% fewer vulnerabilities — 35% faster deployments",
    achievements: [
      "Developed interactive BI dashboard leveraging React, Next.js, Redux, D3.js, and Chart.js for real-time data visualization and decision-making",
      "Engineered ETL processes using Python and Apache NiFi, integrating multiple disparate data sources into a unified dashboard system",
      "Managed cloud deployment on AWS (EC2, RDS, S3) with Docker and Kubernetes, enhancing system scalability by 50% and reducing deployment times by 35%",
      "Implemented OAuth 2.0 security and conducted bi-monthly security audits with OpenVAS, achieving 60% decrease in vulnerability reports",
    ],
    tech: ["React", "Next.js", "Redux", "D3.js", "Python", "Apache NiFi", "Docker", "Kubernetes", "AWS"],
  },
  {
    title: "Software Engineer Intern",
    company: "VAmaze",
    period: "May 2023 – Aug 2023",
    desc: "Collaborated on machine learning projects, optimizing data preprocessing, model development, and predictive analytics.",
    highlight: "40% faster data retrieval — 7.9% model accuracy improvement — 8.7% forecast accuracy gain",
    achievements: [
      "Implemented advanced caching strategies and database techniques, achieving 40% improvement in data retrieval speed for large datasets",
      "Elevated model accuracy by 7.9% through hyperparameter tuning and cross-validation techniques",
      "Optimized predictive models for critical business forecasts, achieving 8.7% increase in forecast accuracy",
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

              {/* Key impact */}
              <div className="impact-line mb-3">{exp.highlight}</div>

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
