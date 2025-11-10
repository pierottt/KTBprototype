"use client";

import { useRef, useEffect } from "react";
import { PhoneCall, Send } from "lucide-react"; // ✅ added Send icon

import type { ChatMessage } from "@/context/mock-data-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/toaster";

interface ChatBoxProps {
  messages: ChatMessage[];
  contactLabel: string;
}

export function ChatBox({ messages, contactLabel }: ChatBoxProps) {
  const { toast } = useToast();
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleCall = () =>
    toast({
      title: "Calling…",
      description: `Connecting to ${contactLabel} (mock)`
    });

  return (
    <Card className="flex flex-col w-full h-full max-w-3xl mx-auto bg-white shadow-lg rounded-3xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between bg-sky-100 px-6 py-4 border-b border-slate-200">
        <h3 className="text-2xl font-semibold text-slate-800">
          {contactLabel}
        </h3>
        <Button
          variant="ghost"
          className="flex items-center gap-2 text-sky-600 hover:text-sky-800"
          onClick={handleCall}
        >
          <PhoneCall className="w-6 h-6" />
        </Button>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-slate-50 to-slate-100">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.type === "sent" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`relative max-w-[80%] px-5 py-3 rounded-3xl text-lg shadow-sm ${
                message.type === "sent"
                  ? "bg-sky-500 text-white rounded-br-none"
                  : "bg-white text-slate-800 rounded-bl-none border border-slate-200"
              }`}
            >
              <p>{message.text}</p>
              <span className="absolute bottom-1 right-3 text-xs opacity-60">
                {message.timestamp}
              </span>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-slate-200 bg-white px-5 py-4 flex items-center gap-3">
        <input
          placeholder="Type a message..."
          className="flex-1 rounded-full border border-slate-300 px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
          disabled
        />
        <Button className="rounded-full p-3 bg-sky-500 hover:bg-sky-600 text-white">
          <Send className="w-5 h-5" /> {/* ✅ replaced text with icon */}
        </Button>
      </div>
    </Card>
  );
}
