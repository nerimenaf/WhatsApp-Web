import { Check, CheckCheck } from 'lucide-react';

const authorColors = ['#e16f5b', '#53bdeb', '#8e6fbf', '#e0a232', '#4a9c7d', '#c2658f'];

function HighlightedText({ text, query }) {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, index) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={index}>{part}</mark>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

export default function MessageBubble({ message, showDate, query = '' }) {
  const outgoing = message.from === 'me';
  const ReadIcon = message.status === 'sent' ? Check : CheckCheck;
  const colorIndex = (message.author || '').split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % authorColors.length;

  return (
    <>
      {showDate && message.date && <div className="date-separator"><span>{message.date}</span></div>}
      <div className={`message-row ${outgoing ? 'message-row--out' : 'message-row--in'}`}>
        <div className={`message-bubble ${outgoing ? 'message-bubble--out' : 'message-bubble--in'}`}>
          {message.author && !outgoing && (
            <div className="message-author" style={{ color: authorColors[colorIndex] }}>
              {message.author}
            </div>
          )}
          <div className="message-text">
            <HighlightedText text={message.text} query={query} />
          </div>
          <span className="message-meta">
            <span>{message.time}</span>
            {outgoing && (
              <ReadIcon
                size={15}
                className={message.status === 'read' ? 'receipt receipt--read' : 'receipt'}
                strokeWidth={2}
              />
            )}
          </span>
        </div>
      </div>
    </>
  );
}
