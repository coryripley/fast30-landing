import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Menu, CheckCircle, Camera } from 'lucide-react';
import Card from '../components/Card';
import HamburgerMenu from '../components/HamburgerMenu';
import { getWorkoutProgress, getCurrentDay } from '../utils/workoutProgress';
import { getWorkoutForDay } from '../data/workoutPrograms';
import { APP_CONFIG } from '@/config/app-config';

const ScheduleScreen: React.FC = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Shannon';
  const progress = getWorkoutProgress();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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

  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Get calendar data
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  
  // Get first day of month and total days
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  
  // Today's actual date
  const todayDate = new Date();
  const today = todayDate.getDate();
  const todayMonth = todayDate.getMonth();
  const todayYear = todayDate.getFullYear();
  
  // Calculate which calendar days correspond to workout days
  const programStartDate = new Date(progress.startDate);
  
  // Helper to get workout day number for a calendar date
  const getWorkoutDayForDate = (calendarDate: Date) => {
    const diffTime = calendarDate.getTime() - programStartDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const workoutDay = diffDays + 1; // Day 1 starts on start date
    return workoutDay >= 1 && workoutDay <= 30 ? workoutDay : null;
  };
  
  // Helper to determine day status
  const getDayStatus = (workoutDay: number | null, calendarDate: Date) => {
    if (!workoutDay) return null;
    
    const currentDay = getCurrentDay(progress);
    const isCompleted = progress.completedDays.includes(workoutDay);
    const isStartDate = workoutDay === 1;
    const isPastDate = calendarDate < todayDate && calendarDate.toDateString() !== todayDate.toDateString();
    const isMissed = isPastDate && !isCompleted && workoutDay < currentDay;
    
    return {
      workoutDay,
      isCompleted,
      isStartDate,
      isMissed,
      isScheduled: workoutDay <= 30
    };
  };
  
  // Generate calendar grid
  const generateCalendarDays = () => {
    const days = [];
    
    // Previous month days
    const startDay = firstDay === 0 ? 6 : firstDay - 1; // Adjust for Monday start
    for (let i = startDay - 1; i >= 0; i--) {
      days.push({
        day: daysInPrevMonth - i,
        isCurrentMonth: false,
        isToday: false,
      });
    }
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const calendarDate = new Date(year, month, i);
      const workoutDay = getWorkoutDayForDate(calendarDate);
      const dayStatus = getDayStatus(workoutDay, calendarDate);
      
      days.push({
        day: i,
        isCurrentMonth: true,
        isToday: i === today && month === todayMonth && year === todayYear,
        workoutDay,
        isCompleted: dayStatus?.isCompleted,
        isStartDate: dayStatus?.isStartDate,
        isMissed: dayStatus?.isMissed,
        isScheduled: dayStatus?.isScheduled
      });
    }
    
    // Next month days to fill the grid
    const remainingDays = 35 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        day: i,
        isCurrentMonth: false,
        isToday: false,
      });
    }
    
    return days;
  };
  
  const calendarDays = generateCalendarDays();
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };
  
  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };
  
  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate('/workout')}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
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
        {userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase()}'s<br />Schedule
      </h1>
      
      {/* Calendar */}
      <div className="bg-[#1A1A1A] rounded-3xl p-4 mb-6">
        {/* Month Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-white text-xl">{monthName}</span>
            <span className="text-[#6A6A6A] text-lg">{year}</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={goToPreviousMonth}
              className="p-2 hover:bg-[#2A2A2A] rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-[#6A6A6A]" />
            </button>
            <button 
              onClick={goToNextMonth}
              className="p-2 hover:bg-[#2A2A2A] rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-[#6A6A6A]" />
            </button>
          </div>
        </div>
        
        {/* Week Day Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day) => (
            <div 
              key={day} 
              className="text-center text-[#6A6A6A] text-xs py-2"
            >
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((dayObj, index) => {
            return (
              <button
                key={index}
                className={`
                  aspect-square rounded-xl flex flex-col items-center justify-center text-sm relative
                  ${dayObj.isToday 
                    ? 'bg-[#FAFF04] text-black font-bold' 
                    : dayObj.isCurrentMonth 
                      ? 'bg-[#2A2A2A] hover:bg-[#3A3A3A]' 
                      : 'bg-transparent'
                  }
                  ${!dayObj.isToday && dayObj.isCompleted ? 'text-[#4ADE80]' : ''}
                  ${!dayObj.isToday && dayObj.isMissed ? 'text-[#FF4444]' : ''}
                  ${!dayObj.isToday && !dayObj.isCompleted && !dayObj.isMissed && dayObj.isCurrentMonth ? 'text-white' : ''}
                  ${!dayObj.isCurrentMonth && !dayObj.isToday ? 'text-[#4A4A4A]' : ''}
                  transition-colors
                `}
              >
                <span>{dayObj.day}</span>
                {/* Indicator dot for scheduled workout days */}
                {dayObj.isScheduled && dayObj.workoutDay && (
                  <div className={`w-1 h-1 rounded-full mt-0.5 ${
                    dayObj.isCompleted 
                      ? 'bg-[#4ADE80]' 
                      : dayObj.isMissed 
                        ? 'bg-[#FF4444]'
                        : dayObj.isToday
                          ? 'bg-black'
                          : 'bg-[#FAFF04]'
                  }`} />
                )}
              </button>
            );
          })}
        </div>
        
        {/* Calendar Legend */}
        <div className="flex items-center justify-center gap-6 mt-4 pt-3 border-t border-[#2A2A2A]">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#FAFF04]" />
            <span className="text-xs text-[#6A6A6A]">Scheduled</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#4ADE80]" />
            <span className="text-xs text-[#6A6A6A]">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#FF4444]" />
            <span className="text-xs text-[#6A6A6A]">Missed</span>
          </div>
        </div>
      </div>
      
      {/* Goal */}
      <h2 
        className="text-lg mb-4 ml-[10px]" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        Goal: 100 {APP_CONFIG.displayName} A Day
      </h2>
      
      {/* Workout Cards */}
      <div className="space-y-3">
        {/* Generate workout cards for next 3 days from current day */}
        {[0, 1, 2].map((offset) => {
          const currentDay = getCurrentDay(progress);
          const dayNumber = currentDay + offset;
          
          // Don't show days beyond day 30
          if (dayNumber > 30) return null;
          
          const workout = getWorkoutForDay(progress.difficultyLevel, dayNumber);
          const isCompleted = progress.completedDays.includes(dayNumber);
          const isToday = offset === 0;
          const isFirst = dayNumber === 1;
          
          // Format workout sets
          const workoutSets = workout?.sets.map(s => s.amount).join('-') || '';
          
          // Calculate date
          const startDate = new Date(progress.startDate);
          const workoutDate = new Date(startDate);
          workoutDate.setDate(startDate.getDate() + dayNumber - 1);
          const formattedDate = `${String(workoutDate.getMonth() + 1).padStart(2, '0')}/${String(workoutDate.getDate()).padStart(2, '0')}/${workoutDate.getFullYear()}`;
          
          // Determine status label
          let statusLabel = '';
          let statusClass = '';
          if (isFirst) {
            statusLabel = 'First';
            statusClass = 'text-[#6A6A6A]';
          } else if (isCompleted) {
            statusLabel = 'Completed';
            statusClass = 'text-[#6A6A6A]';
          } else if (isToday) {
            statusLabel = 'Today';
            statusClass = 'text-[#FAFF04] font-bold';
          } else {
            statusLabel = 'Upcoming';
            statusClass = 'text-[#6A6A6A]';
          }
          
          return (
            <Card 
              key={dayNumber}
              variant="dark"
              className={isToday && !isCompleted ? 'border-2 border-[#FAFF04]' : ''}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-[#FAFF04]' : isToday ? 'bg-[#FAFF04]' : 'bg-[#2A2A2A]'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-black" />
                    ) : (
                      <span className={`font-black ${isToday ? 'text-black' : 'text-white'}`}>{dayNumber}</span>
                    )}
                  </div>
                  
                  <div>
                    <div className={`font-medium ${isToday && !isCompleted ? 'text-[#FAFF04]' : 'text-white'}`}>
                      Month {Math.ceil(dayNumber / 30)} - Day {dayNumber}
                    </div>
                    <div className={`text-sm ${isToday && !isCompleted ? 'text-white font-bold' : 'text-[#A0A0A0]'}`}>
                      {workoutSets}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className={`text-xs mb-1 ${statusClass}`}>{statusLabel}</div>
                  <div className="text-xs text-[#6A6A6A]">{formattedDate}</div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      
      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default ScheduleScreen;