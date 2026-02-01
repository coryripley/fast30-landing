import React from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight } from 'lucide-react';
import Button from '../components/Button';

const OnboardingScreen1: React.FC = () => {
  const navigate = useNavigate();
  
  const handleNext = () => {
    navigate('/onboarding-2');
  };
  
  const handleSkip = () => {
    navigate('/sign-up');
  };
  
  return (
    <div className="min-h-screen bg-[#0A0A0A] px-6 py-12 flex flex-col">
      {/* Skip Button */}
      <div className="flex justify-end mb-8">
        <button 
          onClick={handleSkip}
          className="text-[#A0A0A0] text-sm hover:text-white transition-colors"
        >
          Skip
        </button>
      </div>
      
      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        {/* Set Progression Visualization - Grouped with Gray Box */}
        <div className="mb-8 w-full max-w-sm">
          <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-lg p-6">
            {/* 30-Day Progression Chart */}
            <div className="relative h-32">
              <svg className="w-full h-full" viewBox="0 0 300 120" preserveAspectRatio="xMidYMid meet">
                {/* Middle baseline (30 days) */}
                <line 
                  x1="10" 
                  y1="60" 
                  x2="290" 
                  y2="60" 
                  stroke="#3A3A3A" 
                  strokeWidth="2"
                />
                
                {/* Rest day points on middle line (days 7, 14, 21, 28) */}
                {[
                  { day: 7, x: 70 },
                  { day: 14, x: 130 },
                  { day: 21, x: 190 },
                  { day: 28, x: 250 }
                ].map((rest, index) => (
                  <circle
                    key={`rest-${index}`}
                    cx={rest.x}
                    cy="60"
                    r="4"
                    fill="#6A6A6A"
                    style={{
                      animation: `fadeIn 0.5s ease-out ${index * 0.2 + 0.5}s both`
                    }}
                  />
                ))}
                
                {/* Workout progression line (up and down) */}
                <path
                  d="M 10,30 L 30,90 L 50,40 L 70,20 L 90,80 L 110,100 L 130,50 L 150,35 L 170,70 L 190,90 L 210,25 L 230,45 L 250,55 L 270,40 L 290,50"
                  stroke="#FAFF04"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    strokeDasharray: 400,
                    strokeDashoffset: 400,
                    animation: 'drawLine 2s ease-out 0.3s forwards'
                  }}
                />
                
                {/* Workout day points on progression line */}
                {[
                  { x: 10, y: 30 },
                  { x: 30, y: 90 },
                  { x: 50, y: 40 },
                  { x: 70, y: 20 },
                  { x: 90, y: 80 },
                  { x: 110, y: 100 },
                  { x: 130, y: 50 },
                  { x: 150, y: 35 },
                  { x: 170, y: 70 },
                  { x: 190, y: 90 },
                  { x: 210, y: 25 },
                  { x: 230, y: 45 },
                  { x: 250, y: 55 },
                  { x: 270, y: 40 },
                  { x: 290, y: 50 }
                ].map((point, index) => (
                  <circle
                    key={`workout-${index}`}
                    cx={point.x}
                    cy={point.y}
                    r="4"
                    fill="#FAFF04"
                    style={{
                      animation: `scaleIn 0.4s ease-out ${index * 0.15 + 0.5}s both`
                    }}
                  />
                ))}
              </svg>
            </div>
            
            {/* Labels */}
            <div className="mt-4 flex justify-between px-2 text-xs text-[#A0A0A0]">
              <span>Day 1</span>
              <span>Day 30</span>
            </div>
            
            {/* Legend */}
            <div className="mt-4 flex items-center justify-center gap-6 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FAFF04]"></div>
                <span className="text-[#A0A0A0]">Workout</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#6A6A6A]"></div>
                <span className="text-[#A0A0A0]">Rest</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Headline */}
        <h1 
          className="text-[32px] leading-[1.1] mb-6" 
          style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
        >
          Science-Backed<br />
          Progressive<br />
          Training
        </h1>
        
        {/* Description */}
        <p className="text-base text-[#A0A0A0] leading-relaxed max-w-md mb-4">
          Our proven 5-set system gradually increases volume over 30 days, building strength without burnout.
        </p>
        
        <p className="text-base text-[#A0A0A0] leading-relaxed max-w-md">
          Each workout is designed to push you forward safely.
        </p>
      </div>
      
      {/* Bottom Navigation */}
      <div className="pt-8">
        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-2 h-2 rounded-full bg-[#FAFF04]" />
          <div className="w-2 h-2 rounded-full bg-[#2A2A2A]" />
        </div>
        
        {/* Next Button */}
        <Button 
          variant="primary" 
          onClick={handleNext}
          className="w-full flex items-center justify-center gap-3"
        >
          Next
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
      
      <style>{`
        @keyframes growLine {
          from {
            width: 0%;
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes scaleIn {
          from {
            transform: scale(0);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @keyframes drawLine {
          to {
            strokeDashoffset: 0;
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default OnboardingScreen1;