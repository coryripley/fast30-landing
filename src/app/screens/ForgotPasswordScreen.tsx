import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Mail, ChevronLeft, Menu } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';

const ForgotPasswordScreen: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => navigate('/reset-password'), 2000);
  };
  
  return (
    <div className="min-h-screen flex flex-col px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
        <div className="p-0">
          <Menu className="w-6 h-6 text-transparent" />
        </div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <div className="mb-12">
          <h1 className="text-[32px] leading-[1.1] mb-3" style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}>
            FAST30™ —<br />Forgot Your<br />Password?
          </h1>
          <p className="text-[#A0A0A0]">
            Enter your email and we'll send you a link to reset your password.
          </p>
        </div>
        
        {sent ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-[#FAFF04] rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-2xl font-black mb-2">Check your email</h2>
            <p className="text-[#A0A0A0]">
              We've sent a password reset link to<br />
              <span className="text-white">{email}</span>
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-5 h-5" />}
              required
            />
            
            <Button type="submit" variant="primary" fullWidth>
              Send Reset Link
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordScreen;