import { MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Navigation } from './Navigation';
import type { Screen, Match } from '/App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MatchesProps {
  onNavigate: (screen: Screen) => void;
  onChatOpen: (match: Match) => void;
  darkMode: boolean;
}

// Mock matches data
const mockMatches: Match[] = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'Emma',
      age: 27,
      bio: 'Book lover and coffee addict',
      interests: ['Reading', 'Coffee', 'Art'],
      photos: []
    },
    matchedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    lastMessage: 'Hey! How was your day?',
    unread: true
  },
  {
    id: '2',
    user: {
      id: '2',
      name: 'Lucas',
      age: 30,
      bio: 'Adventure seeker',
      interests: ['Travel', 'Hiking', 'Photography'],
      photos: []
    },
    matchedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    lastMessage: 'That sounds amazing!',
    unread: false
  },
  {
    id: '3',
    user: {
      id: '3',
      name: 'Sophie',
      age: 25,
      bio: 'Yoga instructor and nature lover',
      interests: ['Yoga', 'Nature', 'Wellness'],
      photos: []
    },
    matchedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    lastMessage: 'Would love to grab coffee sometime!',
    unread: true
  },
  {
    id: '4',
    user: {
      id: '4',
      name: 'Daniel',
      age: 29,
      bio: 'Foodie and travel enthusiast',
      interests: ['Food', 'Travel', 'Music'],
      photos: []
    },
    matchedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    lastMessage: 'See you then!',
    unread: false
  }
];

export function Matches({ onNavigate, onChatOpen, darkMode }: MatchesProps) {
  const getTimeAgo = (date: Date): string => {
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-md mx-auto p-4 pt-8">
        {/* Header */}
        <div className="mb-6">
          <h2 className={`text-3xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>Matches</h2>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-1`}>{mockMatches.length} connections</p>
        </div>

        {/* Matches List */}
        <div className="space-y-3">
          {mockMatches.map((match) => (
            <button
              key={match.id}
              onClick={() => onChatOpen(match)}
              className={`w-full ${darkMode ? 'bg-gray-800/50 hover:bg-gray-800 border border-gray-700' : 'bg-white hover:shadow-md'} rounded-2xl p-4 transition-all flex items-center gap-4 text-left`}
            >
              {/* Avatar */}
              <div className="relative">
                <div className={`w-16 h-16 rounded-full ${darkMode ? 'bg-gradient-to-br from-gray-700 to-gray-800' : 'bg-gradient-to-br from-rose-300 to-purple-300'} overflow-hidden`}>
                  <ImageWithFallback
                    src=""
                    alt={match.user.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {match.unread && (
                  <div className={`absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full border-2 ${darkMode ? 'border-gray-900' : 'border-white'}`} />
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between mb-1">
                  <h3 className={`text-lg truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>{match.user.name}, {match.user.age}</h3>
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'} ml-2 shrink-0`}>
                    {getTimeAgo(match.matchedAt)}
                  </span>
                </div>
                <p className={`text-sm truncate ${match.unread ? (darkMode ? 'text-gray-300' : 'text-gray-900') : (darkMode ? 'text-gray-500' : 'text-gray-500')}`}>
                  {match.lastMessage}
                </p>
              </div>

              {/* Arrow */}
              <MessageCircle className={`w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'} shrink-0`} />
            </button>
          ))}
        </div>

        {/* Empty State */}
        {mockMatches.length === 0 && (
          <div className="text-center py-16">
            <div className={`w-20 h-20 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <MessageCircle className={`w-10 h-10 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
            </div>
            <h3 className={`text-xl mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>No matches yet</h3>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
              Start swiping to find your connections!
            </p>
            <Button
              onClick={() => onNavigate('discovery')}
              className="bg-gradient-to-r from-orange-400 via-pink-400 via-purple-400 to-blue-300 hover:from-orange-500 hover:via-pink-500 hover:via-purple-500 hover:to-blue-400 text-white rounded-full"
            >
              Start Discovering
            </Button>
          </div>
        )}
      </div>

      <Navigation currentScreen="matches" onNavigate={onNavigate} darkMode={darkMode} />
    </div>
  );
}