import { useState } from "react";

import Sidebar from "../components/Sidebar";

function Chat() {
  const [messages, setMessages] =
    useState([]);

  const [input, setInput] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const sendMessage =
    async () => {
      if (!input.trim()) return;

      const userMessage = {
        sender: "user",
        text: input,
      };

      setMessages((prev) => [
        ...prev,
        userMessage,
      ]);

      setLoading(true);

      try {
        const response =
          await fetch(
            "http://localhost:3001/chat",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                message: input,
              }),
            }
          );

        const data =
          await response.json();

        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text:
              data.reply ||
              "No response from AI.",
          },
        ]);
      } catch (error) {
        console.error(error);

        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text:
              "AI connection failed.",
          },
        ]);
      }

      setInput("");

      setLoading(false);
    };

  return (
    <div className="flex bg-[#f4f7f4] min-h-screen">
      <Sidebar />

      <div className="ml-[280px] flex-1 flex flex-col">
        {/* HEADER */}
        <div className="p-10 border-b border-slate-200 bg-white">
          <p className="text-slate-400 text-xl mb-3">
            Recovery Support
          </p>

          <h1 className="text-5xl font-black text-slate-900">
            AI Recovery Chat 🌱
          </h1>
        </div>

        {/* CHAT AREA */}
        <div className="flex-1 overflow-y-auto p-10 space-y-6">
          {messages.length ===
            0 && (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl mb-6">
                  🌱
                </div>

                <h2 className="text-4xl font-black text-slate-700 mb-3">
                  Start a Conversation
                </h2>

                <p className="text-slate-400 text-xl">
                  Your AI companion is here to support you.
                </p>
              </div>
            </div>
          )}

          {messages.map(
            (msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender ===
                  "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] p-6 rounded-[2rem] shadow-sm whitespace-pre-wrap leading-relaxed text-lg ${
                    msg.sender ===
                    "user"
                      ? "bg-emerald-500 text-white"
                      : "bg-white border border-slate-100 text-slate-700"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            )
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-100 p-6 rounded-[2rem] shadow-sm text-slate-500">
                AI is thinking...
              </div>
            </div>
          )}
        </div>

        {/* INPUT */}
        <div className="p-8 border-t border-slate-200 bg-white flex gap-5">
          <input
            type="text"
            placeholder="Share your thoughts..."
            value={input}
            onChange={(e) =>
              setInput(
                e.target.value
              )
            }
            onKeyDown={(e) => {
              if (
                e.key === "Enter"
              ) {
                sendMessage();
              }
            }}
            className="flex-1 bg-[#f8fafc] border border-slate-200 rounded-[1.5rem] px-6 py-5 outline-none text-lg text-slate-800 placeholder:text-slate-400"
          />

          <button
            onClick={sendMessage}
            disabled={loading}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-5 rounded-[1.5rem] font-black text-lg transition-all duration-300 hover:scale-105"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chat;