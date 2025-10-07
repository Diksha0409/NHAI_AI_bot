import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { role: "user", content: message };
    setChat([...chat, userMessage]);
    setMessage("");
    setIsTyping(true);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_BACKEND_URL}/chat`,
        { message }
      );

      const botMessage = {
        role: "assistant",
        content: response.data.reply || "No response received",
      };
      setChat((prev) => [...prev, botMessage]);
    } catch (error) {
      setChat((prev) => [
        ...prev,
        { role: "assistant", content: "Error connecting to backend." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="chat-container">
      <h1>NHAI AI Assistant 🤖</h1>
      <div className="chat-box">
        {chat.map((msg, i) => (
          <div
            key={i}
            className={msg.role === "user" ? "user-msg" : "bot-msg"}
          >
            <b>{msg.role === "user" ? "You" : "Bot"}:</b> {msg.content}
          </div>
        ))}
        {isTyping && (
  <div className="typing-indicator">
    <div className="typing-dot"></div>
    <div className="typing-dot"></div>
    <div className="typing-dot"></div>
  </div>
)}
      </div>

      <div className="input-box">
        <input
          type="text"
          value={message}
          placeholder="Ask about NHAI tolls, FASTag, etc."
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
