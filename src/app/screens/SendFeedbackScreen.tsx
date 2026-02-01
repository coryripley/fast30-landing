import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu } from 'lucide-react';
import HamburgerMenu from '../components/HamburgerMenu';
import Card from '../components/Card';

const SendFeedbackScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [feedbackType, setFeedbackType] = useState('general');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (subject && message) {
      setSubmitted(true);
      setTimeout(() => {
        navigate(-1);
      }, 2000);
    }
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
        className="text-[32px] leading-[1.1] mb-6" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        FAST30™ —<br />Feedback
      </h1>

      {submitted ? (
        <Card className="p-8 text-center">
          <div className="w-20 h-20 bg-[#FAFF04] rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">✓</span>
          </div>
          <h2 className="text-xl text-white mb-2" style={{ fontFamily: "'Monument Extended', sans-serif" }}>
            Feedback sent!
          </h2>
          <p className="text-[#A0A0A0]">Thank you for helping us improve Fast30.</p>
        </Card>
      ) : (
        <>
          {/* Description */}
          <p className="text-[#A0A0A0] mb-8">
            We value your input! Share your ideas, report bugs, or suggest improvements.
          </p>

          {/* Feedback Type */}
          <Card className="p-5 mb-4">
            <label className="text-white font-bold mb-3 block">Feedback type</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setFeedbackType('general')}
                className={`py-3 rounded-lg font-bold transition-all ${
                  feedbackType === 'general'
                    ? 'bg-[#FAFF04] text-black'
                    : 'bg-[#2A2A2A] text-white'
                }`}
              >
                General
              </button>
              <button
                onClick={() => setFeedbackType('bug')}
                className={`py-3 rounded-lg font-bold transition-all ${
                  feedbackType === 'bug'
                    ? 'bg-[#FAFF04] text-black'
                    : 'bg-[#2A2A2A] text-white'
                }`}
              >
                Bug
              </button>
              <button
                onClick={() => setFeedbackType('feature')}
                className={`py-3 rounded-lg font-bold transition-all ${
                  feedbackType === 'feature'
                    ? 'bg-[#FAFF04] text-black'
                    : 'bg-[#2A2A2A] text-white'
                }`}
              >
                Feature
              </button>
            </div>
          </Card>

          {/* Email */}
          <Card className="p-5 mb-4">
            <label className="text-white font-bold mb-3 block">Your email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
              className="w-full bg-[#2A2A2A] text-white px-4 py-3 rounded-lg placeholder:text-[#707070]"
            />
          </Card>

          {/* Subject */}
          <Card className="p-5 mb-4">
            <label className="text-white font-bold mb-3 block">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Brief description of your feedback"
              className="w-full bg-[#2A2A2A] text-white px-4 py-3 rounded-lg placeholder:text-[#707070]"
            />
          </Card>

          {/* Message */}
          <Card className="p-5 mb-6">
            <label className="text-white font-bold mb-3 block">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us more about your feedback..."
              className="w-full h-40 bg-[#2A2A2A] text-white px-4 py-3 rounded-lg resize-none placeholder:text-[#707070]"
            />
          </Card>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!subject || !message}
            className={`w-full py-4 rounded-lg font-bold transition-all ${
              subject && message
                ? 'bg-[#FAFF04] text-black hover:bg-[#e8ed04]'
                : 'bg-[#2A2A2A] text-[#707070] cursor-not-allowed'
            }`}
          >
            Send feedback
          </button>
        </>
      )}

      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default SendFeedbackScreen;