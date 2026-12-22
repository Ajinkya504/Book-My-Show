import React, { useState } from "react";
import "./AIChatbot.css";

function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    const question = message.trim();

    if (!question) return;

    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setMessage("");

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: question }),
      });

      if (!response.ok) {
        throw new Error("AI service unavailable");
      }

      const data = await response.json();

      setMessages((prev) => [...prev, { role: "ai", text: data.reply }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "AI service is not connected yet." },
      ]);
    }
  };

  return (
    <div className="ai-chatbot">
      <button onClick={() => setOpen(!open)}>Ask AI</button>

      {open && (
        <div className="chat-window">
          <h3>Movie AI Assistant</h3>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <p key={index}>
                <strong>{msg.role === "user" ? "You" : "AI"}:</strong>{" "}
                {msg.text}
              </p>
            ))}
          </div>

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
            placeholder="Ask about movies..."
          />

          <button onClick={sendMessage}>Send</button>
        </div>
      )}
    </div>
  );
}

export default AIChatbot;
