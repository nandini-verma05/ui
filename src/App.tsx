import { useState } from 'react';
// import { Landing } from './components/Landing';
// import { Discovery } from './components/Discovery';
// import { Matches } from './components/Matches';
// import { Profile } from './components/Profile';
// import { Chat } from './components/Chat';
// import { Settings } from './components/Settings';
// import { ResponsiveContainer } from './components/ResponsiveContainer';
// import { DesktopSidebar } from "@/components/layout/DesktopSidebar";
// import { MobileNav } from "@/components/layout/MobileNav";
// import { MobileHeader } from "@/components/layout/MobileHeader";
// import { Stories } from './components/Stories';
// import { Post } from './components/Post';
// import { Suggestions } from './components/Suggestions';

// export type Screen = 'landing' | 'discovery' | 'matches' | 'profile' | 'chat' | 'settings';

// export interface User {
//   id: string;
//   name: string;
//   age: number;
//   bio: string;
//   interests: string[];
//   photos: string[];
//   distance?: number;
// }

// export interface Match {
//   id: string;
//   user: User;
//   matchedAt: Date;
//   lastMessage?: string;
//   unread?: boolean;
// }

// export default function App() {
//   const [currentScreen, setCurrentScreen] = useState<Screen>('profile');
//   const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
//   const [darkMode, setDarkMode] = useState(true);

//   const handleChatOpen = (match: Match) => {
//     setSelectedMatch(match);
//     setCurrentScreen('chat');
//   };

//   const handleChatClose = () => {
//     setSelectedMatch(null);
//     setCurrentScreen('matches');
//   };

//   return 
// //     <ResponsiveContainer darkMode={darkMode}>
// //       {currentScreen === 'landing' && (
// //         <Landing onGetStarted={() => setCurrentScreen('discovery')} darkMode={darkMode} onNavigate={setCurrentScreen} />
// //       )}
// //       {currentScreen === 'discovery' && (
// //         <Discovery onNavigate={setCurrentScreen} darkMode={darkMode} />
// //       )}
// //       {currentScreen === 'matches' && (
// //         <Matches onNavigate={setCurrentScreen} onChatOpen={handleChatOpen} darkMode={darkMode} />
// //       )}
// //       {currentScreen === 'profile' && (
// //         <Profile onNavigate={setCurrentScreen} darkMode={darkMode} />
// //       )}
// //       {currentScreen === 'chat' && selectedMatch && (
// //         <Chat match={selectedMatch} onBack={handleChatClose} darkMode={darkMode} />
// //       )}
// //       {currentScreen === 'settings' && (
// //         <Settings onBack={() => setCurrentScreen('profile')} darkMode={darkMode} setDarkMode={setDarkMode} />
// //       )}
// //     </ResponsiveContainer>
// //   );
// // }
import { Toaster } from "./components/ui/Toater";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./components/Pages/Index";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
 
);

export default App;
