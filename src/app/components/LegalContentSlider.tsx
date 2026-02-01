import React from 'react';
import { X } from 'lucide-react';

interface LegalContentSliderProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: React.ReactNode;
}

const LegalContentSlider: React.FC<LegalContentSliderProps> = ({ isOpen, onClose, title, content }) => {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      
      {/* Slider Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-[85%] max-w-md bg-black z-50 transform transition-transform duration-300 overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-[#1A1A1A] px-6 py-8 flex items-center justify-between sticky top-0 z-10">
          <h2 
            className="text-white text-[20px] leading-tight pr-4"
            style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
          >
            {title}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-[#2A2A2A] rounded-full transition-colors flex-shrink-0"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>
        
        {/* Content */}
        <div className="px-5 py-6">
          {content}
        </div>
      </div>
    </>
  );
};

export default LegalContentSlider;
