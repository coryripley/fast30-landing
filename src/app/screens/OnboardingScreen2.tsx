import React from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, TrendingUp, Flame, Award, Clock } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const OnboardingScreen2: React.FC = () => {
  const navigate = useNavigate();
  
  const handleStartDay1 = () => {
    navigate('/sign-up');
  };
  
  const handleBack = () => {
    navigate('/onboarding-1');
  };
  
  const handleSkip = () => {
    navigate('/sign-up');
  };
  
  return (
    <div className="min-h-screen bg-[#0A0A0A] px-6 py-12 flex flex-col">
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={handleBack}
          className="text-[#A0A0A0] text-sm hover:text-white transition-colors flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        <button 
          onClick={handleSkip}
          className="text-[#A0A0A0] text-sm hover:text-white transition-colors"
        >
          Skip
        </button>
      </div>
      
      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        {/* Mini Dashboard Preview - Grouped with Gray Box */}
        <div className="mb-[22px] w-full max-w-sm">
          <div className="bg-[#1A1A1A] border border-[#3A3A3A] rounded-lg p-4 space-y-3">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              <Card 
                variant="dark" 
                className="border border-[#2A2A2A]"
                style={{
                  animation: 'fadeInUp 0.6s ease-out 0.2s both'
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div 
                      className="text-2xl font-bold text-white mb-1"
                      style={{
                        animation: 'countUp 1s ease-out 0.5s both'
                      }}
                    >
                      847
                    </div>
                    <div className="text-xs text-[#A0A0A0]">Total pushups</div>
                  </div>
                  <TrendingUp 
                    className="w-5 h-5 text-[#FAFF04]"
                    style={{
                      animation: 'scaleRotate 0.5s ease-out 0.8s both'
                    }}
                  />
                </div>
              </Card>
              
              <Card 
                variant="dark" 
                className="border border-[#2A2A2A]"
                style={{
                  animation: 'fadeInUp 0.6s ease-out 0.4s both'
                }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div 
                      className="text-2xl font-bold text-white mb-1"
                      style={{
                        animation: 'countUp 1s ease-out 0.7s both'
                      }}
                    >
                      2,541
                    </div>
                    <div className="text-xs text-[#A0A0A0]">Calories burned</div>
                  </div>
                  <Flame 
                    className="w-5 h-5 text-[#FAFF04]"
                    style={{
                      animation: 'flicker 0.8s ease-out 1s both'
                    }}
                  />
                </div>
              </Card>
            </div>
            
            {/* Streak Card */}
            <Card 
              className="bg-gradient-to-br from-[#FAFF04] to-[#D4DD04]"
              style={{
                animation: 'fadeInUp 0.6s ease-out 0.6s both, glow 1.5s ease-out 1.2s both'
              }}
            >
              <div className="flex items-center justify-between text-black">
                <div>
                  <div 
                    className="text-3xl font-bold mb-1"
                    style={{
                      animation: 'countUp 1s ease-out 0.9s both'
                    }}
                  >
                    7 days
                  </div>
                  <div className="text-sm opacity-80">Current streak</div>
                </div>
                <Award 
                  className="w-8 h-8"
                  style={{
                    animation: 'bounce 0.6s ease-out 1.2s both'
                  }}
                />
              </div>
            </Card>
          </div>
        </div>
        
        {/* Headline */}
        <h1 
          className="text-[32px] leading-[1.1] mb-4 text-center" 
          style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
        >
          Track Your Progress
        </h1>
        
        {/* Description */}
        <p className="text-base text-[#A0A0A0] leading-relaxed max-w-md mb-4">
          Real-time stats, streak tracking, and achievements keep you motivated. Watch yourself transform from 0 toward your goal of 100 pushups.
        </p>
        
        {/* Key Features */}
        <div className="space-y-2 max-w-md -mt-[5px]">
          <div className="flex items-center gap-4 text-[#A0A0A0]">
            <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-[#FAFF04]" />
            </div>
            <span className="text-sm">Workout Plans Tailored To Your Level</span>
          </div>
          
          <div className="flex items-center gap-4 text-[#A0A0A0]">
            <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-[#FAFF04]" />
            </div>
            <span className="text-sm">5-Minute Warm-Ups & Rest Timers</span>
          </div>
          
          <div className="flex items-center gap-4 text-[#A0A0A0]">
            <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center flex-shrink-0">
              <Award className="w-5 h-5 text-[#FAFF04]" />
            </div>
            <span className="text-sm">Unlock Achievements As You Progress</span>
          </div>
        </div>
      </div>
      
      {/* Bottom Navigation */}
      <div className="pt-[37px]">
        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-2 h-2 rounded-full bg-[#2A2A2A]" />
          <div className="w-2 h-2 rounded-full bg-[#FAFF04]" />
        </div>
        
        {/* CTA Button */}
        <Button 
          variant="primary" 
          onClick={handleStartDay1}
          className="w-full"
        >
          Start Day 1
        </Button>
      </div>
      
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes countUp {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes scaleRotate {
          from {
            opacity: 0;
            transform: scale(0) rotate(-180deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
        
        @keyframes flicker {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          25% {
            opacity: 0.7;
            transform: scale(1.1);
          }
          50% {
            opacity: 1;
            transform: scale(0.9);
          }
          75% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }
        
        @keyframes glow {
          from {
            box-shadow: 0 0 0 rgba(250, 255, 4, 0);
          }
          to {
            box-shadow: 0 0 20px rgba(250, 255, 4, 0.3);
          }
        }
        
        @keyframes bounce {
          0% {
            opacity: 0;
            transform: scale(0) translateY(0);
          }
          50% {
            transform: scale(1.2) translateY(-5px);
          }
          70% {
            transform: scale(0.9) translateY(2px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default OnboardingScreen2;