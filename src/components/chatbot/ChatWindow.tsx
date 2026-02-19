"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X, Trash2, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { useChat } from "@/hooks/useChat";

interface ChatWindowProps {
  onClose: () => void;
}

export function ChatWindow({ onClose }: ChatWindowProps) {
  const { messages, isLoading, error, remaining, sendMessage, clearChat } = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="fixed bottom-20 right-4 md:right-6 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] glass rounded-xl flex flex-col z-50 shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-green-400 to-purple-400 flex items-center justify-center">
            <Bot className="h-3.5 w-3.5 text-black" />
          </div>
          <div>
            <p className="text-sm font-medium">AI Assistant</p>
            <p className="text-xs text-muted-foreground">Ask about Suraj</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={clearChat}>
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClose}>
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3" ref={scrollRef}>
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-green-400 to-purple-400 flex items-center justify-center mx-auto mb-3">
                <Bot className="h-5 w-5 text-black" />
              </div>
              <p className="text-sm font-medium">Hi! I&apos;m Suraj&apos;s AI assistant.</p>
              <p className="text-xs text-muted-foreground mt-1">
                Ask me about his experience, skills, or projects!
              </p>
            </div>
          )}
          {messages.map((msg, i) => (
            <ChatMessage key={i} role={msg.role} content={msg.content} />
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <div className="h-7 w-7 rounded-full bg-gradient-to-br from-green-400 to-purple-400 flex items-center justify-center shrink-0">
                <Bot className="h-3.5 w-3.5 text-black" />
              </div>
              <div className="bg-secondary rounded-lg px-3 py-2">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          {error && (
            <p className="text-xs text-destructive text-center">{error}</p>
          )}
        </div>
      </div>

      {/* Input */}
      <ChatInput onSend={sendMessage} isLoading={isLoading} remaining={remaining} />
    </motion.div>
  );
}
