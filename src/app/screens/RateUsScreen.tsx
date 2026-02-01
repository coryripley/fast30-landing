import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu, Star } from 'lucide-react';
import HamburgerMenu from '../components/HamburgerMenu';
import Card from '../components/Card';

const RateUsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating > 0) {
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
        FAST30™ — Rate Us
      </h1>

      {submitted ? (
        <Card className="p-8 text-center">
          <div className="w-20 h-20 bg-[#FAFF04] rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-10 h-10 text-black fill-black" />
          </div>
          <h2 className="text-xl text-white mb-2" style={{ fontFamily: "'Monument Extended', sans-serif" }}>
            Thank you!
          </h2>
          <p className="text-[#A0A0A0]">Your feedback helps us improve Fast30.</p>
        </Card>
      ) : (
        <>
          {/* Description */}
          <p className="text-[#A0A0A0] mb-8">
            Your feedback matters! Let us know how we're doing.
          </p>

          {/* Rating Card */}
          <Card className="p-6 mb-6">
            <h2 className="text-white text-center mb-4 font-bold" style={{ fontFamily: "'Inter', sans-serif" }}>
              How Would You Rate Your Experience?
            </h2>
            <div className="flex justify-center gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-2 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-10 h-10 ${
                      star <= (hoverRating || rating)
                        ? 'text-[#FAFF04] fill-[#FAFF04]'
                        : 'text-[#4A4A4A]'
                    } transition-colors`}
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-center text-[#FAFF04] text-sm">
                {rating === 5 && "Amazing! We're glad you love Fast30!"}
                {rating === 4 && "Great! Thanks for your support!"}
                {rating === 3 && "Good! We'll keep improving!"}
                {rating === 2 && "We can do better. Tell us how!"}
                {rating === 1 && "We're sorry. Please share your thoughts below."}
              </p>
            )}
          </Card>

          {/* Feedback */}
          <Card className="p-5 mb-6">
            <label className="text-white font-bold mb-3 block">
              Tell us more (optional)
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Share your thoughts, suggestions, or concerns..."
              className="w-full h-32 bg-[#2A2A2A] text-white px-4 py-3 rounded-lg resize-none placeholder:text-[#707070]"
            />
          </Card>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={rating === 0}
            className={`w-full py-4 rounded-lg font-medium transition-all ${
              rating > 0
                ? 'bg-[#FAFF04] text-black hover:bg-[#E0E600]'
                : 'bg-[#2A2A2A] text-[#707070] cursor-not-allowed'
            }`}
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Submit
          </button>
        </>
      )}

      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default RateUsScreen;