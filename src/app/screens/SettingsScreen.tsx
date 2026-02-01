import React from 'react';
import { useNavigate } from 'react-router';
import { ChevronRight, Bell, Lock, HelpCircle, FileText, LogOut, ChevronLeft, Menu, Camera, Shield, ScrollText } from 'lucide-react';
import Card from '../components/Card';
import HamburgerMenu from '../components/HamburgerMenu';

const SettingsScreen: React.FC = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Shannon';
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [profileImage, setProfileImage] = React.useState<string>(
    localStorage.getItem('profileImage') || 'https://images.unsplash.com/photo-1610854847337-ad87c496d4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwcG9ydHJhaXQlMjBmYWNlfGVufDF8fHx8MTc2NjA5ODkxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  );

  // Update profile image when component mounts or becomes visible
  React.useEffect(() => {
    const updateProfileImage = () => {
      const savedImage = localStorage.getItem('profileImage');
      if (savedImage) {
        setProfileImage(savedImage);
      }
    };

    updateProfileImage();
    window.addEventListener('focus', updateProfileImage);
    window.addEventListener('storage', updateProfileImage);
    window.addEventListener('profileImageUpdated', updateProfileImage);
    
    return () => {
      window.removeEventListener('focus', updateProfileImage);
      window.removeEventListener('storage', updateProfileImage);
      window.removeEventListener('profileImageUpdated', updateProfileImage);
    };
  }, []);

  const settingsGroups = [
    {
      title: 'Account',
      items: [
        { icon: Bell, label: 'Notifications', path: '/notifications' },
        { icon: Lock, label: 'Privacy & Security', path: '/privacy-security' },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & FAQ', path: '/faq' },
        { icon: ScrollText, label: 'Terms of Service', path: '/terms-of-service' },
        { icon: Shield, label: 'Privacy Policy', path: '/privacy-policy' },
      ],
    },
  ];
  
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
    navigate('/sign-in');
  };
  
  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate('/home')}
          className="flex items-center gap-2 text-[#FAFF04] text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
        <button onClick={() => setIsMenuOpen(true)} className="p-0">
          <Menu className="w-6 h-6 text-white" />
        </button>
      </div>
      
      {/* Title */}
      <h1 
        className="text-[32px] leading-[1.1] mb-[22px]" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        FAST30™ —<br />Settings
      </h1>
      
      {/* Large Profile Image */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          <img 
            src={profileImage}
            alt="Profile" 
            className="w-32 h-32 rounded-full object-cover"
          />
          <button 
            onClick={() => navigate('/update-profile-image')}
            className="absolute bottom-0 right-0 w-10 h-10 bg-[#FAFF04] rounded-full flex items-center justify-center"
          >
            <Camera className="w-5 h-5 text-black" />
          </button>
        </div>
      </div>
      
      {/* Settings Groups */}
      <div className="space-y-6">
        {settingsGroups.map((group, groupIndex) => (
          <div key={groupIndex}>
            <h3 className="text-xs font-bold text-[#A0A0A0] mb-3 px-2">
              {group.title}
            </h3>
            <Card className="p-0 overflow-hidden">
              {group.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <button
                    key={itemIndex}
                    onClick={() => item.path !== '#' && navigate(item.path)}
                    className="w-full flex items-center justify-between p-4 hover:bg-[#2A2A2A] transition-colors border-b border-[#2A2A2A] last:border-b-0"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#A0A0A0]" />
                      <span className="text-[#A0A0A0] text-base">{item.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#A0A0A0]" />
                  </button>
                );
              })}
            </Card>
          </div>
        ))}
      </div>
      
      {/* App Info */}
      <div className="mt-6">
        <h3 className="text-xs font-bold text-[#A0A0A0] mb-3 px-2">
          App Information
        </h3>
        <Card>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#A0A0A0]">Version</span>
              <span>1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A0A0A0]">Build</span>
              <span>2024.12.18</span>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Logout Button */}
      <div className="flex justify-end mt-8">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 text-[#FAFF04] text-sm"
        >
          <span>Log out</span>
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default SettingsScreen;