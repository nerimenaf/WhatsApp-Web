import { Archive, SearchX } from 'lucide-react';
import ChatItem from './ChatItem';

export default function ChatList({ chats, selectedId, onSelect, searchQuery, filter }) {
  if (chats.length === 0) {
    return (
      <div className="chat-list chat-list--empty">
        <SearchX size={34} strokeWidth={1.4} />
        <p>{searchQuery ? `No chats found for “${searchQuery}”` : `No chats in ${filter.toLowerCase()}`}</p>
      </div>
    );
  }

  return (
    <div className="chat-list" role="list">
      {!searchQuery && filter === 'All' && (
        <button type="button" className="archived-row">
          <Archive size={18} strokeWidth={1.9} />
          <span>Archived</span>
          <span className="archived-count">2</span>
        </button>
      )}
      {chats.map((chat) => (
        <div role="listitem" key={chat.id}>
          <ChatItem
            chat={chat}
            isActive={selectedId === chat.id}
            onClick={() => onSelect(chat.id)}
          />
        </div>
      ))}
    </div>
  );
}
