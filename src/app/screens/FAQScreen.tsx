import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Menu, Plus, Minus, ChevronLeft } from 'lucide-react';
import HamburgerMenu from '../components/HamburgerMenu';
import { APP_CONFIG } from '@/config/app-config';

const FAQScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<number[]>([]);
  
  const faqs = [
    {
      question: 'Do I really need to follow the program every single day?',
      answer: 'Yes — consistency drives results. The program includes lighter days to support recovery. If you miss a day, repeat your last completed day and continue.',
    },
    {
      question: 'I currently can\'t do a single push-up. What should I do?',
      answer: 'Start with a simpler variation: wall push-ups, incline push-ups, or knee push-ups. Focus on clean form and controlled reps. Progress comes from consistency.',
    },
    {
      question: 'How long will it take to see results?',
      answer: 'Most people feel stronger within 1–2 weeks. Visible changes often show up after a few consistent weeks, depending on your starting point, sleep, and nutrition.',
    },
    {
      question: 'Can I combine this push-up program with other workouts?',
      answer: 'Yes. Push-ups pair well with lower-body training, walking, cardio, and mobility. If your upper body feels overly fatigued, scale back extra pressing and prioritize recovery.',
    },
    {
      question: 'Is the program suitable for all ages, genders, and fitness levels?',
      answer: 'It\'s designed to scale. Choose a variation you can do with good form and progress gradually. If you have an injury or medical concern, consult a professional first.',
    },
    {
      question: 'Will this program help me build muscle?',
      answer: 'Yes. Push-ups train your chest, shoulders, triceps, and core. Combine consistent training with recovery and adequate protein for best results.',
    },
    {
      question: 'What happens after completing the program?',
      answer: 'You can restart to improve your numbers, maintain a simple routine, or try another FAST30™ program. After completing the program, you can continue tracking with an optional one-time access upgrade.',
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
        FAST30™ —<br />Push-Ups<br />FAQ
      </h1>

      {/* FAQ Accordion */}
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isExpanded = expandedSections.includes(index);
          
          return (
            <div key={index}>
              <button
                onClick={() => toggleSection(index)}
                className="w-full flex items-start gap-4 px-5 py-4 bg-[#1A1A1A] hover:bg-[#2A2A2A] rounded-xl transition-all"
              >
                <span className="text-[#A0A0A0] flex-shrink-0">{index + 1}.</span>
                <span className="flex-1 text-left text-[#A0A0A0]">{faq.question}</span>
                {isExpanded ? (
                  <Minus className="w-5 h-5 text-[#A0A0A0] flex-shrink-0 mt-0.5" />
                ) : (
                  <Plus className="w-5 h-5 text-[#A0A0A0] flex-shrink-0 mt-0.5" />
                )}
              </button>
              
              {isExpanded && (
                <div className="mt-2 px-5 py-4 bg-[#2A2A2A] rounded-xl">
                  <p className="text-[#A0A0A0] leading-relaxed italic">
                    <span className="not-italic">A. </span>{faq.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default FAQScreen;