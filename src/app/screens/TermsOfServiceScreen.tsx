import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu } from 'lucide-react';
import HamburgerMenu from '../components/HamburgerMenu';
import Card from '../components/Card';

const TermsOfServiceScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
        FAST30™ —<br />
        Terms of Service
      </h1>

      {/* Content */}
      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Acceptance of Terms</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          By accessing and using FAST30™, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Use License</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          FAST30™ grants you a personal, non-transferable, non-exclusive license to use the app on your devices in accordance with the terms of this agreement. You may not:
        </p>
        <ul className="text-[#A0A0A0] space-y-2 ml-4">
          <li>• Modify or copy the app materials</li>
          <li>• Use the materials for commercial purposes</li>
          <li>• Attempt to reverse engineer any software in the app</li>
          <li>• Remove any copyright or proprietary notations</li>
          <li>• Transfer the materials to another person</li>
        </ul>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>User Accounts</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for safeguarding the password and for all activities that occur under your account.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Health and Safety</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          FAST30™ provides fitness programs and information. It is not a substitute for professional medical advice. You should consult with a healthcare professional before beginning any fitness program. You assume all risks associated with the use of this app.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Limitation of Liability</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          In no event shall FAST30™ or its suppliers be liable for any damages arising out of the use or inability to use the materials in this app, even if FAST30™ or an authorized representative has been notified of the possibility of such damage.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Modifications</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          FAST30™ may revise these terms of service at any time without notice. By using this app, you agree to be bound by the current version of these terms of service.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Contact Information</h2>
        <p className="text-[#A0A0A0] leading-relaxed">
          If you have any questions about these Terms of Service, please contact us at hello@fast30apps.com.
        </p>
      </Card>

      {/* Bottom Section */}
      <div className="mt-8 mb-8">
        <div className="text-center text-[#4A4A4A] text-xs mb-4">
          Last updated: December 18, 2024
        </div>

        <div className="text-center mb-4">
          <p className="text-[#A0A0A0] text-sm">
            By clicking accept you agree to our Terms of Service
          </p>
          <button 
            onClick={() => navigate('/settings')}
            className="text-[#FAFF04] text-sm underline"
          >
            Settings
          </button>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex-1 py-4 rounded-lg bg-[#4A4A4A] text-white font-bold"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Reject All
          </button>
          <button
            onClick={() => navigate(-1)}
            className="flex-1 py-4 rounded-lg bg-[#FAFF04] text-black font-bold"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Accept All
          </button>
        </div>
      </div>

      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default TermsOfServiceScreen;