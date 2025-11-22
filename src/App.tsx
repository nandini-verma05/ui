import { useState } from 'react';
import { Landing } from './components/Landing';
import { Discovery } from './components/Discovery';
import { Matches } from './components/Matches';
import { Profile } from './components/Profile';
import { Chat } from './components/Chat';
import { Settings } from './components/Settings';
import { ResponsiveContainer } from './components/ResponsiveContainer';

export type Screen = 'landing' | 'discovery' | 'matches' | 'profile' | 'chat' | 'settings';

export interface User {
  id: string;
  name: string;
  age: number;
  bio: string;
  interests: string[];
  photos: string[];
  distance?: number;
}

export interface Match {
  id: string;
  user: User;
  matchedAt: Date;
  lastMessage?: string;
  unread?: boolean;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('profile');
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [darkMode, setDarkMode] = useState(true);

  const handleChatOpen = (match: Match) => {
    setSelectedMatch(match);
    setCurrentScreen('chat');
  };

  const handleChatClose = () => {
    setSelectedMatch(null);
    setCurrentScreen('matches');
  };

  return (
    <ResponsiveContainer darkMode={darkMode}>
      {currentScreen === 'landing' && (
        <Landing onGetStarted={() => setCurrentScreen('discovery')} darkMode={darkMode} onNavigate={setCurrentScreen} />
      )}
      {currentScreen === 'discovery' && (
        <Discovery onNavigate={setCurrentScreen} darkMode={darkMode} />
      )}
      {currentScreen === 'matches' && (
        <Matches onNavigate={setCurrentScreen} onChatOpen={handleChatOpen} darkMode={darkMode} />
      )}
      {currentScreen === 'profile' && (
        <Profile onNavigate={setCurrentScreen} darkMode={darkMode} />
      )}
      {currentScreen === 'chat' && selectedMatch && (
        <Chat match={selectedMatch} onBack={handleChatClose} darkMode={darkMode} />
      )}
      {currentScreen === 'settings' && (
        <Settings onBack={() => setCurrentScreen('profile')} darkMode={darkMode} setDarkMode={setDarkMode} />
      )}
    </ResponsiveContainer>
  );
}