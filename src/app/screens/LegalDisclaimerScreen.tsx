import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu } from 'lucide-react';
import HamburgerMenu from '../components/HamburgerMenu';
import Card from '../components/Card';

const LegalDisclaimerScreen: React.FC = () => {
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
        Legal Disclaimer
      </h1>

      {/* Content */}
      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Health and Medical Disclaimer</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          The information provided by FAST30™ ("we," "us," or "our") is for general informational purposes only. All information in the app is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information in the app.
        </p>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          The FAST30™ app and all content are provided for informational and educational purposes only and are not intended as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Exercise Safety</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          Before starting any new exercise program, including the programs offered through FAST30™, you should consult with your physician or other health care professional to determine if it is right for you.
        </p>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          Do not start this fitness program if your physician or health care provider advises against it. If you experience faintness, dizziness, pain, or shortness of breath at any time while exercising, you should stop immediately.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Assumption of Risk</h2>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          You acknowledge that you are participating in the activities offered by FAST30™ at your own risk. FAST30™ is not responsible for any injuries or damages you may sustain that result from your use of, or inability to use, the content provided.
        </p>
        <p className="text-[#A0A0A0] mb-4 leading-relaxed">
          By using this app, you agree to assume full responsibility for any and all injuries or damages that you may sustain from participating in the exercise programs.
        </p>
      </Card>

      <Card className="p-6 mb-6">
        <h2 className="text-[#FAFF04] font-bold mb-1 text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>Results Disclaimer</h2>
        <p className="text-[#A0A0A0] leading-relaxed">
          Individual results may vary. The testimonials and examples used are exceptional results and don't apply to the average person. They are not intended to guarantee that anyone will achieve the same or similar results.
        </p>
      </Card>

      {/* Bottom Disclaimer Section */}
      <div className="mt-8 mb-8">
        <Card className="p-6 mb-4 bg-[#4A4A4A]">
          <p className="text-[#A0A0A0] mb-4 leading-relaxed">
            FAST30™ fitness app programs are for{' '}
            <span className="font-bold text-white">informational and motivational purposes only.</span>
          </p>
          <p className="text-[#A0A0A0] mb-4 leading-relaxed">
            Always consult your physician or healthcare provider before beginning any fitness program, especially if you have pre-existing health conditions.
          </p>
          <p className="text-[#A0A0A0] mb-4 leading-relaxed">
            FAST30™ is not responsible for injuries, health complications, or adverse effects resulting from use of any app in our program series.
          </p>
          <p className="text-[#A0A0A0] leading-relaxed">
            Need help with something not listed here? Contact us at{' '}
            <a href="mailto:hello@fast30apps.com" className="text-[#FAFF04]">
              hello@fast30apps.com
            </a>
          </p>
        </Card>

        <div className="text-center text-[#4A4A4A] text-xs mb-4">
          Last updated: December 18, 2024
        </div>

        <div className="text-center mb-4">
          <p className="text-[#A0A0A0] text-sm">
            By clicking accept you agree to our Legal Disclaimer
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

export default LegalDisclaimerScreen;