import { useMemo, useState } from 'react';
import { ArrowLeft, Search, UsersRound, X } from 'lucide-react';
import Avatar from './Avatar';

export default function NewChatPanel({ chats, onSelect, onClose }) {
  const [query, setQuery] = useState('');

  const contacts = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return chats;
    return chats.filter((chat) => chat.name.toLowerCase().includes(term));
  }, [chats, query]);

  return (
    <div className="new-chat-panel">
      <div className="new-chat-panel__header">
        <button type="button" className="icon-button" onClick={onClose} aria-label="Back to chats">
          <ArrowLeft size={22} strokeWidth={1.9} />
        </button>
        <h2>New chat</h2>
      </div>

      <div className="new-chat-panel__search">
        <Search size={19} strokeWidth={1.9} />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search contacts"
          aria-label="Search contacts"
        />
        {query && (
          <button type="button" className="clear-button" onClick={() => setQuery('')} aria-label="Clear search">
            <X size={16} />
          </button>
        )}
      </div>

      <button type="button" className="new-chat-option">
        <span className="new-chat-option__icon"><UsersRound size={20} strokeWidth={1.8} /></span>
        <span>New group</span>
      </button>

      <p className="new-chat-panel__label">Contacts</p>
      <div className="new-chat-panel__list">
        {contacts.map((chat) => (
          <button
            type="button"
            className="contact-row"
            key={chat.id}
            onClick={() => onSelect(chat.id)}
          >
            <Avatar src={chat.avatar} name={chat.name} isGroup={chat.isGroup} size={42} />
            <div className="contact-row__text">
              <span className="contact-row__name">{chat.name}</span>
              <span className="contact-row__status">{chat.status}</span>
            </div>
          </button>
        ))}
        {contacts.length === 0 && (
          <p className="new-chat-panel__empty">No contacts found</p>
        )}
      </div>
    </div>
  );
}
