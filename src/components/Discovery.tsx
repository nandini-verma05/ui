import { useState } from 'react';
import { X, Heart, Info, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Navigation } from './Navigation';
import { motion, AnimatePresence } from 'motion/react';
import type { Screen, User } from '/App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DiscoveryProps {
  onNavigate: (screen: Screen) => void;
  darkMode: boolean;
}

// Mock data
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah',
    age: 28,
    bio: 'Coffee enthusiast ☕ | Love hiking and exploring new places | Looking for genuine connections',
    interests: ['Hiking', 'Coffee', 'Travel', 'Photography'],
    photos: [],
    distance: 3
  },
  {
    id: '2',
    name: 'Alex',
    age: 31,
    bio: 'Software engineer by day, chef by night 👨‍🍳 | Passionate about sustainable living',
    interests: ['Cooking', 'Tech', 'Sustainability', 'Music'],
    photos: [],
    distance: 5
  },
  {
    id: '3',
    name: 'Maya',
    age: 26,
    bio: 'Artist and creative soul 🎨 | Yoga instructor | Living life one adventure at a time',
    interests: ['Art', 'Yoga', 'Music', 'Nature'],
    photos: [],
    distance: 7
  },
  {
    id: '4',
    name: 'Jordan',
    age: 29,
    bio: 'Fitness coach | Dog lover 🐕 | Always up for spontaneous adventures',
    interests: ['Fitness', 'Dogs', 'Outdoor', 'Sports'],
    photos: [],
    distance: 4
  }
];

export function Discovery({ onNavigate, darkMode }: DiscoveryProps) {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  const currentUser = users[currentIndex];

  const handleSwipe = (swipeDirection: 'left' | 'right') => {
    setDirection(swipeDirection);
    setTimeout(() => {
      if (currentIndex < users.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setCurrentIndex(0);
      }
      setDirection(null);
    }, 300);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">No more profiles to show</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-md mx-auto p-4 pt-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className={`text-3xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>Discover</h2>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Info className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-gray-900'}`} />
          </Button>
        </div>

        {/* Card Stack */}
        <div className="relative h-[600px]">
          <AnimatePresence>
            <motion.div
              key={currentUser.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                x: direction === 'left' ? -400 : direction === 'right' ? 400 : 0,
                rotate: direction === 'left' ? -20 : direction === 'right' ? 20 : 0
              }}
              transition={{ duration: 0.3 }}
              className={`absolute inset-0 rounded-3xl shadow-xl overflow-hidden`}
              style={{
                backdropFilter: 'blur(30px)',
                backgroundColor: darkMode 
                  ? 'rgba(31, 41, 55, 0.25)' 
                  : 'rgba(255, 255, 255, 0.25)',
                boxShadow: darkMode
                  ? '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 1px 0 rgba(255, 255, 255, 0.1)'
                  : '0 8px 32px 0 rgba(31, 38, 135, 0.15), inset 0 1px 1px 0 rgba(255, 255, 255, 0.3)',
                border: darkMode 
                  ? '1px solid rgba(255, 255, 255, 0.08)' 
                  : '1px solid rgba(255, 255, 255, 0.18)',
                backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.05\'/%3E%3C/svg%3E")',
              }}
            >
              {/* Photo - Full Screen */}
              <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-br from-gray-700 to-gray-800' : 'bg-gradient-to-br from-rose-200 to-purple-200'}`}>
                <ImageWithFallback
                  src=""
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Distance badge */}
                {currentUser.distance && (
                  <div className={`absolute top-4 right-4 ${darkMode ? 'bg-gray-900/80' : 'bg-white/90'} backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1`}>
                    <MapPin className="w-4 h-4 text-rose-600" />
                    <span className={`text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{currentUser.distance} km away</span>
                  </div>
                )}

                {/* Info - Positioned on top of photo */}
                <div className="absolute bottom-24 left-0 right-0 px-6 space-y-4 text-white">
                  {/* Name and Age */}
                  <h3 className="text-3xl">{currentUser.name}, {currentUser.age}</h3>
                  
                  {/* Bio */}
                  <p className="text-white/90">{currentUser.bio}</p>
                  
                  {/* Interests */}
                  <div className="flex flex-wrap gap-2">
                    {currentUser.interests.map((interest) => (
                      <Badge 
                        key={interest}
                        variant="secondary"
                        className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30 rounded-full"
                      >
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons - Positioned on top of photo */}
                <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-6">
                  <Button
                    size="icon"
                    onClick={() => handleSwipe('left')}
                    className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 border-2 border-white/50 shadow-lg backdrop-blur-md"
                  >
                    <X className="w-8 h-8 text-white" />
                  </Button>
                  <Button
                    size="icon"
                    onClick={() => handleSwipe('right')}
                    className="w-20 h-20 rounded-full bg-gradient-to-r from-orange-400 via-pink-400 via-purple-400 to-blue-300 hover:from-orange-500 hover:via-pink-500 hover:via-purple-500 hover:to-blue-400 border-0 shadow-lg"
                  >
                    <Heart className="w-9 h-9 text-white fill-white" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Navigation currentScreen="discovery" onNavigate={onNavigate} darkMode={darkMode} />
    </div>
  );
}