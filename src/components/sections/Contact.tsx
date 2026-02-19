"use client";

import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="pt-12">
      <div className="section-label flex items-center gap-3 mb-7">
        <span className="block w-5 h-px bg-[#818cf8]" />
        // CONTACT
      </div>

      <motion.div
        initial={{ opacity: 0.92, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative p-10 bg-gradient-to-br from-[rgba(129,140,248,0.05)] to-[rgba(59,130,246,0.03)] border border-white/[0.07] clip-corners overflow-hidden"
      >
        {/* Gradient border overlay */}
        <div
          className="absolute inset-[-1px] pointer-events-none clip-corners"
          style={{
            padding: "1px",
            background: "linear-gradient(135deg, rgba(129,140,248,0.25), transparent 50%, rgba(52,211,153,0.12))",
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        <h3 className="font-heading text-[1.8rem] font-bold tracking-[-0.03em] mb-2.5">
          Let&apos;s build something.
        </h3>
        <p className="text-[0.92rem] text-muted-foreground leading-relaxed mb-7 max-w-[440px]">
          Interested in working together or have a question? Reach out directly
          or chat with my AI assistant.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="mailto:surajsomc@gmail.com"
            className="inline-flex items-center gap-2.5 px-7 py-3 bg-gradient-to-br from-[#818cf8] to-[#3b82f6] text-white text-[0.88rem] font-semibold clip-corners-sm hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(129,140,248,0.2)] transition-all"
          >
            Get In Touch
          </a>

          <button
            onClick={() => document.dispatchEvent(new CustomEvent("open-chatbot"))}
            className="inline-flex items-center gap-2 px-5 py-3 bg-white/[0.03] border border-white/[0.07] text-muted-foreground text-[0.82rem] font-medium hover:border-white/[0.14] hover:text-foreground transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            Ask my AI
          </button>

          <CopyEmail />
        </div>
      </motion.div>
    </section>
  );
}

function CopyEmail() {
  const handleCopy = () => {
    navigator.clipboard.writeText("surajsomc@gmail.com");
    const el = document.getElementById("copy-label");
    if (el) {
      el.textContent = "COPIED!";
      el.style.color = "#34d399";
      setTimeout(() => {
        el.textContent = "COPY";
        el.style.color = "";
      }, 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-2.5 px-5 py-3 bg-white/[0.03] border border-white/[0.07] text-muted-foreground font-mono text-[0.78rem] hover:border-white/[0.14] hover:text-foreground transition-all cursor-pointer"
    >
      surajsomc@gmail.com
      <span id="copy-label" className="text-[0.68rem] text-[#6b7280] font-sans font-medium transition-colors">
        COPY
      </span>
    </button>
  );
}
