import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Sparkles, List, Bell, HelpCircle, Star, MessageSquare, FileText, Shield, ScrollText, Smartphone, BookOpen } from 'lucide-react';
import { APP_CONFIG } from '@/config/app-config';

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Sparkles, label: `How To: ${APP_CONFIG.displayName}`, path: '/how-to', bgColor: 'bg-[#3A2A2A]' },
    { icon: List, label: 'Frequently Asked Questions (FAQ)', path: '/faq', bgColor: 'bg-[#4A4A4A]' },
    { icon: Bell, label: 'Notifications & Reminders', path: '/notifications', bgColor: 'bg-[#3A2A2A]' },
    { icon: BookOpen, label: 'My Journal', path: '/journal', bgColor: 'bg-[#4A4A4A]' },
    { icon: HelpCircle, label: 'Help & Support', path: '/help-support', bgColor: 'bg-[#3A2A2A]' },
    { icon: Star, label: 'Rate Us', path: '/rate-us', bgColor: 'bg-[#4A4A4A]' },
    { icon: MessageSquare, label: 'Feedback', path: '/send-feedback', bgColor: 'bg-[#3A2A2A]' },
    { icon: FileText, label: 'Legal Disclaimer', path: '/legal-disclaimer', bgColor: 'bg-[#4A4A4A]' },
    { icon: Shield, label: 'Privacy Policy', path: '/privacy-policy', bgColor: 'bg-[#3A2A2A]' },
    { icon: ScrollText, label: 'Terms of Service', path: '/terms-of-service', bgColor: 'bg-[#4A4A4A]' },
    { icon: Smartphone, label: 'More FAST30™ Apps', path: '/more-fast30-apps', bgColor: 'bg-[#3A2A2A]' },
  ];

  const handleItemClick = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-[85%] max-w-md bg-[#4A4A4A] z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-[#4A4A4A] px-6 py-8 flex items-center justify-between">
          <h2 
            className="text-white text-[20px] leading-tight"
            style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
          >
            FAST30™ —<br />+30 Day Apps
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="overflow-y-auto h-[calc(100%-120px)]">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={() => handleItemClick(item.path)}
                className={`w-full flex items-center gap-4 px-6 py-5 ${item.bgColor} hover:brightness-110 transition-all`}
              >
                <Icon className="w-6 h-6 text-white/70 flex-shrink-0" />
                <span className="text-white/90 text-left">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default HamburgerMenu;