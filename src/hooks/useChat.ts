"use client";

import { useState, useCallback } from "react";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const CLIENT_LIMIT = 10;
const STORAGE_KEY = "portfolio-chat-count";

function getClientCount(): number {
  if (typeof window === "undefined") return 0;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return 0;
  const { count, date } = JSON.parse(stored);
  // Reset if different day
  if (date !== new Date().toDateString()) return 0;
  return count;
}

function incrementClientCount(): number {
  const current = getClientCount();
  const next = current + 1;
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ count: next, date: new Date().toDateString() })
  );
  return next;
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remaining, setRemaining] = useState(() => CLIENT_LIMIT - getClientCount());

  const sendMessage = useCallback(async (content: string) => {
    if (remaining <= 0) {
      setError("You've reached the daily limit of 10 questions. Please try again tomorrow!");
      return;
    }

    const userMessage: ChatMessage = { role: "user", content };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const allMessages = [...messages, userMessage];
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: allMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      const serverRemaining = res.headers.get("X-RateLimit-Remaining");
      if (serverRemaining !== null) {
        setRemaining(parseInt(serverRemaining, 10));
      }

      incrementClientCount();
      setRemaining((prev) => Math.max(0, prev - 1));

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: data.message,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setError("Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [messages, remaining]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isLoading, error, remaining, sendMessage, clearChat };
}
