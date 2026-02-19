import { Sidebar } from "@/components/layout/Sidebar";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { ChatWidget } from "@/components/chatbot/ChatWidget";

export default function Home() {
  return (
    <div className="relative z-[2] flex max-w-[1280px] mx-auto min-h-screen px-6 md:px-12 gap-4">
      <Sidebar />
      <main className="flex-1 pt-24 pb-24 md:pl-16 min-w-0">
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <ChatWidget />
    </div>
  );
}
