import { useEffect, useState } from 'react';
import { Users } from 'lucide-react';

const palette = ['#00a884', '#53bdeb', '#f0b232', '#df6d6d', '#9c6ade', '#4a9c7d'];

function initials(name) {
  return name
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

export default function Avatar({ src, name, size = 49, isGroup = false, className = '' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const colorIndex = name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % palette.length;

  return (
    <div
      className={`avatar ${className}`}
      style={{ width: size, height: size, backgroundColor: palette[colorIndex] }}
      aria-label={name}
    >
      {!failed && src ? (
        <img src={src} alt={name} draggable="false" onError={() => setFailed(true)} />
      ) : isGroup ? (
        <Users size={size * 0.48} color="#fff" strokeWidth={1.8} />
      ) : (
        <span style={{ fontSize: size * 0.36 }}>{initials(name)}</span>
      )}
    </div>
  );
}
