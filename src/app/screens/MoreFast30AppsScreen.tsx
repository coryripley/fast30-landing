import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu, Flag, Globe, ArrowRight, X } from 'lucide-react';
import fast30Logo from '@/assets/d318c619d29e746d3960b3320bbad581f4a5b50f.png';
import HamburgerMenu from '../components/HamburgerMenu';

interface AppItem {
  id: string;
  name: string;
  icon: 'flag' | 'globe';
}

const MoreFast30AppsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showComingSoonModal, setShowComingSoonModal] = useState(false);
  const [selectedApp, setSelectedApp] = useState<string>('');

  const apps: AppItem[] = [
    { id: '1', name: '100 Push-Ups in 30 Days', icon: 'flag' },
    { id: '2', name: '200 Sit-Ups in 30 Days', icon: 'globe' },
    { id: '3', name: '50 Pull-Ups in 30 Days', icon: 'globe' },
    { id: '4', name: 'Meditation in 30 Days', icon: 'globe' },
    { id: '5', name: '200 Squats in 30 Days', icon: 'globe' },
    { id: '6', name: '100 Burpees in 30 Days', icon: 'globe' },
    { id: '7', name: '5min Planks in 30 Days', icon: 'globe' },
    { id: '8', name: '3min Wall Sit in 30 Days', icon: 'globe' },
    { id: '9', name: 'Toe Touches in 30 Days', icon: 'globe' },
    { id: '10', name: 'Jumping Rope in 30 Days', icon: 'globe' },
    { id: '11', name: 'Flexibility in 30 Days', icon: 'globe' },
    { id: '12', name: '20,000 Steps in 30 Days', icon: 'globe' },
    { id: '13', name: 'Full Body Fix in 30 Days', icon: 'globe' },
    { id: '14', name: 'The Body 500 in 30 Days', icon: 'globe' },
    { id: '15', name: 'The Daily 50 in 30 Days', icon: 'globe' },
    { id: '16', name: '7min Workout in 30 Days', icon: 'globe' },
  ];

  const handleAppClick = (appId: string, appName: string) => {
    // Don't show modal for current app (100 Push-ups)
    if (appId === '1') return;
    
    setSelectedApp(appName);
    setShowComingSoonModal(true);
  };

  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
        <button onClick={() => setIsMenuOpen(true)} className="p-0">
          <Menu className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Logo */}
      <div className="mb-6">
        <img src={fast30Logo} alt="FAST30 +30 DAY APPS" className="h-[70px]" />
      </div>

      {/* Tagline */}
      <h1 
        className="text-white text-[20px] leading-tight mb-2 pl-5"
        style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontStyle: 'italic' }}
      >
        Fast Fitness-focused Programs<br />
        designed to change your life™
      </h1>

      {/* Subtitle */}
      <p className="text-[#A0A0A0] text-sm mb-6 pl-5" style={{ fontFamily: "'Inter', sans-serif" }}>
        Reach your goals in just 30 days. <span className="text-[#FAFF04]">Start now!</span>
      </p>

      {/* Apps List */}
      <div className="space-y-3">
        {apps.map((app) => (
          <button
            key={app.id}
            onClick={() => handleAppClick(app.id, app.name)}
            className={`w-full bg-[#FAFF04] rounded-[20px] px-5 py-4 flex items-center gap-3 ${app.id === '1' ? '' : 'transition-transform active:scale-95'}`}
          >
            {app.icon === 'flag' ? (
              <Flag className="w-5 h-5 text-black flex-shrink-0" />
            ) : (
              <Globe className="w-5 h-5 text-black flex-shrink-0" />
            )}
            <span 
              className="text-black flex-1 text-left font-medium"
            >
              {app.name}
            </span>
            {app.id !== '1' && <ArrowRight className="w-5 h-5 text-black flex-shrink-0" />}
          </button>
        ))}
      </div>
      
      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Coming Soon Modal */}
      {showComingSoonModal && (
        <div 
          className="fixed inset-0 bg-black/90 flex items-center justify-center p-6 z-50"
          onClick={() => setShowComingSoonModal(false)}
        >
          <div 
            className="relative bg-[#1A1A1A] rounded-3xl p-8 max-w-4xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowComingSoonModal(false)}
              className="absolute -top-12 right-0 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <X className="w-6 h-6 text-black" />
            </button>

            {/* Content */}
            <div className="text-center">
              <h2 
                className="text-[#FAFF04] text-2xl mb-4"
                style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
              >
                Coming Soon!
              </h2>
              
              <p className="text-white text-lg mb-6">
                {selectedApp}
              </p>
              
              <p className="text-[#A0A0A0] mb-6 leading-relaxed">
                This app is currently in development and will be launching soon. 
                Sign up to be notified when it becomes available!
              </p>
              
              <div className="bg-[#0A0A0A] rounded-2xl p-6 mb-6">
                <p className="text-white mb-2">
                  Get notified at launch:
                </p>
                <a 
                  href="mailto:hello@fast30apps.com?subject=Notify me about new FAST30 Apps"
                  className="text-[#FAFF04] hover:underline font-medium"
                >
                  hello@fast30apps.com
                </a>
              </div>
              
              <button
                onClick={() => setShowComingSoonModal(false)}
                className="bg-[#FAFF04] text-black px-8 py-3 rounded-full font-medium hover:bg-[#e5eb04] transition-colors"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoreFast30AppsScreen;