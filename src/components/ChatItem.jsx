import { BellOff, Check, CheckCheck, Pin } from 'lucide-react';
import Avatar from './Avatar';

export default function ChatItem({ chat, isActive, onClick }) {
  const last = chat.lastMessage;
  const outgoing = last?.from === 'me';
  const ReadIcon = last?.status === 'read' ? CheckCheck : Check;

  return (
    <button
      type="button"
      className={`chat-item ${isActive ? 'chat-item--active' : ''}`}
      onClick={onClick}
      aria-current={isActive ? 'true' : undefined}
    >
      <Avatar src={chat.avatar} name={chat.name} isGroup={chat.isGroup} />

      <div className="chat-item__body">
        <div className="chat-item__top">
          <span className="chat-item__name">{chat.name}</span>
          <span className="chat-item__meta">
            {chat.muted && <BellOff size={14} className="chat-item__muted" strokeWidth={2} />}
            <span className="chat-item__time">{chat.time}</span>
          </span>
        </div>

        <div className="chat-item__bottom">
          <span className="chat-item__preview">
            {outgoing && (
              <ReadIcon
                size={15}
                className={`preview-check ${last.status === 'read' ? 'preview-check--read' : ''}`}
                strokeWidth={2}
              />
            )}
            {last?.text}
          </span>
          <span className="chat-item__badges">
            {chat.pinned && <Pin size={13} className="chat-item__pin" fill="currentColor" strokeWidth={1.5} />}
            {chat.unread > 0 && <span className="unread-badge">{chat.unread}</span>}
          </span>
        </div>
      </div>
    </button>
  );
}
