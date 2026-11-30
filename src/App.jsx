import { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import WelcomeScreen from './components/WelcomeScreen';
import { chats as initialChats } from './data/mockData';

function cloneChats() {
  return initialChats.map((chat) => ({
    ...chat,
    lastMessage: { ...chat.lastMessage },
    messages: chat.messages.map((message) => ({ ...message })),
  }));
}

function currentTime() {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export default function App() {
  const [chats, setChats] = useState(cloneChats);
  const [selectedId, setSelectedId] = useState(null);

  const selectedChat = useMemo(
    () => chats.find((chat) => chat.id === selectedId) || null,
    [chats, selectedId],
  );

  const selectChat = (id) => {
    setSelectedId(id);
    setChats((current) =>
      current.map((chat) => (chat.id === id ? { ...chat, unread: 0 } : chat)),
    );
  };

  const updateMessageStatus = (chatId, messageId, status) => {
    setChats((current) =>
      current.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: chat.messages.map((message) =>
                message.id === messageId ? { ...message, status } : message,
              ),
              lastMessage:
                chat.lastMessage?.id === messageId
                  ? { ...chat.lastMessage, status }
                  : chat.lastMessage,
            }
          : chat,
      ),
    );
  };

  const sendMessage = (text) => {
    if (!selectedChat) return;
    const chatId = selectedChat.id;
    const time = currentTime();
    const messageId = `m-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const newMessage = {
      id: messageId,
      from: 'me',
      text,
      time,
      date: 'TODAY',
      status: 'sent',
    };

    setChats((current) =>
      current.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: [...chat.messages, newMessage],
              lastMessage: { ...newMessage },
              time,
              unread: 0,
            }
          : chat,
      ),
    );

    window.setTimeout(() => updateMessageStatus(chatId, messageId, 'delivered'), 700);
    window.setTimeout(() => updateMessageStatus(chatId, messageId, 'read'), 1800);
  };

  return (
    <div className={`app ${selectedChat ? 'app--chat-open' : ''}`}>
      <Sidebar chats={chats} selectedId={selectedId} onSelectChat={selectChat} />
      <main className="app__main">
        {selectedChat ? (
          <ChatWindow chat={selectedChat} onSend={sendMessage} onBack={() => setSelectedId(null)} />
        ) : (
          <WelcomeScreen />
        )}
      </main>
    </div>
  );
}
