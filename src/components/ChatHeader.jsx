import { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BellOff,
  Flag,
  MoreVertical,
  Phone,
  Search,
  SquareCheckBig,
  Trash2,
  UserRound,
  Video,
  X,
} from 'lucide-react';
import Avatar from './Avatar';
import DropdownMenu from './DropdownMenu';

export default function ChatHeader({ chat, onBack, onToggleSearch, searchActive }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Contact info', icon: UserRound },
    { label: 'Select messages', icon: SquareCheckBig },
    { label: chat.muted ? 'Unmute notifications' : 'Mute notifications', icon: chat.muted ? Bell : BellOff },
    { divider: true },
    { label: 'Close chat', icon: X },
    { label: 'Delete chat', icon: Trash2, danger: true },
    { label: 'Report contact', icon: Flag, danger: true },
  ];

  return (
    <header className="chat-header">
      <button type="button" className="icon-button chat-header__back" onClick={onBack} aria-label="Back to chats">
        <ArrowLeft size={22} strokeWidth={1.9} />
      </button>
      <button type="button" className="chat-header__contact">
        <Avatar src={chat.avatar} name={chat.name} isGroup={chat.isGroup} size={40} />
        <span className="chat-header__text">
          <span className="chat-header__name">{chat.name}</span>
          <span className="chat-header__status">{chat.status}</span>
        </span>
      </button>

      <div className="chat-header__actions">
        <button type="button" className="icon-button" title="Video call" aria-label="Video call">
          <Video size={22} strokeWidth={1.8} />
        </button>
        <button type="button" className="icon-button" title="Voice call" aria-label="Voice call">
          <Phone size={20} strokeWidth={1.8} />
        </button>
        <button
          type="button"
          className={`icon-button ${searchActive ? 'icon-button--active' : ''}`}
          onClick={onToggleSearch}
          title="Search messages"
          aria-label="Search messages"
          aria-expanded={searchActive}
        >
          <Search size={21} strokeWidth={1.8} />
        </button>
        <div className="menu-anchor">
          <button
            type="button"
            className={`icon-button ${menuOpen ? 'icon-button--active' : ''}`}
            onClick={() => setMenuOpen((open) => !open)}
            title="Menu"
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <MoreVertical size={21} strokeWidth={1.8} />
          </button>
          {menuOpen && (
            <DropdownMenu items={menuItems} onClose={() => setMenuOpen(false)} className="dropdown-menu--chat" />
          )}
        </div>
      </div>
    </header>
  );
}
