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
        working on the RDS &amp; Aurora dataplane team. I build and optimize the
        API services and infrastructure that sit behind one of AWS&apos;s most
        widely used database services.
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
        with a B.S. in Computer Science. Before AWS, I was a founding engineer
        at VAmaze, where I got to build things end-to-end — from BI dashboards
        and data pipelines to cloud infrastructure and security.
      </motion.p>

      <motion.p
        initial={{ opacity: 0.9, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-[0.95rem] text-muted-foreground leading-[1.75] mb-8 max-w-[580px]"
      >
        I genuinely enjoy working on hard infrastructure problems — migrating
        services with zero downtime, debugging replication issues at 2am, or
        figuring out why a query plan changed. The deeper the rabbit hole, the
        more fun it gets.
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
