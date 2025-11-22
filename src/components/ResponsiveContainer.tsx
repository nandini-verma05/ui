import { ReactNode } from 'react';

interface ResponsiveContainerProps {
  children: ReactNode;
  darkMode?: boolean;
}

export function ResponsiveContainer({ children, darkMode }: ResponsiveContainerProps) {
  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-rose-50 via-white to-purple-50'}`}>
      {/* Desktop Layout - Shows phone mockup centered */}
      <div className="hidden lg:flex items-center justify-center min-h-screen p-8">
        <div className={`relative ${darkMode ? 'bg-gray-950' : 'bg-white'} rounded-[3rem] shadow-2xl overflow-hidden`}
             style={{ width: '390px', height: '844px' }}>
          {/* Phone Notch */}
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} rounded-b-3xl z-10`}
               style={{ width: '150px', height: '30px' }}>
          </div>
          
          {/* Status Bar */}
          <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-8 z-20 pt-3">
            <span className={`text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>9:41</span>
            <div className="flex items-center gap-1">
              <svg className={`w-4 h-4 ${darkMode ? 'text-white' : 'text-gray-900'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
              </svg>
              <svg className={`w-3 h-3 ${darkMode ? 'text-white' : 'text-gray-900'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
              </svg>
              <svg className={`w-6 h-4 ${darkMode ? 'text-white' : 'text-gray-900'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="7" width="20" height="10" rx="2" strokeWidth="2"/>
                <rect x="22" y="9" width="2" height="6" rx="1" fill="currentColor"/>
              </svg>
            </div>
          </div>
          
          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-800 dark:bg-gray-700 rounded-full z-20"></div>
          
          {/* Content */}
          <div className="h-full overflow-y-auto">
            {children}
          </div>
        </div>
      </div>

      {/* Tablet Layout - Shows scaled down version with padding */}
      <div className="hidden md:block lg:hidden">
        <div className="max-w-2xl mx-auto p-6">
          <div className={`${darkMode ? 'bg-gray-950' : 'bg-white'} rounded-3xl shadow-xl overflow-hidden`}>
            {children}
          </div>
        </div>
      </div>

      {/* Mobile Layout - Full width */}
      <div className="block md:hidden">
        {children}
      </div>
    </div>
  );
}
