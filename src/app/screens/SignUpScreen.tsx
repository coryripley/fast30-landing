import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Mail, Lock, User } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import LegalDrawer from '../components/LegalDrawer';

const SignUpScreen: React.FC = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerType, setDrawerType] = useState<'terms' | 'privacy' | 'legal-disclaimer'>('terms');
  
  // Check if all fields are filled and terms are agreed
  const isFormValid = firstName.trim() !== '' && 
                      lastName.trim() !== '' && 
                      email.trim() !== '' && 
                      password.trim() !== '' && 
                      confirmPassword.trim() !== '' &&
                      password === confirmPassword &&
                      agreedToTerms;
  
  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Double-check validation before proceeding
    if (!isFormValid) {
      return;
    }
    
    localStorage.setItem('isAuthenticated', 'true');
    // Capitalize first letter of first and last names
    const capitalizedFirstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
    const capitalizedLastName = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();
    localStorage.setItem('firstName', capitalizedFirstName);
    localStorage.setItem('lastName', capitalizedLastName);
    // Store firstName for backward compatibility
    localStorage.setItem('userName', capitalizedFirstName);
    
    // Navigate to physical status onboarding
    navigate('/onboarding-physical-status');
  };
  
  return (
    <div className="min-h-screen flex flex-col px-6 pt-[58px] pb-12">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        <div className="mb-12">
          <h1 className="text-[32px] leading-[1.1] mb-3" style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}>
            Create Your<br />New Account
          </h1>
          <p className="text-[#A0A0A0]">
            Start your fitness journey today!
          </p>
        </div>
        
        <form onSubmit={handleSignUp} className="space-y-4">
          <div className="relative">
            <div className="text-xs text-[#808080] absolute -top-6 left-4">All Information Required</div>
            <Input
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              icon={<User className="w-5 h-5" />}
              required
            />
          </div>
          
          <Input
            type="text"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            icon={<User className="w-5 h-5" />}
            required
          />
          
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail className="w-5 h-5" />}
            required
          />
          
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock className="w-5 h-5" />}
            required
          />
          
          <Input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            icon={<Lock className="w-5 h-5" />}
            required
          />
          
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              className="w-5 h-5 rounded border-[#2A2A2A] bg-[#1A1A1A] checked:bg-[#FAFF04] mt-0.5 ml-[20px]"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              required
            />
            <label className="text-sm text-[#A0A0A0]">
              I agree to the{' '}
              <span
                className="text-[#FAFF04] cursor-pointer"
                onClick={() => {
                  setDrawerType('terms');
                  setDrawerOpen(true);
                }}
              >
                Terms of Service
              </span>
              ,{' '}
              <span
                className="text-[#FAFF04] cursor-pointer"
                onClick={() => {
                  setDrawerType('privacy');
                  setDrawerOpen(true);
                }}
              >
                Privacy Policy
              </span>
              {' '}and{' '}
              <span
                className="text-[#FAFF04] cursor-pointer"
                onClick={() => {
                  setDrawerType('legal-disclaimer');
                  setDrawerOpen(true);
                }}
              >
                Legal Disclaimer
              </span>
              .
            </label>
          </div>
          
          <div className="pt-4">
            <Button type="submit" variant="primary" fullWidth disabled={!isFormValid}>
              Create Account
            </Button>
          </div>
        </form>
        
        <div className="mt-8 text-center">
          <p className="text-[#A0A0A0]">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/sign-in')}
              className="text-[#FAFF04] hover:underline"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
      <LegalDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        type={drawerType}
      />
    </div>
  );
};

export default SignUpScreen;