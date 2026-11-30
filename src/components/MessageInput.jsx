import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  FileText,
  Image as ImageIcon,
  MapPin,
  Mic,
  Paperclip,
  Send,
  Smile,
  UserRound,
} from 'lucide-react';
import { emojis } from '../data/mockData';
import DropdownMenu from './DropdownMenu';

const attachmentItems = [
  { label: 'Photos & videos', icon: ImageIcon, type: '📷 Photo' },
  { label: 'Camera', icon: Camera, type: '📸 Camera photo' },
  { label: 'Document', icon: FileText, type: '📄 Document.pdf' },
  { label: 'Location', icon: MapPin, type: '📍 Location' },
  { label: 'Contact', icon: UserRound, type: '👤 Contact' },
];

export default function MessageInput({ onSend }) {
  const [value, setValue] = useState('');
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [attachmentOpen, setAttachmentOpen] = useState(false);
  const inputRef = useRef(null);
  const emojiAnchorRef = useRef(null);
  const attachmentAnchorRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (emojiAnchorRef.current && !emojiAnchorRef.current.contains(event.target)) setEmojiOpen(false);
      if (attachmentAnchorRef.current && !attachmentAnchorRef.current.contains(event.target)) setAttachmentOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  const send = () => {
    const text = value.trim();
    if (!text) return;
    onSend(text);
    setValue('');
    setEmojiOpen(false);
    inputRef.current?.focus();
  };

  const insertEmoji = (emoji) => {
    const input = inputRef.current;
    const start = input?.selectionStart ?? value.length;
    const end = input?.selectionEnd ?? value.length;
    const next = value.slice(0, start) + emoji + value.slice(end);
    setValue(next);
    requestAnimationFrame(() => {
      input?.focus();
      input?.setSelectionRange(start + emoji.length, start + emoji.length);
    });
  };

  return (
    <div className="composer">
      <div className="composer__input-wrap">
        <div className="composer__anchor" ref={emojiAnchorRef}>
          <button
            type="button"
            className={`composer__icon-button ${emojiOpen ? 'composer__icon-button--active' : ''}`}
            onClick={() => {
              setEmojiOpen((open) => !open);
              setAttachmentOpen(false);
            }}
            title="Emoji"
            aria-label="Emoji"
            aria-expanded={emojiOpen}
          >
            <Smile size={24} strokeWidth={1.8} />
          </button>
          {emojiOpen && (
            <div className="emoji-picker" role="dialog" aria-label="Emoji picker">
              <div className="emoji-picker__header">Emojis</div>
              <div className="emoji-picker__grid">
                {emojis.map((emoji) => (
                  <button
                    type="button"
                    key={emoji}
                    onClick={() => insertEmoji(emoji)}
                    aria-label={`Insert ${emoji}`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <input
          ref={inputRef}
          className="composer__input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              send();
            }
          }}
          placeholder="Type a message"
          aria-label="Type a message"
        />

        <div className="composer__anchor" ref={attachmentAnchorRef}>
          <button
            type="button"
            className={`composer__icon-button ${attachmentOpen ? 'composer__icon-button--active' : ''}`}
            onClick={() => {
              setAttachmentOpen((open) => !open);
              setEmojiOpen(false);
            }}
            title="Attach"
            aria-label="Attach"
            aria-expanded={attachmentOpen}
          >
            <Paperclip size={22} strokeWidth={1.8} />
          </button>
          {attachmentOpen && (
            <DropdownMenu
              className="dropdown-menu--attachment"
              onClose={() => setAttachmentOpen(false)}
              items={attachmentItems.map((item) => ({
                label: item.label,
                icon: item.icon,
                onClick: () => onSend(item.type),
              }))}
            />
          )}
        </div>

        {value.trim() ? (
          <button type="button" className="composer__send" onClick={send} title="Send" aria-label="Send message">
            <Send size={22} strokeWidth={1.8} />
          </button>
        ) : (
          <button type="button" className="composer__icon-button" title="Voice message" aria-label="Voice message">
            <Mic size={23} strokeWidth={1.8} />
          </button>
        )}
      </div>
    </div>
  );
}
