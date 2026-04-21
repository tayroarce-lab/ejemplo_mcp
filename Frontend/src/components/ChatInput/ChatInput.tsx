import type React from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  inputValue: string;
  setInputValue: (val: string) => void;
  handleSendMessage: () => void;
  isLoading: boolean;
}

export const ChatInput = ({ inputValue, setInputValue, handleSendMessage, isLoading }: ChatInputProps) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="input-area">
      <div className="input-container">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Escribe un mensaje..."
          disabled={isLoading}
        />
      </div>
      <button 
        className="send-button" 
        onClick={handleSendMessage}
        disabled={!inputValue.trim() || isLoading}
      >
        <Send size={20} />
      </button>
    </div>
  );
};
