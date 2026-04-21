import { Bot } from 'lucide-react';

export const ChatHeader = () => {
  return (
    <header className="chat-header">
      <div className="avatar">
        <Bot size={24} />
      </div>
      <div className="header-info">
        <h1>Asistente IA</h1>
        <p>
          <span className="online-dot"></span>
          En línea
        </p>
      </div>
    </header>
  );
};
