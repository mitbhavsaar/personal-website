import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoChatbubbleEllipses, IoClose, IoSend } from "react-icons/io5";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm Mit's personal AI Assistant. Ask me anything about his skills, custom Odoo ERP work, or contact information."
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const suggestedQuestions = [
    "Who is Mit?",
    "Show Odoo projects",
    "Odoo experience?",
    "How to contact Mit?",
    "What is his tech stack?"
  ];

  const handleSend = async (textToSend = input) => {
    const trimmedText = textToSend.trim();
    if (!trimmedText) return;

    const userMessage = { role: "user", content: trimmedText };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const allMessages = [...messages, userMessage];
      // Filter out initial static assistant greeting so conversation history starts with a user message
      const conversationMessages = allMessages.filter(
        (msg, idx) => !(idx === 0 && msg.role === "assistant")
      );

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversationMessages }),
      });

      if (!response.ok) {
        let errorMsg = `Server error (${response.status})`;
        try {
          const errorData = await response.json();
          if (errorData?.error) errorMsg = errorData.error;
        } catch {
          const text = await response.text().catch(() => "");
          if (text) errorMsg = text.length > 200 ? text.slice(0, 200) + "..." : text;
        }
        throw new Error(errorMsg);
      }

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error("Invalid JSON response received from server.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "No response received." }
      ]);
    } catch (error) {
      console.error("Chatbot frontend error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Connection error: ${error.message}. Please verify the backend server is running.`
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Assistant Chat"
        className="fixed bottom-6 right-6 z-50 p-4 bg-yellow-500 hover:bg-yellow-600 text-black rounded-full shadow-2xl transition-all duration-300 print:hidden"
      >
        {isOpen ? <IoClose size={26} /> : <IoChatbubbleEllipses size={26} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[340px] sm:w-[400px] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-200/60 dark:border-gray-800/60 print:hidden"
          >
            {/* Header */}
            <div className="p-5 bg-gradient-to-r from-yellow-500 to-amber-600 text-black flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-base">Mit's Assistant</h3>
                <p className="text-xs font-semibold text-black/75">Online | Powered by Gemini AI</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMessages([
                    {
                      role: "assistant",
                      content: "Hi! I'm Mit's personal AI Assistant. Ask me anything about his skills, custom Odoo ERP work, or contact information."
                    }
                  ])}
                  title="Clear Chat"
                  aria-label="Clear chat history"
                  className="text-xs font-extrabold px-2.5 py-1 rounded bg-black/10 hover:bg-black/20 transition cursor-pointer"
                >
                  Clear
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg hover:bg-black/10 transition cursor-pointer"
                  aria-label="Close Chat"
                >
                  <IoClose size={20} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-5 overflow-y-auto max-h-[350px] min-h-[280px] flex flex-col space-y-4 bg-gray-50/50 dark:bg-gray-950/20">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-yellow-500 text-black font-semibold rounded-tr-none shadow-sm"
                        : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-none border border-gray-200/50 dark:border-gray-800/50 shadow-sm"
                    }`}
                  >
                    {m.role === "user" ? (
                      m.content
                    ) : (
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        className="prose prose-sm dark:prose-invert max-w-none text-gray-800 dark:text-gray-200 prose-p:my-0.5 prose-ul:my-1 prose-li:my-0.5"
                      >
                        {m.content}
                      </ReactMarkdown>
                    )}
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start items-center gap-2">
                  <div className="bg-white dark:bg-gray-800 text-xs font-medium text-gray-500 dark:text-gray-400 p-3 rounded-2xl rounded-tl-none border border-gray-250/20 shadow-sm flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 bg-yellow-500 rounded-full animate-bounce"></span>
                    <span className="h-1.5 w-1.5 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                    <span className="h-1.5 w-1.5 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Predefined suggestion tags */}
            <div className="px-4 py-2 border-t border-gray-150/10 flex flex-wrap gap-1.5 bg-white dark:bg-gray-900">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  disabled={isLoading}
                  className="text-xs bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full border border-gray-200/30 dark:border-gray-800/30 transition-all font-semibold"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <div className="p-4 border-t border-gray-100 dark:border-gray-800/80 flex space-x-2 bg-white dark:bg-gray-900">
              <input
                type="text"
                value={input}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me about Mit's projects..."
                disabled={isLoading}
                className="flex-1 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 border border-gray-200 dark:border-gray-800 focus:border-yellow-500 dark:focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/30 rounded-xl px-3.5 py-2 text-sm outline-none transition"
              />
              <button
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="p-3 bg-yellow-500 hover:bg-yellow-600 text-black rounded-xl disabled:opacity-40 transition-all flex items-center justify-center"
              >
                <IoSend size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
