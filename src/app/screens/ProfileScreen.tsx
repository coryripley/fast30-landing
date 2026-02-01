import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, User, Heart, TrendingUp, Diamond, Smartphone, Camera, LogOut, Menu, Lock, BookOpen } from 'lucide-react';
import HamburgerMenu from '../components/HamburgerMenu';

const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = React.useState(localStorage.getItem('userName') || 'Shannon');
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

  // Update userName when component mounts or becomes visible
  React.useEffect(() => {
    const updateUserName = () => {
      const savedName = localStorage.getItem('userName');
      if (savedName) {
        setUserName(savedName);
      }
    };

    updateUserName();
    window.addEventListener('focus', updateUserName);
    window.addEventListener('storage', updateUserName);
    
    return () => {
      window.removeEventListener('focus', updateUserName);
      window.removeEventListener('storage', updateUserName);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
    navigate('/');
  };
  
  const menuItems = [
    { icon: User, label: 'Account Information', path: '/account-info' },
    { icon: Lock, label: 'Privacy & Security', path: '/privacy-security' },
    { icon: Heart, label: 'Physical Status', path: '/physical-status' },
    { icon: TrendingUp, label: 'Health Goals', path: '/health-goals' },
    { icon: Diamond, label: 'Achievements', path: '/achievements' },
    { icon: BookOpen, label: 'My Journal', path: '/journal' },
    { icon: Smartphone, label: 'More FAST30™ Apps', path: '/more-fast30-apps' },
  ];
  
  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
        <button onClick={() => setIsMenuOpen(true)} className="p-0">
          <Menu className="w-6 h-6 text-white" />
        </button>
      </div>
      
      {/* Title */}
      <div className="mb-[22px]">
        <h1 
          className="text-[32px] leading-[1.1]" 
          style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
        >
          Welcome Back<br />{userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase()}!
        </h1>
      </div>
      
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
      
      {/* Menu Items */}
      <div className="space-y-3 mb-8">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={() => {
                if (item.path === '/achievements') {
                  // Store the current page before navigating to achievements
                  sessionStorage.setItem('achievementsReturnPath', '/profile');
                }
                navigate(item.path);
              }}
              className="w-full bg-[#1A1A1A] hover:bg-[#2A2A2A] rounded-2xl px-6 py-5 flex items-center gap-4 transition-colors"
            >
              <Icon className="w-5 h-5 text-[#A0A0A0]" />
              <span className="text-[#A0A0A0] text-base">{item.label}</span>
            </button>
          );
        })}
      </div>
      
      {/* Log Out */}
      <div className="flex justify-end">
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

export default ProfileScreen;