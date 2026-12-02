import { useState } from "react";
import {
  Plus,
  MessageSquare,
  Search,
  Settings,
  Moon,
  Sun,
  Paperclip,
  Mic,
  Send,
  Sparkles,
  Menu,
  X,
  Bot,
  User
} from "lucide-react";

import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const sendMessage = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: message,
      sender: "user"
    };

    if (!activeChat) {
      const newChat = {
        id: Date.now(),
        title: message.slice(0, 25),
        messages: [newMessage]
      };

      setChats((prev) => [newChat, ...prev]);
      setActiveChat(newChat.id);
    } else {
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === activeChat
            ? { ...chat, messages: [...chat.messages, newMessage] }
            : chat
        )
      );
    }

    setMessage("");
  };

  const startNewChat = () => {
    setActiveChat(null);
    setMessage("");
  };

  const currentChat = chats.find(
    (chat) => chat.id === activeChat
  );

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>

      {/* Sidebar */}

      {sidebarOpen && (
        <aside className="sidebar">

          <div className="sidebar-header">
            <div className="brand">
              <div className="brand-icon">
                <Sparkles size={21} />
              </div>
              <span>MyAI</span>
            </div>

            <button
              className="icon-btn close-sidebar"
              onClick={() => setSidebarOpen(false)}
            >
              <X size={19} />
            </button>
          </div>

          <button className="new-chat-btn" onClick={startNewChat}>
            <Plus size={19} />
            <span>New Chat</span>
          </button>

          <div className="sidebar-search">
            <Search size={17} />
            <input placeholder="Search conversations..." />
          </div>

          <div className="history-section">
            <p className="section-title">RECENT CHATS</p>

            {chats.map((chat) => (
              <button
                key={chat.id}
                className={`history-item ${
                  activeChat === chat.id ? "active" : ""
                }`}
                onClick={() => setActiveChat(chat.id)}
              >
                <MessageSquare size={17} />
                <span>{chat.title}</span>
              </button>
            ))}
          </div>

          <div className="sidebar-bottom">

            <button className="sidebar-option">
              <Settings size={19} />
              <span>Settings</span>
            </button>

            <div className="profile">
              <div className="profile-avatar">U</div>

              <div className="profile-info">
                <strong>My Account</strong>
                <span>Personal Assistant</span>
              </div>
            </div>

          </div>
        </aside>
      )}

      {/* Main Content */}

      <main className="main-content">

        <header className="topbar">

          <div className="topbar-left">

            {!sidebarOpen && (
              <button
                className="icon-btn"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu size={21} />
              </button>
            )}

            <span className="topbar-title">AI Assistant</span>

          </div>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>

        </header>

        <div className="chat-area">

          {!currentChat ? (

            <div className="welcome-screen">

              <div className="welcome-icon">
                <Sparkles size={32} />
              </div>

              <h1>
                Hello, <span>there!</span>
              </h1>

              <h2>How can I help you today?</h2>

              <p className="welcome-description">
                Your personal AI assistant is ready to help you
                learn, create, explore and get things done.
              </p>

              <div className="suggestion-grid">

                <button
                  onClick={() => setMessage("Explain a topic to me")}
                >
                  <span className="suggestion-icon purple">
                    <Sparkles size={20} />
                  </span>
                  <strong>Learn something</strong>
                  <small>Understand complex topics easily</small>
                </button>

                <button
                  onClick={() => setMessage("Help me write something")}
                >
                  <span className="suggestion-icon blue">
                    <MessageSquare size={20} />
                  </span>
                  <strong>Writing assistance</strong>
                  <small>Write, improve and create content</small>
                </button>

                <button
                  onClick={() => setMessage("Help me with coding")}
                >
                  <span className="suggestion-icon orange">
                    <Bot size={20} />
                  </span>
                  <strong>Code assistant</strong>
                  <small>Understand and solve coding problems</small>
                </button>

                <button
                  onClick={() => setMessage("Help me with research")}
                >
                  <span className="suggestion-icon green">
                    <Search size={20} />
                  </span>
                  <strong>Research ideas</strong>
                  <small>Explore topics and discover ideas</small>
                </button>

              </div>

            </div>

          ) : (

            <div className="messages-container">

              {currentChat.messages.map((msg) => (

                <div className="message-row" key={msg.id}>

                  <div className="message-avatar">
                    <User size={18} />
                  </div>

                  <div className="message-content">
                    <strong>You</strong>
                    <p>{msg.text}</p>
                  </div>

                </div>

              ))}

              <div className="assistant-placeholder">
                <Sparkles size={18} />
                <p>
                  Your message is saved in this chat.
                  Connect an AI API to receive intelligent responses.
                </p>
              </div>

            </div>

          )}

        </div>

        {/* Message Input */}

        <div className="input-section">

          <div className="input-box">

            <textarea
              placeholder="Message MyAI..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              rows="1"
            />

            <div className="input-actions">

              <div className="input-left">

                <button className="input-icon" title="Attach file">
                  <Paperclip size={19} />
                </button>

                <span className="input-hint">
                  AI responses will be enabled soon
                </span>

              </div>

              <div className="input-right">

                <button className="input-icon" title="Voice input">
                  <Mic size={19} />
                </button>

                <button
                  className="send-btn"
                  onClick={sendMessage}
                  disabled={!message.trim()}
                  title="Send message"
                >
                  <Send size={18} />
                </button>

              </div>

            </div>

          </div>

          <p className="footer-note">
            MyAI can make mistakes. Verify important information.
          </p>

        </div>

      </main>
    </div>
  );
}

export default App;