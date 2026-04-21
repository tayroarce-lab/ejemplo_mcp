import type { Message } from '../../types';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`message-wrapper ${message.role}`}>
      <div className={`message ${message.role}`}>
        {message.content}
        <span className="message-time">{formatTime(message.timestamp)}</span>
      </div>
    </div>
  );
};
