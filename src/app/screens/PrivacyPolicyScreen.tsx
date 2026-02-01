import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu } from 'lucide-react';
import HamburgerMenu from '../components/HamburgerMenu';
import Card from '../components/Card';

const PrivacyPolicyScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
      
      {/* Title */}
      <h1 
        className="text-[32px] leading-[1.1] mb-6" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        FAST30™ —<br />
        Privacy Policy
      </h1>

      {/* Content */}
      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Information We Collect</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          FAST30™ collects information that you provide directly to us when you create an account, update your profile, or use our services. This may include your name, email address, physical measurements, fitness goals, and workout progress data.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>How We Use Your Information</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          We use the information we collect to provide, maintain, and improve our services, including to:
        </p>
        <ul className="text-[#A0A0A0] space-y-2 ml-4">
          <li>• Personalize your workout experience</li>
          <li>• Track your progress and achievements</li>
          <li>• Send you notifications and reminders</li>
          <li>• Respond to your comments and questions</li>
          <li>• Analyze usage patterns to improve our app</li>
        </ul>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Data Storage and Security</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. Your data is stored securely and encrypted both in transit and at rest.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Your Rights</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          You have the right to access, update, or delete your personal information at any time. You can do this through your account settings or by contacting us directly at <a href="mailto:hello@fast30apps.com" className="text-[#FAFF04] hover:underline">hello@fast30apps.com</a>.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Third-Party Services</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          FAST30™ may contain links to third-party websites or services that are not owned or controlled by us. We are not responsible for the privacy practices of these third parties.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Contact Us</h2>
        <p className="text-[#A0A0A0] leading-relaxed">
          If you have any questions about this Privacy Policy, please contact us at <a href="mailto:hello@fast30apps.com" className="text-[#FAFF04] hover:underline">hello@fast30apps.com</a>.
        </p>
      </Card>

      {/* Bottom Disclaimer Section */}
      <div className="mt-8 mb-8">
        <div className="text-center text-[#4A4A4A] text-xs mb-4">
          Last updated: December 18, 2024
        </div>

        <div className="text-center mb-4">
          <p className="text-[#A0A0A0] text-sm">
            By clicking accept you agree to our Privacy Policy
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

export default PrivacyPolicyScreen;