import { useState } from 'react';
import { ArrowLeft, Send, MoreVertical } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import type { Match } from '/App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ChatProps {
  match: Match;
  onBack: () => void;
  darkMode: boolean;
}

interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: Date;
}

export function Chat({ match, onBack, darkMode }: ChatProps) {
  const mockMessages: Message[] = [
    {
      id: '1',
      text: "Hi! I saw you're into hiking too! 🏔️",
      senderId: '1',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
    },
    {
      id: '2',
      text: "Yes! I love it. Do you have any favorite trails?",
      senderId: 'me',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 5 * 60 * 1000)
    },
    {
      id: '3',
      text: "I really enjoy the trails at the national park. The views are incredible!",
      senderId: '1',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000)
    },
    {
      id: '4',
      text: "That sounds amazing! I've been meaning to check those out.",
      senderId: 'me',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000 + 10 * 60 * 1000)
    },
    {
      id: '5',
      text: match.lastMessage || "Hey! How was your day?",
      senderId: '1',
      timestamp: match.matchedAt
    }
  ];

  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      senderId: 'me',
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setInputValue('');
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      {/* Header */}
      <div className={`${darkMode ? 'bg-gray-900/95 border-gray-800' : 'bg-white/95 border-gray-200'} backdrop-blur-xl border-b p-4 flex items-center gap-4 sticky top-0 z-50`}>
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="shrink-0 rounded-full"
        >
          <ArrowLeft className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-gray-900'}`} />
        </Button>
        
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className={`w-10 h-10 rounded-full ${darkMode ? 'bg-gradient-to-br from-gray-700 to-gray-800' : 'bg-gradient-to-br from-rose-300 to-purple-300'} overflow-hidden shrink-0`}>
            <ImageWithFallback
              src=""
              alt={match.user.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h3 className={`text-lg truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>{match.user.name}</h3>
          </div>
        </div>

        <Button variant="ghost" size="icon" className="shrink-0 rounded-full">
          <MoreVertical className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-gray-900'}`} />
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                message.senderId === 'me'
                  ? 'bg-gradient-to-r from-orange-400 via-pink-400 via-purple-400 to-blue-300 text-white'
                  : darkMode 
                    ? 'bg-gray-800/80 text-gray-100 border border-gray-700' 
                    : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p>{message.text}</p>
              <p className={`text-xs mt-1 ${
                message.senderId === 'me' ? 'text-white/70' : darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {formatTime(message.timestamp)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className={`${darkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'} border-t p-4`}>
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className={`flex-1 rounded-full ${darkMode ? 'bg-gray-800 border-gray-700 text-white placeholder:text-gray-500' : 'border-gray-300'}`}
          />
          <Button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="rounded-full bg-gradient-to-r from-orange-400 via-pink-400 via-purple-400 to-blue-300 hover:from-orange-500 hover:via-pink-500 hover:via-purple-500 hover:to-blue-400 text-white w-12 h-12 p-0 shrink-0"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}