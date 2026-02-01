import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu, Mail, MessageCircle, Phone, Plus, Minus } from 'lucide-react';
import HamburgerMenu from '../components/HamburgerMenu';
import Card from '../components/Card';

const HelpSupportScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const supportOptions = [
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Get help via email within 24 hours',
      action: 'hello@fast30apps.com',
    },
  ];

  const troubleshootingItems = [
    {
      question: "The app isn't saving my progress. What should I do?",
      answer: "Close the app completely and reopen it. If the issue continues, restart your phone. If it still doesn't save, email us at hello@fast30apps.com and include your device model and iOS version."
    },
    {
      question: "I switched phones. Can I transfer my progress?",
      answer: "If you restore your new iPhone from your previous device backup, your FAST30™ data should carry over. If it doesn't, email hello@fast30apps.com and we'll help."
    },
    {
      question: "The app crashes or freezes. What should I do?",
      answer: "Restart your phone and try again. If it continues, reinstall the app. If the problem persists, email hello@fast30apps.com and tell us what happened right before the crash."
    },
    {
      question: "How do I contact support?",
      answer: "Email us anytime: hello@fast30apps.com. We typically reply within 24 hours on business days."
    }
  ];

  const toggleExpand = (index: number) => {
    if (expandedItems.includes(index)) {
      setExpandedItems(expandedItems.filter(item => item !== index));
    } else {
      setExpandedItems([...expandedItems, index]);
    }
  };

  const renderTextWithEmailLinks = (text: string) => {
    const emailRegex = /(hello@fast30apps\.com)/g;
    const parts = text.split(emailRegex);
    
    return parts.map((part, index) => {
      if (part === 'hello@fast30apps.com') {
        return (
          <a 
            key={index}
            href="mailto:hello@fast30apps.com"
            className="text-[#FAFF04] hover:underline"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div></div> {/* Spacer */}
        
        <button onClick={() => setIsMenuOpen(true)} className="p-0">
          <Menu className="w-6 h-6 text-white" />
        </button>
      </div>
      
      {/* Title */}
      <h1 
        className="text-[32px] leading-[1.1] mb-6" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        FAST30™ —<br />Push-Ups<br />Help & Support
      </h1>

      {/* Description */}
      <p className="text-[#A0A0A0] mb-8">
        We're here to help. Find answers to common issues below.
      </p>

      {/* Quick Troubleshooting - No Title */}
      <div className="space-y-3 mb-8">
        {troubleshootingItems.map((item, index) => {
          const isExpanded = expandedItems.includes(index);
          return (
            <div key={index}>
              <button
                onClick={() => toggleExpand(index)}
                className="w-full px-5 py-4 bg-[#1A1A1A] hover:bg-[#2A2A2A] rounded-xl transition-colors flex items-start justify-between gap-3"
              >
                <span className="text-[#A0A0A0] text-left flex-1">
                  {index + 1}. {item.question}
                </span>
                {isExpanded ? (
                  <Minus className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                ) : (
                  <Plus className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                )}
              </button>
              {isExpanded && (
                <div className="mt-2 px-5 py-4 bg-[#2A2A2A] rounded-xl">
                  <p className="text-[#A0A0A0] leading-relaxed">
                    {renderTextWithEmailLinks(item.answer)}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Support Options */}
      <div className="space-y-4 mb-8">
        {supportOptions.map((option, index) => {
          const Icon = option.icon;
          return (
            <Card key={index} className="p-5">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-[#FAFF04] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-black" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>{option.title}</h3>
                  <p className="text-[#A0A0A0] text-sm mb-2">{option.description}</p>
                  <p className="text-[#FAFF04] text-sm font-bold">{option.action}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default HelpSupportScreen;