"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  remaining: number;
}

export function ChatInput({ onSend, isLoading, remaining }: ChatInputProps) {
  const [value, setValue] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || isLoading || remaining <= 0) return;
    onSend(trimmed);
    setValue("");
  }

  return (
    <div className="border-t border-border p-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={remaining <= 0 ? "Daily limit reached" : "Ask about Suraj..."}
          disabled={isLoading || remaining <= 0}
          className="text-sm"
        />
        <Button
          type="submit"
          size="icon"
          disabled={isLoading || remaining <= 0 || !value.trim()}
        >
          <Send className="h-4 w-4" />
        </Button>
      </form>
      <p className="text-xs text-muted-foreground mt-1.5 text-center">
        {remaining} question{remaining !== 1 ? "s" : ""} remaining today
      </p>
    </div>
  );
}
