import { MessageSquare, Package, RotateCcw, CreditCard, Search } from 'lucide-react';

const iconMap = {
  order: Package,
  refund: RotateCcw,
  payment: CreditCard,
  general: MessageSquare,
};

export default function Sidebar({ conversations, activeId, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-badge">O</div>
        <div>
          <div className="brand-title">Draft Factory</div>
          <div className="brand-subtitle">Support AI</div>
        </div>
      </div>

      <div className="search-box">
        <Search size={16} />
        <input placeholder="Search conversations" />
      </div>

      <div className="sidebar-section-title">Inbox</div>
      <div className="conversation-list">
        {conversations.map((conversation) => {
          const Icon = iconMap[conversation.type] || MessageSquare;
          return (
            <button
              key={conversation.id}
              className={`conversation-item ${activeId === conversation.id ? 'active' : ''}`}
              onClick={() => onSelect(conversation.id)}
            >
              <span className="conversation-icon"><Icon size={16} /></span>
              <span className="conversation-text">
                <span className="conversation-title">{conversation.title}</span>
                <span className="conversation-preview">{conversation.preview}</span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
