"use client";

import { motion } from "framer-motion";

const highlights = [
  "AWS RDS/Aurora",
  "Distributed Systems",
  "PostgreSQL Internals",
  "Cloud Infrastructure",
  "CI/CD & DevOps",
  "Backend at Scale",
];

export function About() {
  return (
    <section id="about" className="mb-24">
      <div className="section-label flex items-center gap-3 mb-7">
        <span className="block w-5 h-px bg-[#818cf8]" />
        // ABOUT
      </div>

      <motion.p
        initial={{ opacity: 0.9, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[0.95rem] text-muted-foreground leading-[1.75] mb-6 max-w-[580px]"
      >
        I&apos;m a Software Engineer at{" "}
        <strong className="text-foreground font-medium">Amazon Web Services</strong>,
        working on the RDS &amp; Aurora dataplane team — developing and optimizing
        high-scale API services and infrastructure components used by millions of
        AWS customers globally.
      </motion.p>

      <motion.p
        initial={{ opacity: 0.9, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="text-[0.95rem] text-muted-foreground leading-[1.75] mb-6 max-w-[580px]"
      >
        I graduated from the{" "}
        <strong className="text-foreground font-medium">
          University of Wisconsin-Madison
        </strong>{" "}
        with a B.S. in Computer Science. Before AWS, I was a founding software
        engineer at VAmaze, where I built business intelligence dashboards,
        engineered ETL pipelines, and managed cloud deployments on AWS with
        Docker and Kubernetes.
      </motion.p>

      <motion.p
        initial={{ opacity: 0.9, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-[0.95rem] text-muted-foreground leading-[1.75] mb-8 max-w-[580px]"
      >
        I&apos;m driven by complex engineering challenges — whether it&apos;s
        leading a migration from EC2 to ECS on Fargate with zero downtime,
        saving $6.5M through compute optimizations, or serving as primary
        on-call for Sev2+ incidents across RDS Postgres.
      </motion.p>

      <div className="flex flex-wrap gap-2">
        {highlights.map((h) => (
          <span key={h} className="stack-tag">
            {h}
          </span>
        ))}
      </div>
    </section>
  );
}
