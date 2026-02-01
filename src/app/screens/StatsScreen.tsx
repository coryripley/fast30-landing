import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Menu, Camera, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import Card from '../components/Card';
import HamburgerMenu from '../components/HamburgerMenu';
import { getWorkoutProgress, initializeWorkoutProgress, updateWorkoutProgress, getCurrentDay, getDaysRemaining, getTotalPushupsCompleted, getCycleProgress, getCycleCompletionPercentage } from '../utils/workoutProgress';
import { getWorkoutForDay } from '../data/workoutPrograms';
import { APP_CONFIG } from '../../config/app-config';

const StatsScreen: React.FC = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Shannon';
  
  // Initialize workout progress
  const [progress, setProgress] = useState(getWorkoutProgress());
  const [selectedLevel, setSelectedLevel] = useState(progress.difficultyLevel);
  const [weekRange, setWeekRange] = useState<'1-2' | '3-4'>('3-4');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [animateBars, setAnimateBars] = useState(false);
  const [profileImage, setProfileImage] = useState<string>(
    localStorage.getItem('profileImage') || 'https://images.unsplash.com/photo-1610854847337-ad87c496d4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwcG9ydHJhaXQlMjBmYWNlfGVufDF8fHx8MTc2NjA5ODkxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  );

  // Update profile image when component mounts or becomes visible
  useEffect(() => {
    const updateProfileImage = () => {
      const savedImage = localStorage.getItem('profileImage');
      if (savedImage) {
        setProfileImage(savedImage);
      }
    };

    updateProfileImage();
    window.addEventListener('focus', updateProfileImage);
    window.addEventListener('storage', updateProfileImage);
    window.addEventListener('profileImageUpdated', updateProfileImage);
    
    return () => {
      window.removeEventListener('focus', updateProfileImage);
      window.removeEventListener('storage', updateProfileImage);
      window.removeEventListener('profileImageUpdated', updateProfileImage);
    };
  }, []);

  // Trigger bar animation on mount and when weekRange changes
  useEffect(() => {
    setAnimateBars(false);
    const timer = setTimeout(() => setAnimateBars(true), 50);
    return () => clearTimeout(timer);
  }, [weekRange]);
  
  const handleLevelChange = (level: 'entry' | 'intermediate' | 'expert') => {
    setSelectedLevel(level);
    const updated = updateWorkoutProgress({ difficultyLevel: level });
    setProgress(updated);
  };
  
  // Progress data
  const weekStartDay = weekRange === '1-2' ? 1 : 16;
  const weekEndDay = weekRange === '1-2' ? 15 : 30;
  const totalWeekDays = 15;
  const weekTitle = weekRange === '1-2' ? '1-2 Week Progress' : '3-4 Week Progress';
  
  // Calculate completion for this week range
  const weekCompletedDays = progress.completedDays.filter(day => day >= weekStartDay && day <= weekEndDay).length;
  // Calculate current cycle completion (0-30 days in current cycle)
  const cycleProgress = getCycleProgress(progress);
  const percentComplete = getCycleCompletionPercentage();
  
  // Get current day's workout
  const currentDay = getCurrentDay(progress);
  const currentDayWorkout = getWorkoutForDay(progress.difficultyLevel, currentDay);
  const todaysPushups = currentDayWorkout?.totalAmount || 0;
  const todaysCompleted = progress.completedDays.includes(currentDay);
  
  // Calculate totals
  const totalCompleted = getTotalPushupsCompleted(progress.difficultyLevel);
  const daysRemaining = getDaysRemaining();
  
  // Calculate remaining pushups (estimated based on current level)
  const estimatedTotalProgram = progress.difficultyLevel === 'entry' ? 2100 : 
                                 progress.difficultyLevel === 'intermediate' ? 3500 : 4500;
  const pushupsRemaining = Math.max(0, estimatedTotalProgram - totalCompleted);
  
  const levels = [
    { id: 'entry' as const, label: 'Entry Level' },
    { id: 'intermediate' as const, label: 'Intermediate' },
    { id: 'expert' as const, label: 'Expert' },
  ];
  
  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div></div> {/* Spacer */}
        
        <div className="flex items-center gap-4">
          <button onClick={() => setIsMenuOpen(true)} className="p-0">
            <Menu className="w-6 h-6 text-white" />
          </button>
          <div className="relative">
            <img 
              src={profileImage} 
              alt="Profile" 
              className="w-14 h-14 rounded-full object-cover"
            />
            <button
              className="absolute bottom-0 right-0 bg-[#FAFF04] rounded-full p-1"
              onClick={() => navigate('/update-profile-image')}
            >
              <Camera className="w-4 h-4 text-black" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Title */}
      <h1 
        className="text-[32px] leading-[1.1] mb-[22px]" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        Welcome Back {userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase()}
      </h1>
      
      {/* Level Selection */}
      <div className="bg-[#1A1A1A] rounded-full p-0.5 mb-[15px] inline-flex gap-1 w-full max-w-md">
        {levels.map((level) => (
          <button
            key={level.id}
            onClick={() => handleLevelChange(level.id)}
            className={`flex-1 px-6 py-1.5 rounded-full transition-all text-sm leading-tight ${
              selectedLevel === level.id
                ? 'bg-[#FAFF04] text-black font-medium'
                : 'bg-transparent text-[#6A6A6A]'
            }`}
          >
            {level.label}
          </button>
        ))}
      </div>
      
      {/* Progress Card */}
      <div className="bg-[#1A1A1A] rounded-3xl p-3 mb-[15px] mt-[10px]">
        {/* Progress Header */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[#6A6A6A] text-[18px] font-light" style={{ fontFamily: "'Inter', sans-serif", fontStyle: 'normal' }}>{weekTitle}</h3>
          <div className="flex items-center gap-3">
            {weekRange === '3-4' && (
              <button 
                onClick={() => setWeekRange('1-2')}
                className="flex items-center gap-1 text-[#FAFF04] text-sm text-[12px]"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
            )}
            {weekRange === '1-2' && (
              <button 
                onClick={() => setWeekRange('3-4')}
                className="flex items-center gap-1 text-[#FAFF04] text-sm text-[12px]"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        
        {/* Progress Bars */}
        <div className="mb-3">
          <div className="flex items-end justify-between gap-1 h-[98px] mb-2">
            {Array.from({ length: totalWeekDays }).map((_, i) => {
              const dayNumber = weekStartDay + i;
              const isCompleted = progress.completedDays.includes(dayNumber);
              
              // Get actual workout data for this day
              const workout = getWorkoutForDay(selectedLevel, dayNumber);
              const dayTotalReps = workout?.totalAmount || 0;
              
              // Find max reps across ALL 30 days for normalization (day 30 should reach 100%)
              const maxRepsInProgram = getWorkoutForDay(selectedLevel, 30)?.totalAmount || 1;
              
              // Calculate yellow bar height based on total reps (normalized to day 30)
              const yellowHeight = (dayTotalReps / maxRepsInProgram) * 100;
              
              return (
                <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                  <div className="w-full flex justify-center relative h-full">
                    {/* Gray background bar - always full height */}
                    <div 
                      className="w-[60%] bg-[#3A3A3A] rounded-full"
                      style={{ height: '100%' }}
                    />
                    {/* Yellow progress bar - grows with workout progression */}
                    {isCompleted && (
                      <div 
                        className="absolute bottom-0 w-[60%] bg-[#FAFF04] rounded-full transition-all duration-500 ease-out"
                        style={{ 
                          height: animateBars ? `${yellowHeight}%` : '0%',
                          transitionDelay: `${i * 50}ms`
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Day Numbers */}
          <div className="flex items-center justify-between">
            {Array.from({ length: totalWeekDays }).map((_, i) => (
              <div 
                key={i} 
                className="flex-1 text-center text-[10px] text-[#4A4A4A]"
              >
                {weekStartDay + i}
              </div>
            ))}
          </div>
        </div>
        
        {/* Completion Badge */}
        <div className="bg-black rounded-2xl py-3 text-center">
          <div className="text-2xl text-[#6A6A6A]" style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}>
            {percentComplete}% finished!
          </div>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-[#1A1A1A] rounded-2xl px-4 py-3">
          <div className="text-[#6A6A6A] text-[14px] leading-tight mb-2">
            Number<br />of Days
          </div>
          <div className="text-[32px] font-black leading-none mb-1.5 font-normal">{cycleProgress}</div>
          <div className="text-[#FAFF04] text-[14px]">{daysRemaining} left</div>
        </div>
        
        <div className="bg-[#1A1A1A] rounded-2xl px-4 py-3">
          <div className="text-[#6A6A6A] text-[14px] leading-tight mb-2">
            {APP_CONFIG.displayName}<br />Today
          </div>
          <div className="text-[32px] font-black leading-none mb-1.5 font-normal">{todaysPushups}</div>
          <div className="text-[#FAFF04] text-[14px]">{todaysCompleted ? 'Done!' : `${todaysPushups} left`}</div>
        </div>
        
        <div className="bg-[#1A1A1A] rounded-2xl px-4 py-3">
          <div className="text-[#6A6A6A] text-[14px] leading-tight mb-2">
            {APP_CONFIG.displayName}<br />Total
          </div>
          <div className="text-[32px] font-black leading-none mb-1.5 font-normal">{totalCompleted}</div>
          <div className="text-[#FAFF04] text-[14px]">{pushupsRemaining} left</div>
        </div>
      </div>
      
      {/* CTA Button */}
      <button
        onClick={() => navigate('/workout')}
        className="w-full bg-[#FAFF04] text-black hover:bg-[#D4DD04] flex items-center justify-center py-4 px-6 rounded-full text-lg font-medium transition-colors"
      >
        <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center mr-4">
          <Play className="w-4 h-4 text-[#FAFF04]" />
        </div>
        Start Today's Workout
      </button>
      
      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default StatsScreen;