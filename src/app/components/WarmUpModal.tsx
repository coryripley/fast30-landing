import React from 'react';
import { X } from 'lucide-react';
import Button from './Button';

interface WarmUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewExercises?: () => void;
  warmUpItems?: string[];
  title?: string;
  description?: string;
  buttonText?: string;
}

const WarmUpModal: React.FC<WarmUpModalProps> = ({
  isOpen,
  onClose,
  onViewExercises,
  warmUpItems = [
    'Arm Circles & Shoulder Rolls',
    'Active Hangs (Scapular Pullups)',
    'Band Pull Aparts',
    'Wrist & Elbow Mobility',
    'Light Inverted Rows or Lat Pulldowns'
  ],
  title = 'Be Sure To Warm Up',
  description = 'Always start with a 5-10 minute warm-up to prepare your muscles and joints. Include:',
  buttonText = 'Warm-Up Exercises'
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-5 pointer-events-none">
        <div 
          className="bg-[#1A1A1A] rounded-3xl p-6 max-w-md w-full pointer-events-auto relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white hover:text-[#FAFF04] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Title */}
          <h2 
            className="text-[28px] leading-[1.1] mb-4 pr-8"
            style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
          >
            {title}
          </h2>

          {/* Description */}
          <p className="text-[#A0A0A0] mb-6 leading-relaxed">
            {description}
          </p>

          {/* Warm-up List */}
          <ul className="space-y-3 mb-8">
            {warmUpItems.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-[#FAFF04] mt-1 flex-shrink-0">•</span>
                <span className="text-white leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          {/* Button */}
          {onViewExercises && (
            <Button
              variant="primary"
              onClick={onViewExercises}
              className="w-full"
            >
              {buttonText}
            </Button>
          )}
        </div>
      </div>
    </>
  );
};

export default WarmUpModal;
