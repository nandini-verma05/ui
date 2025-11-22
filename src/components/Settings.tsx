import { ArrowLeft, Moon, Sun, Mail, Phone, Instagram, Facebook, Twitter, Bell, Lock, HelpCircle, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { useState } from 'react';

interface SettingsProps {
  onBack: () => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export function Settings({ onBack, darkMode, setDarkMode }: SettingsProps) {
  const [notifications, setNotifications] = useState(true);
  const [personalInfo, setPersonalInfo] = useState({
    email: 'user@example.com',
    phone: '+1 (555) 123-4567',
    instagram: '@username',
    facebook: 'facebook.com/username',
    twitter: '@username'
  });

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className={`max-w-md mx-auto min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        {/* Header */}
        <div className={`sticky top-0 ${darkMode ? 'bg-gray-900/95 border-gray-800' : 'bg-white/95 border-gray-200'} backdrop-blur-xl border-b p-4 flex items-center gap-4 z-50`}>
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="shrink-0 rounded-full"
          >
            <ArrowLeft className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-gray-900'}`} />
          </Button>
          <h2 className={`text-2xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>Settings</h2>
        </div>

        <div className="p-4 space-y-6">
          {/* Appearance Section */}
          <div className="space-y-4">
            <h3 className={`text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Appearance</h3>
            <div className={`${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'} border rounded-2xl p-4`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {darkMode ? (
                    <Moon className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                  ) : (
                    <Sun className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                  )}
                  <div>
                    <p className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Dark Mode</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Toggle dark mode theme</p>
                  </div>
                </div>
                <Switch
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                />
              </div>
            </div>
          </div>

          {/* Personal Information Section */}
          <div className="space-y-4">
            <h3 className={`text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Personal Information</h3>
            <div className={`${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'} border rounded-2xl p-4 space-y-4`}>
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <Mail className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={personalInfo.email}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                  className={`rounded-xl ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
                />
              </div>

              <Separator className={darkMode ? 'bg-gray-700' : 'bg-gray-200'} />

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <Phone className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={personalInfo.phone}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                  className={`rounded-xl ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
                />
              </div>
            </div>
          </div>

          {/* Social Media Section */}
          <div className="space-y-4">
            <h3 className={`text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Social Media</h3>
            <div className={`${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'} border rounded-2xl p-4 space-y-4`}>
              {/* Instagram */}
              <div className="space-y-2">
                <Label htmlFor="instagram" className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <Instagram className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  Instagram
                </Label>
                <Input
                  id="instagram"
                  value={personalInfo.instagram}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, instagram: e.target.value })}
                  className={`rounded-xl ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
                  placeholder="@username"
                />
              </div>

              <Separator className={darkMode ? 'bg-gray-700' : 'bg-gray-200'} />

              {/* Facebook */}
              <div className="space-y-2">
                <Label htmlFor="facebook" className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <Facebook className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  Facebook
                </Label>
                <Input
                  id="facebook"
                  value={personalInfo.facebook}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, facebook: e.target.value })}
                  className={`rounded-xl ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
                  placeholder="facebook.com/username"
                />
              </div>

              <Separator className={darkMode ? 'bg-gray-700' : 'bg-gray-200'} />

              {/* Twitter */}
              <div className="space-y-2">
                <Label htmlFor="twitter" className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <Twitter className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                  Twitter
                </Label>
                <Input
                  id="twitter"
                  value={personalInfo.twitter}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, twitter: e.target.value })}
                  className={`rounded-xl ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
                  placeholder="@username"
                />
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="space-y-4">
            <h3 className={`text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Notifications</h3>
            <div className={`${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'} border rounded-2xl p-4`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                  <div>
                    <p className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>Push Notifications</p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Get notified about matches</p>
                  </div>
                </div>
                <Switch
                  checked={notifications}
                  onCheckedChange={setNotifications}
                />
              </div>
            </div>
          </div>

          {/* Other Options */}
          <div className="space-y-4">
            <h3 className={`text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Other</h3>
            <div className={`${darkMode ? 'bg-gray-800/50 border-gray-700 divide-gray-700' : 'bg-white border-gray-200 divide-gray-200'} border rounded-2xl divide-y`}>
              <button className={`w-full p-4 flex items-center gap-3 ${darkMode ? 'hover:bg-gray-700 text-white' : 'hover:bg-gray-50 text-gray-900'} transition-colors text-left`}>
                <Lock className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                <span>Privacy & Security</span>
              </button>
              <button className={`w-full p-4 flex items-center gap-3 ${darkMode ? 'hover:bg-gray-700 text-white' : 'hover:bg-gray-50 text-gray-900'} transition-colors text-left`}>
                <HelpCircle className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                <span>Help & Support</span>
              </button>
            </div>
          </div>

          {/* Save Button */}
          <Button className="w-full bg-gradient-to-r from-orange-400 via-pink-400 via-purple-400 to-blue-300 hover:from-orange-500 hover:via-pink-500 hover:via-purple-500 hover:to-blue-400 text-white rounded-full py-6">
            Save Changes
          </Button>

          {/* Logout Button */}
          <Button variant="outline" className={`w-full rounded-full py-6 border-2 text-rose-600 border-rose-600 ${darkMode ? 'hover:bg-rose-950' : 'hover:bg-rose-50'}`}>
            <LogOut className="w-4 h-4 mr-2" />
            Log Out
          </Button>
        </div>
      </div>
    </div>
  );
}