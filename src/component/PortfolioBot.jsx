import React, { useState } from "react";

const STARTER_PROMPTS = [
  "Summarize your 4 yrs experience",
  "What is your tech stack?",
  "Leave my phone/email for Aakash",
];

export default function PortfolioBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! Short on time? Ask me anything about Aakash's skills & experience, or drop your phone/email and he'll reach out!",
    },
  ]);

  const sendMessage = async (textToSend) => {
    const userText = textToSend || input.trim();
    if (!userText || loading) return;

    const updatedMessages = [...messages, { role: "user", content: userText }];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!res.ok) {
        throw new Error(`Chat request failed with status ${res.status}`);
      }

      const data = await res.json();
      setMessages([
        ...updatedMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setMessages([
        ...updatedMessages,
        { role: "assistant", content: "Network error. Please try again!" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        zIndex: 9999,
        fontFamily: "sans-serif",
      }}
    >
      {isOpen ? (
        <div
          role="dialog"
          aria-label="Aakash's AI Assistant"
          style={{
            width: "340px",
            height: "460px",
            backgroundColor: "#111827",
            color: "#f9fafb",
            borderRadius: "14px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.35)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            border: "1px solid #374151",
          }}
        >
          <div
            style={{
              padding: "14px 16px",
              backgroundColor: "#1f2937",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #374151",
            }}
          >
            <div>
              <div style={{ fontWeight: "600", fontSize: "14px" }}>
                Aakash's AI Assistant
              </div>
              <div style={{ fontSize: "11px", color: "#10b981" }}>
                ● Online • Ask or leave contact
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI assistant"
              style={{
                background: "none",
                border: "none",
                color: "#9ca3af",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          <div
            aria-live="polite"
            style={{
              flex: 1,
              padding: "12px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                style={{
                  alignSelf:
                    message.role === "user" ? "flex-end" : "flex-start",
                  backgroundColor:
                    message.role === "user" ? "#2563eb" : "#1f2937",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  maxWidth: "82%",
                  fontSize: "13px",
                  lineHeight: "1.4",
                }}
              >
                {message.content}
              </div>
            ))}
            {loading && (
              <div style={{ fontSize: "12px", color: "#9ca3af" }}>
                Thinking...
              </div>
            )}
          </div>

          {messages.length === 1 && (
            <div
              style={{
                padding: "0 12px 8px",
                display: "flex",
                flexWrap: "wrap",
                gap: "6px",
              }}
            >
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  type="button"
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  style={{
                    fontSize: "11px",
                    padding: "5px 9px",
                    borderRadius: "12px",
                    border: "1px solid #374151",
                    backgroundColor: "#1f2937",
                    color: "#e5e7eb",
                    cursor: "pointer",
                  }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            style={{
              display: "flex",
              padding: "10px",
              borderTop: "1px solid #374151",
              gap: "6px",
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask a question or drop your number..."
              aria-label="Message Aakash's AI Assistant"
              style={{
                flex: 1,
                minWidth: 0,
                padding: "8px 10px",
                borderRadius: "8px",
                border: "1px solid #374151",
                backgroundColor: "#1f2937",
                color: "#fff",
                fontSize: "13px",
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "8px 14px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#2563eb",
                color: "#fff",
                fontWeight: "600",
                fontSize: "13px",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.65 : 1,
              }}
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Aakash's AI Assistant"
          style={{
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "999px",
            padding: "12px 18px",
            fontWeight: "600",
            fontSize: "14px",
            boxShadow: "0 6px 16px rgba(37,99,235,0.4)",
            cursor: "pointer",
          }}
        >
          💬 Ask AI / Leave Contact
        </button>
      )}
    </div>
  );
}
