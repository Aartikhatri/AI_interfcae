import React, { useEffect, useRef, useState } from "react";
const GROQ_API_KEY = import.meta.env.VITE_APP_GROQ_API_KEY;

export default function ChatPanel() {
  const [messages, setMessages] = useState<{ role: string; text: string }[]>(
    []
  );
  const [loading, setLoading] = useState(false);

  const [input, setInput] = useState("Hello, can you summarize React?");

  const bottomRef = useRef(null);

  // ⭐ ADDED — state for editing
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function send() {
    if (!input.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              { role: "system", content: "You are a helpful assistant." },
              { role: "user", content: input },
            ],
          }),
        }
      );

      const data = await response.json();
      const reply = {
        role: "assistant",
        text: data.choices[0].message.content,
      };

      setMessages((prev) => [...prev, { role: "user", text: input }, reply]);
      setInput("");
    } catch (error) {
      console.error("Error:", error);
      const errorReply = {
        role: "assistant",
        text: "Sorry, there was an error processing your request.",
      };
      setMessages((prev) => [
        ...prev,
        { role: "user", text: input },
        errorReply,
      ]);
    } finally {
      setLoading(false);
    }
  }

  // ⭐ ADDED — re-run API after editing
  async function rerunWithNewInput(newPrompt: string, index: number) {
    setLoading(true);

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [
              { role: "system", content: "You are a helpful assistant." },
              { role: "user", content: newPrompt },
            ],
          }),
        }
      );

      const data = await response.json();

      const reply = {
        role: "assistant",
        text: data.choices[0].message.content,
      };

      // append new reply
      setMessages((prev) => [...prev, reply]);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  }

  // ⭐ ADDED — save edited message
  async function saveEditedMessage(index: number) {
    const newText = editText.trim();
    if (!newText) return;

    setEditingIndex(null);

    // update only this message + remove next assistant reply
    setMessages((prev) => {
      const updated = [...prev];
      updated[index] = { role: "user", text: newText };

      if (prev[index + 1]?.role === "assistant") {
        updated.splice(index + 1, 1);
      }
      return updated;
    });

    // call API again
    rerunWithNewInput(newText, index);
  }

  function downloadJSON() {
    const blob = new Blob([JSON.stringify(messages, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "chat.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="p-4 border rounded bg-gray-100 dark:bg-gray-900">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium">Chat / Output</h3>
          <div className="flex gap-2">
            <button
              onClick={() =>
                navigator.clipboard?.writeText(JSON.stringify(messages))
              }
              className="px-2 py-1 border rounded cursor-pointer hover:scale-105"
            >
              Copy JSON
            </button>
            <button
              onClick={downloadJSON}
              className="px-2 py-1 border rounded cursor-pointer hover:scale-105"
            >
              Download JSON
            </button>
          </div>
        </div>

        <div className="mb-3 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2">
            <div className="mb-2 text-sm">Input</div>
            <div className="flex gap-2">
              <input
                className="flex-1 p-2 border rounded"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    send();
                  }
                }}
                aria-label="chat input"
              />
              <button
                onClick={send}
                disabled={loading}
                className="px-3 py-1 bg-green-600 text-white rounded cursor-pointer hover:scale-105"
              >
                {loading ? "..." : "Send"}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-3 md:h-auto lg:h-[67vh] overflow-auto p-2 bg-white dark:bg-gray-800 rounded">
          {messages.length === 0 && (
            <div className="text-sm text-gray-500">No messages yet.</div>
          )}

          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`p-2 rounded ${
                m.role === "user"
                  ? "bg-blue-50 dark:bg-blue-900"
                  : "bg-gray-50 dark:bg-gray-700"
              }`}
            >
              <div className="text-xs font-semibold flex justify-between">
                {m.role}

                {/* ⭐ ADD EDIT BUTTON FOR USER MESSAGES */}
                {m.role === "user" && editingIndex !== idx && (
                  <button
                    onClick={() => {
                      setEditingIndex(idx);
                      setEditText(m.text);
                    }}
                    className="text-blue-600 text-xs underline caret-amber-200 cursor-pointer hover:scale-105"
                  >
                    Edit
                  </button>
                )}
              </div>

              {/* ⭐ EDIT TEXTAREA */}
              {editingIndex === idx ? (
                <div>
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full p-2 border rounded  mb-2"
                    rows={3}
                  />

                  <div className="flex gap-2">
                    <button
                      onClick={() => saveEditedMessage(idx)}
                      className="px-3 py-1 bg-green-600 text-white rounded cursor-pointer hover:scale-105"
                    >
                      Save & Re-run
                    </button>

                    <button
                      onClick={() => setEditingIndex(null)}
                      className="px-3 py-1 bg-gray-500 text-white rounded cursor-pointer hover:scale-105"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="whitespace-pre-wrap">{m.text}</div>
              )}
            </div>
          ))}

          <div ref={bottomRef} />
        </div>
      </div>
    </>
  );
}
