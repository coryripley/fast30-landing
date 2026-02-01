import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import Card from './Card';

interface LegalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'terms' | 'privacy' | 'legal-disclaimer';
}

const LegalDrawer: React.FC<LegalDrawerProps> = ({ isOpen, onClose, type }) => {
  // Prevent scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const content = type === 'terms' ? (
    <>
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

      <div className="text-center text-[#4A4A4A] text-xs mb-6">
        Last updated: December 18, 2024
      </div>
    </>
  ) : type === 'privacy' ? (
    <>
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
          You have the right to access, update, or delete your personal information at any time. You can do this through your account settings or by contacting us directly at hello@fast30apps.com.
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
          If you have any questions about this Privacy Policy, please contact us at hello@fast30apps.com.
        </p>
      </Card>

      <div className="text-center text-[#4A4A4A] text-xs mb-6">
        Last updated: December 18, 2024
      </div>
    </>
  ) : (
    <>
      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Legal Disclaimer</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          The information provided by FAST30™ is for general informational purposes only. All fitness programs and exercises are provided "as is" without warranty of any kind. Your use of FAST30™ is at your sole risk.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Medical Disclaimer</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          FAST30™ is not intended as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider before beginning any fitness program, especially if you have any pre-existing medical conditions or injuries.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Limitation of Liability</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          FAST30™ and its creators shall not be liable for any direct, indirect, incidental, special, consequential, or exemplary damages, including but not limited to injuries, damages for loss of profits, goodwill, use, data, or other intangible losses resulting from your use of the app or any fitness programs provided.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Assumption of Risk</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          By using FAST30™, you acknowledge that physical exercise involves inherent risks including but not limited to muscle strains, sprains, fractures, and in rare cases, more serious injuries. You voluntarily assume all risks associated with participation in any fitness program offered through this app.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Indemnification</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          You agree to indemnify and hold harmless FAST30™, its creators, affiliates, and partners from any claims, damages, losses, liabilities, and expenses arising from your use of the app or participation in any fitness programs.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Governing Law</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          This disclaimer shall be governed by and construed in accordance with applicable laws. Any disputes arising from this disclaimer shall be resolved in the appropriate jurisdiction.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Contact Information</h2>
        <p className="text-[#A0A0A0] leading-relaxed">
          If you have any questions about this Legal Disclaimer, please contact us at hello@fast30apps.com.
        </p>
      </Card>

      <div className="text-center text-[#4A4A4A] text-xs mb-6">
        Last updated: December 18, 2024
      </div>
    </>
  );

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 z-40 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#0A0A0A] shadow-xl transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-[#0A0A0A] z-10 px-5 pt-12 pb-4 border-b border-[#1A1A1A]">
          <div className="flex items-start justify-between mb-4 mt-16">
            <h1
              className="text-[28px] leading-[1.1] flex-1"
              style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
            >
              FAST30™ —<br />
              {type === 'terms' ? 'Terms of Service' : type === 'privacy' ? 'Privacy Policy' : 'Legal Disclaimer'}
            </h1>
            
            <button
              onClick={onClose}
              className="p-2 -mt-2 -mr-2 hover:bg-[#1A1A1A] rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto h-[calc(100%-120px)] px-5 pt-3 pb-6">
          {content}
        </div>
      </div>
    </>
  );
};

export default LegalDrawer;