import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Menu, Play, Sparkle, X, Plus, Minus, Wind, RotateCcw, Calendar, ClipboardList, Headphones } from 'lucide-react';
import HamburgerMenu from '../components/HamburgerMenu';
import videoImage from '@/assets/564cf8e4158fbaf876acdccad930b9b1f9eea986.png';
import { APP_CONFIG } from '@/config/app-config';

const HowToScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<number[]>([]);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [showWarmUpModal, setShowWarmUpModal] = useState(false);
  const [expandedExercise, setExpandedExercise] = useState<number | null>(null);

  const warmUpExercises = [
    {
      name: 'Arm Circles & Arm Swings',
      description: 'Start with small circles forward and backward, gradually increasing size. Then do gentle swings across the chest to open the shoulders.',
      reps: '10–15 reps each way'
    },
    {
      name: 'Shoulder Rolls',
      description: 'Roll shoulders up, back, and down in smooth circles to loosen the upper back and traps.',
      reps: '10 reps back, 10 reps forward'
    },
    {
      name: 'Wrist Circles & Stretches',
      description: 'Rotate wrists slowly both directions. Then gently stretch by pulling fingers back and down, staying comfortable.',
      reps: '15–30 seconds each'
    },
    {
      name: 'T-Spine Rotations (All Fours)',
      description: 'On hands and knees, rotate one arm under your body, then open toward the ceiling. Move slowly and keep hips stable.',
      reps: '6–8 reps per side'
    },
    {
      name: 'Scapular Push-Ups (Plank Position)',
      description: 'In a high plank, keep arms straight and let your chest sink slightly between your shoulders, then push the floor away to spread your shoulder blades.',
      reps: '10–15 reps'
    }
  ];

  const toggleExercise = (index: number) => {
    setExpandedExercise(expandedExercise === index ? null : index);
  };

  const sections = [
    {
      icon: Play,
      title: 'Focus On Form (Video)',
      content: 'Strong push-ups start with alignment: a straight line from head to heels, hands slightly wider than shoulders, core tight, glutes engaged. Lower with control and press up without letting your hips sag or pike.',
    },
    {
      icon: Sparkle,
      title: 'Be Sure To Warm Up',
      content: 'A short warm-up prepares your shoulders, wrists, and upper back. Use Warm-Up Exercises below.',
      hasWarmUpLink: true,
    },
    {
      icon: Wind,
      title: 'Breathing Correctly',
      content: 'Inhale as you lower. Exhale as you press up. Steady breathing helps you stay controlled and stable.',
    },
    {
      icon: RotateCcw,
      title: 'Stay Consistent',
      content: 'Progress comes from showing up. Even when motivation is low, doing the work (even scaled) builds momentum over time.',
    },
    {
      icon: Calendar,
      title: 'Use Rest Days Wisely',
      content: 'Recovery builds strength. Use rest days for walking and mobility, and avoid heavy upper-body volume if you\'re very sore.',
    },
    {
      icon: ClipboardList,
      title: 'Stay Hydrated & Eat Well',
      content: 'Hydration supports performance. Balanced meals and adequate protein support recovery and results.',
    },
    {
      icon: Headphones,
      title: 'Listen To Your Body',
      content: 'Muscle fatigue is normal. Sharp pain is not. Stop, adjust form, or scale the variation as needed.',
    },
  ];

  const toggleSection = (index: number) => {
    setExpandedSections(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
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
        className="text-[32px] leading-[1.1] mb-8" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        FAST30™ —<br />How To:<br />{APP_CONFIG.displayName}
      </h1>

      {/* Accordion Sections */}
      <div className="space-y-4">
        {sections.map((section, index) => {
          const Icon = section.icon;
          const isExpanded = expandedSections.includes(index);
          
          return (
            <div key={index}>
              <button
                onClick={() => toggleSection(index)}
                className="w-full flex items-center gap-4 px-5 py-4 bg-[#1A1A1A] hover:bg-[#2A2A2A] rounded-xl transition-all"
              >
                <Icon className="w-6 h-6 text-[#A0A0A0] flex-shrink-0" />
                <span className="flex-1 text-left text-[#A0A0A0]">{section.title}</span>
                {isExpanded ? (
                  <Minus className="w-5 h-5 text-[#A0A0A0] flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-[#A0A0A0] flex-shrink-0" />
                )}
              </button>
              
              {isExpanded && (
                <div className="mt-2 px-5 py-4 bg-[#2A2A2A] rounded-xl">
                  <p className="text-[#A0A0A0] leading-relaxed">
                    {section.content}
                  </p>
                  {index === 0 && (
                    <button
                      onClick={() => setIsVideoModalOpen(true)}
                      className="mt-4 text-[#FAFF04] hover:underline flex items-center gap-2"
                    >
                      <Play className="w-4 h-4" />
                      Watch Video
                    </button>
                  )}
                  {section.hasWarmUpLink && (
                    <button
                      onClick={() => setShowWarmUpModal(true)}
                      className="mt-4 text-[#FAFF04] hover:underline flex items-center gap-2"
                    >
                      <Sparkle className="w-4 h-4" />
                      Warm-Up Exercises
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-5"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div 
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsVideoModalOpen(false)}
              className="absolute -top-12 right-0 text-white hover:text-[#FAFF04] transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Video Player */}
            <div className="relative bg-black rounded-xl overflow-hidden">
              <img 
                src={videoImage} 
                alt="Push-up form demonstration"
                className="w-full h-auto"
              />
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-[#FAFF04] flex items-center justify-center hover:bg-[#FAFF04]/90 transition-colors">
                  <Play className="w-10 h-10 text-black ml-1" fill="currentColor" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Warm-Up Modal */}
      {showWarmUpModal && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-5"
          onClick={() => setShowWarmUpModal(false)}
        >
          <div 
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowWarmUpModal(false)}
              className="absolute -top-12 right-0 text-white hover:text-[#FAFF04] transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Warm-Up Exercises */}
            <div className="bg-[#2A2A2A] rounded-xl p-5">
              <h2 className="text-[#FAFF04] text-[24px] leading-[1.1] mb-4" style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}>
                Warm-Up Exercises
              </h2>
              <div className="space-y-4">
                {warmUpExercises.map((exercise, index) => {
                  const isExpanded = expandedExercise === index;
                  
                  return (
                    <div key={index}>
                      <button
                        onClick={() => toggleExercise(index)}
                        className="w-full flex items-center gap-4 px-5 py-4 bg-[#1A1A1A] hover:bg-[#2A2A2A] rounded-xl transition-all"
                      >
                        <Sparkle className="w-6 h-6 text-[#A0A0A0] flex-shrink-0" />
                        <span className="flex-1 text-left text-[#A0A0A0]">{exercise.name}</span>
                        {isExpanded ? (
                          <Minus className="w-5 h-5 text-[#A0A0A0] flex-shrink-0" />
                        ) : (
                          <Plus className="w-5 h-5 text-[#A0A0A0] flex-shrink-0" />
                        )}
                      </button>
                      
                      {isExpanded && (
                        <div className="mt-2 px-5 py-4 bg-[#2A2A2A] rounded-xl">
                          <p className="text-[#A0A0A0] leading-relaxed">
                            {exercise.description}
                          </p>
                          <p className="text-[#A0A0A0] leading-relaxed mt-2">
                            {exercise.reps}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HowToScreen;