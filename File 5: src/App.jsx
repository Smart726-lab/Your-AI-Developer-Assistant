import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Bot,
  Code2,
  Copy,
  Menu,
  MessageSquare,
  Plus,
  Send,
  Sparkles,
  Trash2,
  User,
  X,
  Zap
} from "lucide-react";

const suggestions = [
  {
    icon: Code2,
    title: "Generate code",
    description: "Create a Python calculator",
    prompt: "Create a simple Python calculator with addition, subtraction, multiplication and division."
  },
  {
    icon: BugIcon,
    title: "Debug my code",
    description: "Find and fix programming errors",
    prompt: "Explain how to debug a JavaScript application. Show me practical examples."
  },
  {
    icon: Sparkles,
    title: "Learn programming",
    description: "Teach me JavaScript basics",
    prompt: "Teach me JavaScript from the beginning with simple explanations and exercises."
  },
  {
    icon: Zap,
    title: "Improve my code",
    description: "Make code cleaner and faster",
    prompt: "Show me five practical ways to write cleaner and more efficient JavaScript."
  }
];

function BugIcon(props) {
  return <Code2 {...props} />;
}

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [copied, setCopied] = useState(null);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text = input) {
    const content = text.trim();

    if (!content || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content }
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages.slice(-20)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.reply || "No response was generated."
        }
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: `**Error:** ${error.message}`
        }
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function newChat() {
    setMessages([]);
    setInput("");
    setMobileMenu(false);
    inputRef.current?.focus();
  }

  async function copyMessage(content, index) {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(index);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      alert("Unable to copy this message.");
    }
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Code2 size={23} />
          </div>
          <div>
            <h2>DevAssistant</h2>
            <span>AI Coding Partner</span>
          </div>
          <button
            className="icon-button mobile-close"
            onClick={() => setMobileMenu(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <button className="new-chat-button" onClick={newChat}>
          <Plus size={18} />
          New conversation
        </button>

        <div className="sidebar-section">
          <span className="section-label">YOUR WORKSPACE</span>
          <div className="workspace-item active">
            <MessageSquare size={17} />
            AI Assistant
          </div>
          <div className="workspace-item">
            <Code2 size={17} />
            Code generation
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="online-indicator">
            <span />
            AI Assistant Ready
          </div>
          <div className="profile">
            <div className="profile-avatar">D</div>
            <div>
              <strong>Developer</strong>
              <span>Personal workspace</span>
            </div>
          </div>
        </div>
      </aside>

      {mobileMenu && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-menu"
              onClick={() => setMobileMenu(true)}
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>
            <span className="breadcrumb">Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <span className="breadcrumb-current">AI Assistant</span>
          </div>

          <div className="topbar-right">
            <span className="model-label">
              <span className="status-dot" />
              AI Powered
            </span>
            <button
              className="icon-button"
              onClick={newChat}
              title="New chat"
              aria-label="New chat"
            >
              <Plus size={19} />
            </button>
          </div>
        </header>

        <section className="chat-area">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-icon">
                <Sparkles size={30} />
              </div>

              <span className="eyebrow">
                YOUR PERSONAL AI CODING PARTNER
              </span>

              <h1>
                Build something
                <br />
                <span>amazing with AI.</span>
              </h1>

              <p className="welcome-description">
                Your intelligent developer assistant is ready.
                Generate code, solve bugs, learn programming and
                turn your ideas into reality.
              </p>

              <div className="suggestion-grid">
                {suggestions.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.title}
                      className="suggestion-card"
                      onClick={() => sendMessage(item.prompt)}
                    >
                      <div className="suggestion-icon">
                        <Icon size={19} />
                      </div>
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="message-list">
              {messages.map((message, index) => (
                <article
                  className={`message ${
                    message.role === "user" ? "user-message" : ""
                  }`}
                  key={index}
                >
                  <div className="message-avatar">
                    {message.role === "user" ? (
                      <User size={18} />
                    ) : (
                      <Bot size={19} />
                    )}
                  </div>

                  <div className="message-body">
                    <div className="message-heading">
                      <strong>
                        {message.role === "user" ? "You" : "AI Assistant"}
                      </strong>

                      {message.role === "assistant" && (
                        <button
                          className="copy-button"
                          onClick={() =>
                            copyMessage(message.content, index)
                          }
                        >
                          <Copy size={14} />
                          {copied === index ? "Copied" : "Copy"}
                        </button>
                      )}
                    </div>

                    <div className="markdown-content">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {message.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                </article>
              ))}

              {loading && (
                <div className="message">
                  <div className="message-avatar">
                    <Bot size={19} />
                  </div>
                  <div className="message-body">
                    <strong>AI Assistant</strong>
                    <div className="typing">
                      <span />
                      <span />
                      <span />
                      <small>Thinking...</small>
                    </div>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>
          )}
        </section>

        <footer className="composer-area">
          <form
            className="composer"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything about programming..."
              rows={1}
              maxLength={12000}
              aria-label="Your message"
            />

            <div className="composer-footer">
              <span>
                <Sparkles size={14} />
                Powered by AI
              </span>

              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="send-button"
                aria-label="Send message"
              >
                <Send size={17} />
                Send
              </button>
            </div>
          </form>

          <p className="disclaimer">
            AI can make mistakes. Always review generated code before using it.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
