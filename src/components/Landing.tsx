import { Heart, Sparkles, Users, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Navigation } from './Navigation';
import type { Screen } from '/App';

interface LandingProps {
  onGetStarted: () => void;
  darkMode: boolean;
  onNavigate: (screen: Screen) => void;
}

export function Landing({ onGetStarted, darkMode, onNavigate }: LandingProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 pb-20">
      <div className="max-w-4xl w-full text-center space-y-12">
        {/* Logo and Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-400 via-pink-400 via-purple-400 to-blue-300 rounded-2xl flex items-center justify-center">
              <Heart className="w-8 h-8 text-white fill-white" />
            </div>
            <h1 className={`text-6xl ${darkMode ? 'text-white' : ''}`}>Cemceman</h1>
          </div>
          <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-2xl mx-auto`}>
            Effortless, meaningful connections. Simple, seamless, and enjoyable dating.
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="space-y-3">
            <div className={`w-12 h-12 ${darkMode ? 'bg-rose-900' : 'bg-rose-100'} rounded-xl flex items-center justify-center mx-auto`}>
              <Sparkles className={`w-6 h-6 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
            </div>
            <h3 className={`text-xl ${darkMode ? 'text-white' : ''}`}>Smart Matching</h3>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
              Connect with people who share your interests and values
            </p>
          </div>
          <div className="space-y-3">
            <div className={`w-12 h-12 ${darkMode ? 'bg-purple-900' : 'bg-purple-100'} rounded-xl flex items-center justify-center mx-auto`}>
              <Users className={`w-6 h-6 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
            </div>
            <h3 className={`text-xl ${darkMode ? 'text-white' : ''}`}>Genuine Profiles</h3>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
              Real people looking for real connections
            </p>
          </div>
          <div className="space-y-3">
            <div className={`w-12 h-12 ${darkMode ? 'bg-rose-900' : 'bg-rose-100'} rounded-xl flex items-center justify-center mx-auto`}>
              <MessageCircle className={`w-6 h-6 ${darkMode ? 'text-rose-400' : 'text-rose-600'}`} />
            </div>
            <h3 className={`text-xl ${darkMode ? 'text-white' : ''}`}>Easy Conversations</h3>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
              Start meaningful conversations effortlessly
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="space-y-4 pt-8">
          <Button 
            onClick={onGetStarted}
            className="bg-gradient-to-r from-orange-400 via-pink-400 via-purple-400 to-blue-300 hover:from-orange-500 hover:via-pink-500 hover:via-purple-500 hover:to-blue-400 text-white px-12 py-6 rounded-full text-lg"
          >
            Get Started
          </Button>
          <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            Join thousands finding meaningful connections
          </p>
        </div>
      </div>

      <Navigation currentScreen="landing" onNavigate={onNavigate} darkMode={darkMode} />
    </div>
  );
}