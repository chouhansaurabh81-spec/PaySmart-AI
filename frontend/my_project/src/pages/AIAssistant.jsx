import { useState, useRef, useEffect } from "react";
import api from "../services/api";
import Layout from "../components/Layout";

const suggestedQuestions = [
  "How much did I spend this month?",
  "What is my total income?",
  "Which category do I spend the most on?",
  "Give me my financial summary",
];

function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm your PaySmart AI Financial Assistant. Ask me anything about your income and expenses.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const sendMessage = async (question = input) => {
    const message = question.trim();

    if (!message || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: message },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await api.post("/ai/chat", {
        message,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: response.data.answer,
        },
      ]);
    } catch (error) {
      console.error("AI Chat Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            error.response?.data?.detail ||
            "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="AI Financial Assistant">
      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-500 p-6 text-white">
            <h2 className="text-2xl font-bold">
              🤖 PaySmart AI Assistant
            </h2>

            <p className="text-green-50 mt-1">
              Your personal financial assistant
            </p>
          </div>

          {/* Chat Messages */}
          <div className="h-[450px] overflow-y-auto p-6 space-y-5 bg-gray-50">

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
                  className={`max-w-[80%] p-4 rounded-2xl whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-green-600 text-white rounded-br-none"
                      : "bg-white text-gray-800 shadow rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-xl shadow text-gray-500">
                  PaySmart AI is thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          {/* Suggested Questions */}
          <div className="p-4 border-t">
            <p className="text-sm text-gray-500 mb-3">
              Try asking:
            </p>

            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => sendMessage(question)}
                  disabled={loading}
                  className="text-sm px-3 py-2 bg-green-50 text-green-700 rounded-full hover:bg-green-100 disabled:opacity-50"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-4 border-t flex gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your finances..."
              className="flex-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 disabled:opacity-50"
            >
              Send
            </button>
          </form>

        </div>
      </div>
    </Layout>
  );
}

export default AIAssistant;