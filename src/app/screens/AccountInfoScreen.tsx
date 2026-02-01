import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu, User, Mail, Phone, Lock, Eye, EyeOff, Instagram, Facebook } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import HamburgerMenu from '../components/HamburgerMenu';

const AccountInfoScreen: React.FC = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Shannon';
  const storedLastName = localStorage.getItem('lastName') || '';
  const [showPassword, setShowPassword] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: userName,
    lastName: storedLastName,
    gender: '',
    age: '',
    email: '',
    phone: '0-000-000-0000',
    password: '••••••••••••••••',
    instagram: '@instagram',
    facebook: '@facebook'
  });

  const handleUpdate = () => {
    // Handle profile update - save to localStorage
    if (formData.firstName.trim()) {
      const capitalizedFirstName = formData.firstName.charAt(0).toUpperCase() + formData.firstName.slice(1).toLowerCase();
      localStorage.setItem('firstName', capitalizedFirstName);
      localStorage.setItem('userName', capitalizedFirstName);
    }
    
    if (formData.lastName.trim()) {
      const capitalizedLastName = formData.lastName.charAt(0).toUpperCase() + formData.lastName.slice(1).toLowerCase();
      localStorage.setItem('lastName', capitalizedLastName);
    }
    
    // Show success feedback and navigate back
    navigate('/profile');
  };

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
        {userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase()}'s<br />Account Info
      </h1>
      
      {/* Last Updated */}
      <p className="text-[#A0A0A0] text-sm mb-6">
        Last updated August 1, 2025.
      </p>
      
      {/* Form Fields */}
      <div className="space-y-4 mb-6">
        {/* First Name */}
        <Input
          type="text"
          placeholder="First Name"
          value={formData.firstName}
          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
          icon={<User className="w-5 h-5" />}
        />
        
        {/* Last Name */}
        <Input
          type="text"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
          icon={<User className="w-5 h-5" />}
        />
        
        {/* Gender and Age */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0A0A0] pointer-events-none z-10">
              <User className="w-5 h-5" />
            </div>
            <select
              value={formData.gender}
              onChange={(e) => setFormData({...formData, gender: e.target.value})}
              className="w-full px-4 py-4 pl-12 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg text-white placeholder:text-[#808080] focus:outline-none focus:border-[#FAFF04] transition-colors appearance-none"
              style={{ color: formData.gender ? 'white' : '#808080' }}
            >
              <option value="" disabled>Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="non-binary">Non-binary</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </div>
          
          <div className="flex-1">
            <Input
              type="number"
              placeholder="Age"
              value={formData.age}
              onChange={(e) => setFormData({...formData, age: e.target.value})}
              icon={<User className="w-5 h-5" />}
            />
          </div>
        </div>
        
        {/* Email Address */}
        <Input
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          icon={<Mail className="w-5 h-5" />}
        />
        
        {/* Phone */}
        <Input
          type="tel"
          placeholder="0-000-000-0000"
          value={formData.phone}
          onChange={(e) => setFormData({...formData, phone: e.target.value})}
          icon={<Phone className="w-5 h-5" />}
        />
        
        {/* Password */}
        <div className="relative">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0A0A0]">
              <Lock className="w-5 h-5" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full px-4 py-4 pl-12 pr-12 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg text-white placeholder:text-[#808080] focus:outline-none focus:border-[#FAFF04] transition-colors"
            />
            <button 
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-0"
              type="button"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-[#A0A0A0]" />
              ) : (
                <Eye className="w-5 h-5 text-[#A0A0A0]" />
              )}
            </button>
          </div>
          <button className="text-[#A0A0A0] text-xs mt-2 ml-1" type="button">
            Change Password
          </button>
        </div>
        
        {/* Instagram */}
        <Input
          type="text"
          placeholder="@instagram"
          value={formData.instagram}
          onChange={(e) => setFormData({...formData, instagram: e.target.value})}
          icon={<Instagram className="w-5 h-5" />}
        />
        
        {/* Facebook */}
        <Input
          type="text"
          placeholder="@facebook"
          value={formData.facebook}
          onChange={(e) => setFormData({...formData, facebook: e.target.value})}
          icon={<Facebook className="w-5 h-5" />}
        />
      </div>
      
      {/* Update Profile Button */}
      <Button
        onClick={handleUpdate}
        variant="primary"
        fullWidth
      >
        Update Profile
      </Button>

      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default AccountInfoScreen;