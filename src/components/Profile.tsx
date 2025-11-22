import { Settings as SettingsIcon, Edit, MapPin, Briefcase, GraduationCap, Heart, Instagram, Share2, MoreVertical, Plus, X, Image as ImageIcon, Facebook, Linkedin, Twitter } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Navigation } from './Navigation';
import type { Screen } from '/App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface ProfileProps {
  onNavigate: (screen: Screen) => void;
  darkMode: boolean;
}

export function Profile({ onNavigate, darkMode }: ProfileProps) {
  const [isAddPostOpen, setIsAddPostOpen] = useState(false);
  const [isAddStoryOpen, setIsAddStoryOpen] = useState(false);
  const [caption, setCaption] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedStoryImage, setSelectedStoryImage] = useState<string | null>(null);
  const [posts, setPosts] = useState<string[]>([]);
  const [stories, setStories] = useState<string[]>([]);

  const currentUser = {
    name: 'Oliver',
    lastName: 'Bennet',
    username: '@oliver_bennet',
    age: 28,
    bio: 'Designers focused on creating impactful, user-centered digital experiences and branding.',
    location: 'New York, NY',
    occupation: 'Product Designer',
    education: 'NYU',
    stats: {
      followers: 521,
      following: 345,
      creations: 566
    },
    tags: ['designer', 'uxdesign', 'branding', 'artist'],
    interests: ['Design', 'Travel', 'Coffee', 'Music', 'Hiking', 'Photography'],
    photos: [
      'https://images.unsplash.com/photo-1694967336899-d6d8b08932bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGxhdHRlciUyMGRpbm5lcnxlbnwxfHx8fDE3NjM3NTY2OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NjM2OTM1ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1762344693622-cec405554ffe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmUlMjBkZXNpZ24lMjBidWlsZGluZ3xlbnwxfHx8fDE3NjM3NTY3MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1597434429739-2574d7e06807?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGUlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzYzNzIyODY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1737114666907-4b2c8591398e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc3BhY2UlMjBkZXNrJTIwc2V0dXB8ZW58MXx8fHwxNzYzNjU3MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NjM2OTM1ODR8MA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    profilePhoto: 'https://images.unsplash.com/photo-1531299983330-093763e1d963?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHByb2Zlc3Npb25hbCUyMHBlcnNvbnxlbnwxfHx8fDE3NjM2OTYwNTR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStoryImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedStoryImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPost = () => {
    if (selectedImage) {
      setPosts([selectedImage, ...posts]);
      setSelectedImage(null);
      setCaption('');
      setIsAddPostOpen(false);
    }
  };

  const handleAddStory = () => {
    if (selectedStoryImage) {
      setStories([selectedStoryImage, ...stories]);
      setSelectedStoryImage(null);
      setIsAddStoryOpen(false);
    }
  };

  const allPhotos = [...posts, ...currentUser.photos];

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className={`${darkMode ? 'bg-gray-900/95 border-gray-800' : 'bg-white/95 border-gray-200'} backdrop-blur-xl border-b px-4 py-3 flex items-center justify-between sticky top-0 z-50`}>
          <button className={`w-10 h-10 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} flex items-center justify-center`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <button className={`w-10 h-10 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} flex items-center justify-center`}>
              <Share2 className="w-5 h-5" />
            </button>
            <button 
              className={`w-10 h-10 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} flex items-center justify-center`}
              onClick={() => onNavigate('settings')}
            >
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stories Section */}
        <div className={`${darkMode ? 'bg-gray-900/95' : 'bg-white/95'} backdrop-blur-xl px-4 py-4 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
            {/* Add Story Button */}
            <button
              onClick={() => setIsAddStoryOpen(true)}
              className="flex flex-col items-center gap-2 flex-shrink-0"
            >
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 via-pink-400 to-purple-400 p-0.5">
                  <ImageWithFallback
                    src={currentUser.profilePhoto}
                    alt="Your story"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 flex items-center justify-center border-2 border-white">
                  <Plus className="w-3 h-3 text-white" />
                </div>
              </div>
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Add Story</span>
            </button>

            {/* Existing Stories */}
            {stories.map((story, index) => (
              <div key={index} className="flex flex-col items-center gap-2 flex-shrink-0">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 via-pink-400 to-purple-400 p-0.5">
                    <div className={`w-full h-full rounded-full overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'} p-0.5`}>
                      <img
                        src={story}
                        alt={`Story ${index + 1}`}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                  </div>
                </div>
                <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Story {index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Photo Section */}
        <div className="relative">
          <div className={`h-[500px] ${darkMode ? 'bg-gradient-to-br from-gray-700 to-gray-800' : 'bg-gradient-to-br from-rose-300 to-purple-300'}`}>
            <ImageWithFallback
              src={currentUser.profilePhoto}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Floating Edit Profile Button */}
          <button className={`absolute top-4 right-4 px-4 py-2 rounded-full ${darkMode ? 'bg-gray-900/80 text-white' : 'bg-white/90 text-gray-900'} backdrop-blur-md`}>
            Edit Profile
          </button>

          {/* Profile Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-6 pt-32">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-white text-4xl mb-1">{currentUser.name}</h3>
                <h3 className="text-white text-4xl mb-2">{currentUser.lastName}</h3>
                <p className="text-gray-300 text-sm">{currentUser.username}</p>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Instagram className="w-4 h-4 text-white" />
                </button>
                <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Twitter className="w-4 h-4 text-white" />
                </button>
                <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Linkedin className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
            
            <p className="text-white/90 text-sm mb-4 leading-relaxed">
              {currentUser.bio}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {currentUser.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-xs"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Photo Grid Section */}
        <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} px-6 py-6`}>
          <div className="grid grid-cols-3 gap-2">
            {/* Add Post Button */}
            <button
              onClick={() => setIsAddPostOpen(true)}
              className={`aspect-square rounded-2xl overflow-hidden flex flex-col items-center justify-center gap-2 ${
                darkMode 
                  ? 'bg-gradient-to-br from-gray-800 to-gray-700 hover:from-gray-750 hover:to-gray-650' 
                  : 'bg-gradient-to-br from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300'
              } transition-all`}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-rose-500 to-purple-600 flex items-center justify-center">
                <Plus className="w-6 h-6 text-white" />
              </div>
              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Add Post</span>
            </button>
            
            {allPhotos.map((photo, index) => (
              <div
                key={index}
                className={`aspect-square rounded-2xl overflow-hidden relative group ${ 
                  darkMode ? 'bg-gradient-to-br from-gray-700 to-gray-800' : 'bg-gradient-to-br from-rose-200 to-purple-200'
                }`}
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
                <ImageWithFallback
                  src={photo}
                  alt={`Photo ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info Section */}
        <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} px-6 pb-6 space-y-4`}>
          {/* Details */}
          <div className="space-y-3">
            <div className={`flex items-center gap-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <MapPin className={`w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
              <span>{currentUser.location}</span>
            </div>
            <div className={`flex items-center gap-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <Briefcase className={`w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
              <span>{currentUser.occupation}</span>
            </div>
            <div className={`flex items-center gap-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <GraduationCap className={`w-5 h-5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
              <span>{currentUser.education}</span>
            </div>
          </div>

          {/* Interests */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-rose-500" />
              <h4 className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Interests</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentUser.interests.map((interest) => (
                <Badge
                  key={interest}
                  variant="secondary"
                  className={`${darkMode ? 'bg-rose-900/30 text-rose-300 hover:bg-rose-900/50' : 'bg-rose-50 text-rose-700 hover:bg-rose-100'} rounded-full`}
                >
                  {interest}
                </Badge>
              ))}
            </div>
          </div>

          {/* Follow Button */}
       
        </div>
      </div>

      {/* Add Post Modal */}
      {isAddPostOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div 
            className={`rounded-3xl max-w-md w-full shadow-2xl overflow-hidden relative`}
            style={{
              backdropFilter: 'blur(30px)',
              backgroundColor: darkMode 
                ? 'rgba(17, 24, 39, 0.75)' 
                : 'rgba(255, 255, 255, 0.75)',
              boxShadow: darkMode
                ? '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 1px 0 rgba(255, 255, 255, 0.1)'
                : '0 8px 32px 0 rgba(31, 38, 135, 0.2), inset 0 1px 1px 0 rgba(255, 255, 255, 0.3)',
              border: darkMode 
                ? '1px solid rgba(255, 255, 255, 0.1)' 
                : '1px solid rgba(255, 255, 255, 0.18)',
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.05\'/%3E%3C/svg%3E")',
            }}
          >
            {/* Modal Header */}
            <div className={`flex items-center justify-between p-4 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
              <h3 className={`text-xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>Create Post</h3>
              <button
                onClick={() => {
                  setIsAddPostOpen(false);
                  setSelectedImage(null);
                  setCaption('');
                }}
                className={`w-10 h-10 rounded-full ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} flex items-center justify-center transition-colors`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              {/* Image Upload Area */}
              <div>
                <label
                  htmlFor="image-upload"
                  className={`block aspect-square rounded-2xl border-2 border-dashed ${
                    darkMode ? 'border-gray-700 bg-gray-800/50 hover:bg-gray-800' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
                  } cursor-pointer transition-colors overflow-hidden`}
                >
                  {selectedImage ? (
                    <img src={selectedImage} alt="Selected" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-rose-500 to-purple-600 flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-center">
                        <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Click to upload photo</p>
                        <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>PNG, JPG up to 10MB</p>
                      </div>
                    </div>
                  )}
                </label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
              </div>

              {/* Caption Input */}
              <div>
                <label className={`block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Caption
                </label>
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Write a caption..."
                  className={`w-full px-4 py-3 rounded-xl resize-none ${
                    darkMode 
                      ? 'bg-gray-800 text-white placeholder-gray-500 border-gray-700' 
                      : 'bg-gray-50 text-gray-900 placeholder-gray-400 border-gray-200'
                  } border focus:outline-none focus:ring-2 focus:ring-rose-500`}
                  rows={3}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setIsAddPostOpen(false);
                    setSelectedImage(null);
                    setCaption('');
                  }}
                  className={`flex-1 py-3 rounded-full ${
                    darkMode 
                      ? 'bg-gray-800 text-white hover:bg-gray-700' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  } transition-colors`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddPost}
                  disabled={!selectedImage}
                  className={`flex-1 py-3 rounded-full ${
                    selectedImage
                      ? 'bg-gradient-to-r from-orange-400 via-pink-400 via-purple-400 to-blue-300 hover:from-orange-500 hover:via-pink-500 hover:via-purple-500 hover:to-blue-400 text-white'
                      : darkMode
                        ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  } transition-all`}
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Story Modal */}
      {isAddStoryOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div 
            className={`rounded-3xl max-w-md w-full shadow-2xl overflow-hidden relative`}
            style={{
              backdropFilter: 'blur(30px)',
              backgroundColor: darkMode 
                ? 'rgba(17, 24, 39, 0.75)' 
                : 'rgba(255, 255, 255, 0.75)',
              boxShadow: darkMode
                ? '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 1px 0 rgba(255, 255, 255, 0.1)'
                : '0 8px 32px 0 rgba(31, 38, 135, 0.2), inset 0 1px 1px 0 rgba(255, 255, 255, 0.3)',
              border: darkMode 
                ? '1px solid rgba(255, 255, 255, 0.1)' 
                : '1px solid rgba(255, 255, 255, 0.18)',
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.05\'/%3E%3C/svg%3E")',
            }}
          >
            {/* Modal Header */}
            <div className={`flex items-center justify-between p-4 border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
              <h3 className={`text-xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>Add to Story</h3>
              <button
                onClick={() => {
                  setIsAddStoryOpen(false);
                  setSelectedStoryImage(null);
                }}
                className={`w-10 h-10 rounded-full ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} flex items-center justify-center transition-colors`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              {/* Image Upload Area - Vertical Story Format */}
              <div>
                <label
                  htmlFor="story-upload"
                  className={`block aspect-[9/16] rounded-2xl border-2 border-dashed ${
                    darkMode ? 'border-gray-700 bg-gray-800/50 hover:bg-gray-800' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
                  } cursor-pointer transition-colors overflow-hidden`}
                >
                  {selectedStoryImage ? (
                    <img src={selectedStoryImage} alt="Selected story" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-rose-500 to-purple-600 flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-center px-4">
                        <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Click to upload story</p>
                        <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Vertical format recommended</p>
                      </div>
                    </div>
                  )}
                </label>
                <input
                  id="story-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleStoryImageSelect}
                  className="hidden"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setIsAddStoryOpen(false);
                    setSelectedStoryImage(null);
                  }}
                  className={`flex-1 py-3 rounded-full ${
                    darkMode 
                      ? 'bg-gray-800 text-white hover:bg-gray-700' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  } transition-colors`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddStory}
                  disabled={!selectedStoryImage}
                  className={`flex-1 py-3 rounded-full ${
                    selectedStoryImage
                      ? 'bg-gradient-to-r from-orange-400 via-pink-400 via-purple-400 to-blue-300 hover:from-orange-500 hover:via-pink-500 hover:via-purple-500 hover:to-blue-400 text-white'
                      : darkMode
                        ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  } transition-all`}
                >
                  Share Story
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Navigation currentScreen="profile" onNavigate={onNavigate} darkMode={darkMode} />
    </div>
  );
}