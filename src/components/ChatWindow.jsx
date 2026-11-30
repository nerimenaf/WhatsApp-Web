import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import ChatHeader from './ChatHeader';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';

export default function ChatWindow({ chat, onSend, onBack }) {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const bodyRef = useRef(null);

  const messages = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return chat.messages;
    return chat.messages.filter((message) => message.text.toLowerCase().includes(term));
  }, [chat.messages, query]);

  useEffect(() => {
    setQuery('');
    setSearchOpen(false);
  }, [chat.id]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [chat.id, chat.messages.length, query]);

  return (
    <section className="chat-window">
      <ChatHeader
        chat={chat}
        onBack={onBack}
        searchActive={searchOpen}
        onToggleSearch={() => {
          setSearchOpen((open) => !open);
          if (searchOpen) setQuery('');
        }}
      />

      {searchOpen && (
        <div className="chat-search-bar">
          <Search size={18} strokeWidth={1.9} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search messages"
            aria-label="Search messages"
          />
          {query && <span className="chat-search-bar__count">{messages.length} found</span>}
          <button
            type="button"
            className="clear-button"
            onClick={() => {
              setQuery('');
              setSearchOpen(false);
            }}
            aria-label="Close message search"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <div className="chat-body" ref={bodyRef}>
        <div className="chat-body__inner">
          {messages.length === 0 ? (
            <div className="chat-search-empty">No messages found</div>
          ) : (
            messages.map((message, index) => (
              <MessageBubble
                key={message.id}
                message={message}
                query={query.trim()}
                showDate={index === 0 || messages[index - 1].date !== message.date}
              />
            ))
          )}
        </div>
      </div>

      <MessageInput onSend={onSend} />
    </section>
  );
}
