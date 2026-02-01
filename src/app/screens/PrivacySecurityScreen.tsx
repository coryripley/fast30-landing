import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu, Lock, Shield, Key } from 'lucide-react';
import Button from '../components/Button';
import HamburgerMenu from '../components/HamburgerMenu';

const PrivacySecurityScreen: React.FC = () => {
  const navigate = useNavigate();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
        <button onClick={() => setIsMenuOpen(true)} className="p-0">
          <Menu className="w-6 h-6 text-white" />
        </button>
      </div>
      
      {/* Title */}
      <h1 
        className="text-[32px] leading-[1.1] mb-2" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        FAST30™ —<br />Privacy &<br />Security
      </h1>
      
      <p className="text-[#A0A0A0] text-sm mb-8">
        Manage your privacy settings and security preferences
      </p>
      
      {/* Security Section */}
      <div className="mb-6">
        <h2 className="text-[#A0A0A0] text-xs uppercase tracking-wider mb-4">Security</h2>
        
        {/* Change Password */}
        <button
          onClick={() => navigate('/forgot-password')}
          className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 flex items-center gap-4 hover:border-[#FAFF04] transition-colors mb-3"
        >
          <div className="w-12 h-12 bg-[#FAFF04] rounded-full flex items-center justify-center flex-shrink-0">
            <Key className="w-6 h-6 text-black" />
          </div>
          <div className="text-left flex-1">
            <h3 className="font-bold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Change Password</h3>
            <p className="text-sm text-[#A0A0A0]">Update your account password</p>
          </div>
        </button>
        
        {/* Two-Factor Authentication */}
        <div className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 flex items-center gap-4 mb-3">
          <div className="w-12 h-12 bg-[#FAFF04] rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-black" />
          </div>
          <div className="text-left flex-1">
            <h3 className="font-bold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Two-Factor Authentication</h3>
            <p className="text-sm text-[#A0A0A0]">Add an extra layer of security</p>
          </div>
          <button
            onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
            className={`w-12 h-6 rounded-full transition-colors ${
              twoFactorEnabled ? 'bg-[#FAFF04]' : 'bg-[#2A2A2A]'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                twoFactorEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
        
        {/* Biometric Login */}
        <div className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-[#FAFF04] rounded-full flex items-center justify-center flex-shrink-0">
            <Lock className="w-6 h-6 text-black" />
          </div>
          <div className="text-left flex-1">
            <h3 className="font-bold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Biometric Login</h3>
            <p className="text-sm text-[#A0A0A0]">Use fingerprint or face ID</p>
          </div>
          <button
            onClick={() => setBiometricEnabled(!biometricEnabled)}
            className={`w-12 h-6 rounded-full transition-colors ${
              biometricEnabled ? 'bg-[#FAFF04]' : 'bg-[#2A2A2A]'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                biometricEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
      
      {/* Privacy Section */}
      <div className="mb-8">
        <h2 className="text-[#A0A0A0] text-xs uppercase tracking-wider mb-4">Privacy</h2>
        
        {/* Privacy Policy */}
        <button
          onClick={() => navigate('/privacy-policy')}
          className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 flex items-center gap-4 hover:border-[#FAFF04] transition-colors"
        >
          <div className="w-12 h-12 bg-[#FAFF04] rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-black" />
          </div>
          <div className="text-left flex-1">
            <h3 className="font-bold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Privacy Policy</h3>
            <p className="text-sm text-[#A0A0A0]">Read our privacy policy</p>
          </div>
        </button>
      </div>
      
      {/* Save Button */}
      <Button
        onClick={() => navigate(-1)}
        variant="primary"
        fullWidth
      >
        Save Changes
      </Button>

      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default PrivacySecurityScreen;