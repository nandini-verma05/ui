import { Home, Sparkles, MessageCircle, User } from 'lucide-react';
import type { Screen } from '/App';

interface NavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  darkMode: boolean;
}

export function Navigation({ currentScreen, onNavigate, darkMode }: NavigationProps) {
  const navItems = [
    { screen: 'landing' as Screen, icon: Home, label: 'Home' },
    { screen: 'discovery' as Screen, icon: Sparkles, label: 'For You' },
    { screen: 'matches' as Screen, icon: MessageCircle, label: 'Chat' },
    { screen: 'profile' as Screen, icon: User, label: 'Profile' }
  ];

  return (
    <div className={`fixed bottom-0 left-0 right-0 ${darkMode ? 'bg-gray-900/95 border-gray-800' : 'bg-white/95 border-gray-200'} backdrop-blur-xl border-t safe-area-inset-bottom z-50`}>
      <div className="max-w-md mx-auto flex items-center justify-around px-2 py-3">
        {navItems.map(({ screen, icon: Icon, label }) => {
          const isActive = currentScreen === screen;
          return (
            <button
              key={screen}
              onClick={() => onNavigate(screen)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
                isActive
                  ? 'text-rose-600'
                  : darkMode 
                    ? 'text-gray-500 hover:text-gray-300'
                    : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon
                className={`w-6 h-6 ${isActive ? 'fill-rose-600' : ''}`}
              />
              <span className="text-xs">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}