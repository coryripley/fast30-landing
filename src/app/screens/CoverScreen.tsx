import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import logoImage from '@/assets/e90c59f1588512e92c06bc63dcd8243bb84e783e.png';
import backgroundImage from '@/assets/3472809f5b32fc19d6c1c5ef23b33183627a3a02.png';
import { APP_CONFIG } from '@/config/app-config';

const CoverScreen: React.FC = () => {
  const navigate = useNavigate();
  
  const handleGetStarted = () => {
    navigate('/onboarding-1');
  };
  
  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0A0A0A]">
      <style>{`
        .cover-bg-image {
          background-image: url('${backgroundImage}');
          background-size: 150% auto;
          background-position: left -75px top 40px;
          background-repeat: no-repeat;
          opacity: 0.6;
        }
        
        @media (min-width: 768px) {
          .cover-bg-image {
            background-size: 125% auto;
            background-position: left -150px top -450px;
          }
        }
      `}</style>
      
      {/* Background Image */}
      <div className="absolute inset-0 cover-bg-image" />
      
      {/* Gradient Overlays - Top and Bottom */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-black via-black/80 to-transparent" />
        <div className="absolute left-0 right-0 h-64 bg-gradient-to-t from-black via-black/80 to-transparent" style={{ bottom: '0px' }} />
      </div>
      
      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col px-6 py-12">
        {/* Logo - Fixed Position */}
        <img 
          src={logoImage} 
          alt="FAST30 - 100 PUSH-UPS" 
          className="absolute top-[64px] left-[24px] h-[80px] w-auto z-20"
        />
        
        {/* Hero Content */}
        <div className="mt-auto pb-8">
          <div className="mb-8">
            <h1 
              className="text-[32px] leading-[1.1] mb-6" 
              style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
            >
              <span className="text-[#FAFF04]">100 {APP_CONFIG.displayName}.</span>
              <br />
              <span className="text-white">Achieve your</span>
              <br />
              <span className="text-white">strength goals</span>
              <br />
              <span className="text-white">in 30 days!</span>
            </h1>
            
            <p className="text-base text-[#A0A0A0] leading-relaxed max-w-md">
              Embark on a fitness journey to strengthen your body and mind, building both physical strength and mental resilience. Create your profile and begin your 30-day transformation!
            </p>
          </div>
          
          {/* CTA Button */}
          <div className="flex items-center justify-end gap-4 pt-2">
            <button
              onClick={handleGetStarted}
              className="flex items-center gap-3 group"
            >
              <span className="text-[#FAFF04] font-medium text-lg">Let's Start!</span>
              <div className="w-11 h-11 bg-[#FAFF04] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform animate-breathe">
                <ArrowRight className="w-6 h-6 text-black" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverScreen;