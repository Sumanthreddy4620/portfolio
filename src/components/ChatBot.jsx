import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle, RotateCcw, X } from 'lucide-react';
import ChatMessage from './ChatMessage.jsx';

const suggestions = [
  { title: 'RouteProof benchmark', prompt: 'How did RouteProof reduce estimated inference cost?' },
  { title: 'Projects and skills', prompt: 'What are Sumanth’s main projects and technical skills?' },
  { title: 'Internship availability', prompt: 'What internships is Sumanth looking for?' },
];

async function callChatAPI(messages) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  });
  if (!response.ok) throw new Error(`Chat request failed with status ${response.status}`);

  const { reply } = await response.json();
  if (typeof reply !== 'string' || !reply.trim()) throw new Error('Chat response was empty');
  return reply;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const messagesRef = useRef(null);
  const inputRef = useRef(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const chatRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const footer = document.getElementById('site-footer');
    const viewport = window.visualViewport;
    const updatePosition = () => {
      const visibleBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
      const viewportOffset = Math.max(0, window.innerHeight - visibleBottom);
      const footerOffset = footer ? Math.max(0, visibleBottom - footer.getBoundingClientRect().top) : 0;
      const style = chatRef.current?.style;
      style?.setProperty('--chat-viewport-offset', `${viewportOffset}px`);
      style?.setProperty('--chat-viewport-height', `${viewport?.height ?? window.innerHeight}px`);
      style?.setProperty('--chat-footer-offset', `${footerOffset}px`);
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition);
    viewport?.addEventListener('resize', updatePosition);
    viewport?.addEventListener('scroll', updatePosition);
    const observer = footer ? new ResizeObserver(updatePosition) : null;
    if (footer) observer?.observe(footer);
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
      viewport?.removeEventListener('resize', updatePosition);
      viewport?.removeEventListener('scroll', updatePosition);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    const mobile = window.matchMedia('(max-width: 720px)');
    const updatePresentation = () => {
      if (!isOpen) {
        if (panel.open) {
          panel.close();
          triggerRef.current?.focus({ preventScroll: true });
        }
        return;
      }

      if (panel.open && panel.matches(':modal') === mobile.matches) return;
      if (panel.open) panel.close();
      if (mobile.matches) panel.showModal();
      else panel.show();
      const focusTarget = closeRef.current;
      focusTarget?.focus({ preventScroll: true });
    };

    updatePresentation();
    mobile.addEventListener('change', updatePresentation);
    return () => mobile.removeEventListener('change', updatePresentation);
  }, [isOpen]);

  useEffect(() => {
    const container = messagesRef.current;
    if (isOpen && container && messages.length) container.scrollTop = container.scrollHeight;
  }, [messages, isLoading, isOpen]);

  const closeChat = () => setIsOpen(false);

  const requestReply = async (conversation) => {
    if (isLoading) return;
    setHasError(false);
    setIsLoading(true);
    try {
      const reply = await callChatAPI(conversation);
      setMessages(previous => [...previous, { role: 'assistant', content: reply }]);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = (text) => {
    const content = text.trim();
    if (!content || isLoading) return;

    const conversation = [...messages, { role: 'user', content }];
    setInput('');
    setMessages(conversation);
    requestReply(conversation);
  };

  const resetChat = () => {
    setMessages([]);
    setInput('');
    setHasError(false);
    inputRef.current?.focus();
  };

  return (
    <div className={isOpen ? 'chatbot chatbot--open' : 'chatbot'} ref={chatRef}>
      <dialog
        ref={panelRef}
        id="chatbot-panel"
        className="chatbot-panel"
        aria-labelledby="chatbot-title"
        onCancel={event => {
          event.preventDefault();
          closeChat();
        }}
        onKeyDown={event => {
          if (event.key === 'Escape') {
            event.preventDefault();
            closeChat();
          }
        }}
        onClick={event => {
          if (event.target === event.currentTarget && event.currentTarget.matches(':modal')) closeChat();
        }}
      >
        <header className="chatbot-header">
          <div className="chatbot-heading">
            <h2 id="chatbot-title">Portfolio assistant</h2>
            <p>Projects, skills, and availability</p>
          </div>
          <button type="button" ref={closeRef} className="chatbot-icon-button" onClick={closeChat} aria-label="Close chat">
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="chatbot-messages" ref={messagesRef}>
          {messages.length === 0 ? (
            <div>
              <p className="chatbot-intro">What would you like to explore?</p>
              <div className="chatbot-suggestions">
                {suggestions.map(({ title, prompt }) => (
                  <button key={title} type="button" onClick={() => sendMessage(prompt)}>
                    {title} <ArrowRight size={16} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="chatbot-conversation" role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions">
              {messages.map(({ role, content }, index) => (
                <div key={index} className={`chatbot-message chatbot-message--${role}`}>
                  <span className="chatbot-speaker">{role === 'user' ? 'You' : 'Assistant'}</span>
                  <div className="chatbot-bubble">
                    {role === 'assistant' ? <ChatMessage content={content} /> : content}
                  </div>
                </div>
              ))}
              {isLoading && <p className="chatbot-pending" role="status">Looking up an answer…</p>}
              {hasError && (
                <div className="chatbot-error">
                  <p role="status">The assistant couldn’t respond. Please try again.</p>
                  <button type="button" onClick={() => requestReply(messages)}>Try again</button>
                </div>
              )}
            </div>
          )}
        </div>

        <footer className="chatbot-footer">
          <form className="chatbot-input-area" onSubmit={event => {
            event.preventDefault();
            sendMessage(input);
          }}>
            <input
              ref={inputRef}
              type="text"
              placeholder="Ask a question…"
              value={input}
              onChange={event => setInput(event.target.value)}
              maxLength={500}
              aria-label="Your question"
              autoComplete="off"
            />
            <button type="submit" className="chatbot-send" disabled={!input.trim() || isLoading} aria-label="Send message">
              <ArrowRight size={19} aria-hidden="true" />
            </button>
          </form>
          <div className="chatbot-footer-meta">
            <span>AI-generated answers may be imperfect.</span>
            {messages.length > 0 && (
              <button type="button" onClick={resetChat} disabled={isLoading}>
                <RotateCcw size={13} aria-hidden="true" /> New chat
              </button>
            )}
          </div>
        </footer>
      </dialog>

      <button
        type="button"
        ref={triggerRef}
        id="chatbot-trigger"
        className="chatbot-trigger"
        onClick={() => setIsOpen(true)}
        aria-label="Ask about my work"
        aria-expanded={isOpen}
        aria-controls="chatbot-panel"
      >
        <MessageCircle size={19} aria-hidden="true" />
        <span className="chatbot-trigger-label">Ask about my work</span>
      </button>
    </div>
  );
};

export default ChatBot;
