import React, { useState, useRef, useEffect } from "react";
import { FiSend, FiMessageCircle, FiX } from "react-icons/fi";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi 👋 I'm your AI Health Assistant.\nAsk me about diet, workout, calories, etc.",
      sender: "bot",
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const chatEndRef = useRef(null);

  // 🔄 Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ---------------- SEND ----------------
  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = {
      id: Date.now(),
      text: input,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: input,
          history: messages.slice(-5).map((m) => ({
            role: m.sender,
            content: m.text,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error("API error");

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: data.reply,
          sender: "bot",
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "⚠️ AI is not responding. Try again later.",
          sender: "bot",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- NLP UX IMPROVEMENT ----------------
  const handleQuickInput = (text) => {
    setInput(text);
  };

  return (
    <>
      {/* FLOATING BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-emerald-500 hover:bg-emerald-600 text-black p-4 rounded-full shadow-lg z-50"
      >
        {isOpen ? <FiX size={22} /> : <FiMessageCircle size={22} />}
      </button>

      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-80 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden">

          {/* HEADER */}
          <div className="bg-emerald-500 text-black px-4 py-3 font-bold">
            Health AI Assistant
          </div>

          {/* MESSAGES */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 max-h-[400px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[80%] px-3 py-2 rounded-xl text-sm whitespace-pre-line ${
                  m.sender === "user"
                    ? "ml-auto bg-emerald-500 text-black"
                    : "mr-auto bg-gray-800 text-white"
                }`}
              >
                {m.text}
              </div>
            ))}

            {isLoading && (
              <div className="text-xs text-gray-400">
                AI is typing...
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* QUICK NLP SUGGESTIONS */}
          <div className="flex flex-wrap gap-2 px-3 py-2 border-t border-gray-800">
            {[
              "Diet plan for weight loss",
              "Workout for muscle gain",
              "Calories in 2 eggs",
            ].map((q, i) => (
              <button
                key={i}
                onClick={() => handleQuickInput(q)}
                className="text-xs bg-gray-800 px-2 py-1 rounded hover:bg-gray-700"
              >
                {q}
              </button>
            ))}
          </div>

          {/* INPUT */}
          <div className="flex gap-2 p-3 border-t border-gray-800">
            <textarea
              rows="1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask anything..."
              className="flex-1 resize-none bg-gray-800 text-white px-3 py-2 rounded-lg focus:outline-none"
            />

            <button
              onClick={handleSend}
              className="bg-emerald-500 hover:bg-emerald-600 text-black px-3 rounded-lg"
            >
              <FiSend />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;