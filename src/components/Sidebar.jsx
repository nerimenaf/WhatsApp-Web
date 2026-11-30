import { useMemo, useState } from 'react';
import {
  LogOut,
  Mail,
  MessageSquare,
  MoreVertical,
  Search,
  Settings,
  SquareCheckBig,
  SquarePen,
  Star,
  Users,
  UsersRound,
  X,
} from 'lucide-react';
import WhatsAppLogo from './WhatsAppLogo';
import ChatList from './ChatList';
import DropdownMenu from './DropdownMenu';
import NewChatPanel from './NewChatPanel';

const filters = [
  { label: 'All', icon: MessageSquare },
  { label: 'Unread', icon: Mail },
  { label: 'Favorites', icon: Star },
  { label: 'Groups', icon: Users },
];

export default function Sidebar({ chats, selectedId, onSelectChat }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [newChatOpen, setNewChatOpen] = useState(false);

  const filteredChats = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return chats.filter((chat) => {
      const matchesSearch =
        !term ||
        chat.name.toLowerCase().includes(term) ||
        chat.lastMessage?.text.toLowerCase().includes(term);
      if (!matchesSearch) return false;

      switch (activeFilter) {
        case 'Unread':
          return chat.unread > 0;
        case 'Favorites':
          return chat.favorite;
        case 'Groups':
          return chat.isGroup;
        default:
          return true;
      }
    });
  }, [chats, searchQuery, activeFilter]);

  const menuItems = [
    { label: 'New group', icon: UsersRound, onClick: () => setNewChatOpen(true) },
    { label: 'Starred messages', icon: Star },
    { label: 'Select chats', icon: SquareCheckBig },
    { divider: true },
    { label: 'Settings', icon: Settings },
    { label: 'Log out', icon: LogOut, danger: true },
  ];

  const handleSelect = (id) => {
    onSelectChat(id);
    setNewChatOpen(false);
  };

  return (
    <aside className="sidebar">
      <header className="sidebar__header">
        <div className="sidebar__brand" title="WhatsApp">
          <WhatsAppLogo size={27} />
          <span>WhatsApp</span>
        </div>
        <div className="sidebar__actions">
          <button
            type="button"
            className="icon-button"
            onClick={() => setNewChatOpen(true)}
            title="New chat"
            aria-label="New chat"
          >
            <SquarePen size={21} strokeWidth={1.9} />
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
              <MoreVertical size={21} strokeWidth={1.9} />
            </button>
            {menuOpen && (
              <DropdownMenu items={menuItems} onClose={() => setMenuOpen(false)} className="dropdown-menu--sidebar" />
            )}
          </div>
        </div>
      </header>

      <div className="sidebar__search-row">
        <div className="search-field">
          <Search size={19} strokeWidth={1.9} />
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search or start a new chat"
            aria-label="Search or start a new chat"
          />
          {searchQuery && (
            <button type="button" className="clear-button" onClick={() => setSearchQuery('')} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="filter-row" role="tablist" aria-label="Chat filters">
        {filters.map(({ label, icon: Icon }) => (
          <button
            type="button"
            key={label}
            role="tab"
            aria-selected={activeFilter === label}
            className={`filter-chip ${activeFilter === label ? 'filter-chip--active' : ''}`}
            onClick={() => setActiveFilter(label)}
          >
            <Icon size={14} strokeWidth={2} />
            {label}
          </button>
        ))}
      </div>

      <ChatList
        chats={filteredChats}
        selectedId={selectedId}
        onSelect={handleSelect}
        searchQuery={searchQuery}
        filter={activeFilter}
      />

      {newChatOpen && (
        <NewChatPanel
          chats={chats}
          onSelect={handleSelect}
          onClose={() => setNewChatOpen(false)}
        />
      )}
    </aside>
  );
}
