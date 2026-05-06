import { useMemo, useState } from 'react';
import { Bot, SendHorizonal, Sparkles, User } from 'lucide-react';
import Sidebar from './components/Sidebar';
import StatsPanel from './components/StatsPanel';

const MODEL = import.meta.env.VITE_OLLAMA_MODEL || 'llama3.2:3b';
const OLLAMA_BASE_URL = import.meta.env.VITE_OLLAMA_BASE_URL || 'http://localhost:11434';

const initialConversations = [
  {
    id: 'order-status',
    title: 'Order Status',
    preview: 'Where is my order?',
    type: 'order',
    messages: [
      { role: 'user', content: 'Where is my order?' },
      {
        role: 'assistant',
        content: 'Your order has been shipped. Tracking Number: 1234567890. Estimated delivery: 3–5 days.',
      },
    ],
  },
  {
    id: 'return-help',
    title: 'Return Help',
    preview: 'How do I return an item?',
    type: 'refund',
    messages: [
      { role: 'user', content: 'How do I return an item?' },
      {
        role: 'assistant',
        content: 'You can start a return from your orders page. Select the item, choose a reason, and print the return label.',
      },
    ],
  },
  {
    id: 'payment-issue',
    title: 'Payment Issue',
    preview: 'My card was charged twice.',
    type: 'payment',
    messages: [
      { role: 'user', content: 'My card was charged twice.' },
      {
        role: 'assistant',
        content: 'I can help with that. Please share your order number, and I will check the payment status and possible duplicate charge.',
      },
    ],
  },
  {
    id: 'contact-us',
    title: 'Contact Us',
    preview: 'I need to speak with support.',
    type: 'general',
    messages: [
      { role: 'user', content: 'I need to speak with support.' },
      {
        role: 'assistant',
        content: 'I can help with most questions here. If needed, I can also guide you to live support options.',
      },
    ],
  },
];

const quickPrompts = [
  'Where is my order?',
  'What is your refund policy?',
  'How long is shipping?',
  'Can I change my address?',
];

async function sendToOllama(messages) {
  const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      stream: false,
      messages: [
        {
          role: 'system',
          content:
            'You are a helpful e-commerce customer support assistant. Be concise, friendly, and practical. When details are missing, ask a short follow-up question.',
        },
        ...messages,
      ],
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Failed to reach Ollama');
  }

  const data = await response.json();
  return data?.message?.content || 'No response received.';
}

export default function App() {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeId, setActiveId] = useState(initialConversations[0].id);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const activeConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === activeId),
    [activeId, conversations]
  );

  const updateActiveMessages = (updater) => {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === activeId
          ? {
              ...conversation,
              messages: typeof updater === 'function' ? updater(conversation.messages) : updater,
              preview:
                (typeof updater === 'function'
                  ? updater(conversation.messages)
                  : updater
                ).slice(-1)[0]?.content || conversation.preview,
            }
          : conversation
      )
    );
  };

  const handleSend = async (messageText) => {
    const trimmed = messageText.trim();
    if (!trimmed || isLoading) return;

    setError('');
    setInput('');

    const nextMessages = [...activeConversation.messages, { role: 'user', content: trimmed }];
    updateActiveMessages(nextMessages);
    setIsLoading(true);

    try {
      const reply = await sendToOllama(nextMessages);
      updateActiveMessages((messages) => [...messages, { role: 'assistant', content: reply }]);
    } catch (err) {
      setError(
        'Could not connect to Ollama. Confirm it is running and the base URL/model are correct.'
      );
      updateActiveMessages((messages) => [
        ...messages,
        {
          role: 'assistant',
          content:
            'Connection error: I could not reach the local Ollama server. Please start Ollama and try again.',
        },
      ]);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <div className="window">
        <Sidebar
          conversations={conversations}
          activeId={activeId}
          onSelect={setActiveId}
        />

        <main className="main-panel">
          <header className="topbar">
            <div>
              <h1>AI Customer Support Chatbot</h1>
              <p>Automated 70–80% of customer queries with real-time responses.</p>
            </div>
            <div className="status-pill">
              <Sparkles size={16} /> Powered by Ollama · {MODEL}
            </div>
          </header>

          <section className="content-grid">
            <div className="chat-card">
              <div className="chat-header">
                <div className="chat-title-wrap">
                  <div className="chat-avatar bot"><Bot size={16} /></div>
                  <div>
                    <div className="chat-title">Live Support Assistant</div>
                    <div className="chat-subtitle">Responds using your local Ollama model</div>
                  </div>
                </div>
              </div>

              <div className="messages">
                {activeConversation.messages.map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={`message-row ${message.role === 'user' ? 'user' : 'assistant'}`}
                  >
                    <div className={`chat-avatar ${message.role === 'user' ? 'user' : 'bot'}`}>
                      {message.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`bubble ${message.role === 'user' ? 'user' : 'assistant'}`}>
                      {message.content}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="message-row assistant">
                    <div className="chat-avatar bot"><Bot size={16} /></div>
                    <div className="bubble assistant typing">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                )}
              </div>

              <div className="quick-prompts">
                {quickPrompts.map((prompt) => (
                  <button key={prompt} onClick={() => handleSend(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>

              <form
                className="composer"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a support question..."
                />
                <button type="submit" disabled={isLoading || !input.trim()}>
                  <SendHorizonal size={16} />
                  Send
                </button>
              </form>

              {error ? <div className="error-banner">{error}</div> : null}
            </div>

            <StatsPanel />
          </section>
        </main>
      </div>
    </div>
  );
}
