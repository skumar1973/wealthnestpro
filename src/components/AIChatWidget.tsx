"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Hello! 👋 Welcome. I'm your virtual assistant. Ask me about our services, and I'll do my best to help.",
};

const SUGGESTIONS = [
  "What services do you offer?",
  "How does a home loan work?",
  "How can I contact you?",
];

const API_URL = process.env.NEXT_PUBLIC_CHAT_API_URL;

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll whenever the chat changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, error, isOpen]);

  // Focus input when opening
  useEffect(() => {
    if (isOpen) {
      const timeout = setTimeout(() => inputRef.current?.focus(), 150);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  async function sendMessage(text?: string) {
    const message = (text ?? input).trim();

    if (!message || loading) return;

    if (message.length > 1000) {
      setError("Please keep your message under 1000 characters.");
      return;
    }

    setError("");
    setInput("");
    setLoading(true);

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: message },
    ];

    setMessages(updatedMessages);

    try {
      if (!API_URL) {
        throw new Error("Chat API URL is not configured.");
      }

      const history = updatedMessages
        .slice(1)
        .slice(-6);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          history: history.slice(0, -1),
        }),
      });

if (!response.ok) {
  const data = await response.json().catch(() => null);

  throw new Error(
    data?.error || `Request failed (${response.status})`
  );
}

if (!response.body) {
  throw new Error("Streaming response is not available.");
}

// Add an empty assistant bubble immediately.
setMessages((prev) => [
  ...prev,
  { role: "assistant", content: "" },
]);

const reader = response.body.getReader();
const decoder = new TextDecoder();

let buffer = "";
let streamError = "";

function handleEvent(eventText: string) {
  const dataLine = eventText
    .split(/\r?\n/)
    .find((line) => line.startsWith("data:"));

  if (!dataLine) return;

  const rawData = dataLine.slice(5).trim();

  if (!rawData) return;

  try {
    const event = JSON.parse(rawData);

    if (event.type === "token" && typeof event.text === "string") {
      setMessages((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];

        if (last?.role === "assistant") {
          next[next.length - 1] = {
            ...last,
            content: last.content + event.text,
          };
        }

        return next;
      });
    }

    if (event.type === "error") {
      streamError =
        event.message || "The AI response was interrupted.";
    }
  } catch {
    // Ignore invalid event data.
  }
}

try {
  while (true) {
    const { done, value } = await reader.read();

    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    const events = buffer.split(/\r?\n\r?\n/);
    buffer = events.pop() ?? "";

    for (const eventText of events) {
      handleEvent(eventText);
    }
  }

  buffer += decoder.decode();

  if (buffer.trim()) {
    handleEvent(buffer);
  }
} finally {
  reader.releaseLock();
}

if (streamError) {
  throw new Error(streamError);
}

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    sendMessage();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  function resetChat() {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setError("");
    setLoading(false);
  }

  return (
    <>
      {/* Floating launcher */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open virtual assistant"
          className="fixed bottom-5 right-5 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-[#175D52] text-white shadow-xl transition hover:scale-105 hover:bg-[#124A42]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-7 w-7"
          >
            <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.4-3.2A8.5 8.5 0 1 1 21 11.5Z" />
            <path d="M8 10h8M8 14h5" />
          </svg>
        </button>
      )}

      {/* Chat panel */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 z-[9999] flex h-[min(640px,calc(100dvh-32px))] w-[min(400px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F7FAFF] shadow-2xl sm:bottom-5 sm:right-5">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#175D52] px-4 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-xl">
                🤖
              </div>

              <div>
                <h3 className="text-sm font-semibold">
                  Virtual Assistant
                </h3>
                <p className="text-xs text-white/75">
                  Ask us anything about our services
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* Reset */}
              <button
                type="button"
                onClick={resetChat}
                title="Start a new chat"
                aria-label="Start a new chat"
                disabled={loading}
                className="rounded-lg p-2 transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>

              {/* Close */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
                className="rounded-lg p-2 transition hover:bg-white/15"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5"
                >
                  <path d="m18 6-12 12M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div className="flex flex-col gap-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-md bg-[#175D52] text-white"
                        : "rounded-bl-md border border-slate-200 bg-white text-slate-700 shadow-sm"
                    }`}
                  >
                      {msg.role === "assistant" && !msg.content ? (
                        <span className="inline-flex items-center gap-1">
                          <span className="h-2 w-2 animate-bounce rounded-full bg-[#175D52]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-[#175D52] [animation-delay:150ms]" />
                          <span className="h-2 w-2 animate-bounce rounded-full bg-[#175D52] [animation-delay:300ms]" />
                        </span>
                      ) : (
                        msg.content
                      )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 shadow-sm">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#175D52]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#175D52] [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#175D52] [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  <p>{error}</p>
                  <button
                    type="button"
                    onClick={() => setError("")}
                    className="mt-1 font-medium underline"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Suggestions only at the beginning */}
            {messages.length === 1 && !loading && (
              <div className="mt-5 flex flex-col gap-2">
                <p className="text-xs font-medium text-slate-500">
                  Suggested questions
                </p>

                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="rounded-xl border border-[#175D52]/20 bg-white px-3 py-2.5 text-left text-xs text-[#175D52] transition hover:border-[#175D52] hover:bg-[#175D52]/5"
                  >
                    {suggestion}
                    <span className="float-right">→</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-slate-200 bg-white p-3">
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value.slice(0, 1000));
                  if (error) setError("");
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                rows={1}
                maxLength={1000}
                disabled={loading}
                className="max-h-28 min-h-11 flex-1 resize-y rounded-xl border border-slate-200 bg-[#F7FAFF] px-3 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#175D52] focus:ring-2 focus:ring-[#175D52]/10 disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#175D52] text-white transition hover:bg-[#124A42] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 animate-spin"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="9" strokeOpacity=".25" />
                    <path d="M21 12a9 9 0 0 0-9-9" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-5 w-5"
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                )}
              </button>
            </form>

            <div className="mt-2 flex items-center justify-between px-1">
              <p className="text-[10px] text-slate-400">
                AI responses may not always be accurate.
              </p>
              <p className="text-[10px] text-slate-400">
                {input.length}/1000
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}