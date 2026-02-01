import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Menu, Camera, ChevronRight, Calendar, Play, CheckCircle, Lightbulb, Gem } from 'lucide-react';
import Card from '../components/Card';
import HamburgerMenu from '../components/HamburgerMenu';
import { initializeWorkoutProgress, getWorkoutProgress, getCurrentDay } from '../utils/workoutProgress';
import { getWorkoutProgram, getWorkoutForDay } from '../data/workoutPrograms';
import { APP_CONFIG } from '../../config/app-config';
import { getDailyContent } from '../data/motivationalContent';

const WorkoutScreen: React.FC = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Shannon';
  
  // Get workout progress - use state to allow re-rendering on navigation
  const [progress, setProgress] = useState(initializeWorkoutProgress());
  const workoutProgram = getWorkoutProgram(progress.difficultyLevel);
  const currentDay = getCurrentDay(progress);
  const currentDayWorkout = getWorkoutForDay(progress.difficultyLevel, currentDay);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Get motivational messages setting
  const [showMotivationalMessages, setShowMotivationalMessages] = useState(() => {
    const saved = localStorage.getItem('motivationalMessages');
    return saved === 'true';
  });
  
  const [profileImage, setProfileImage] = useState<string>(
    localStorage.getItem('profileImage') || 'https://images.unsplash.com/photo-1610854847337-ad87c496d4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwcG9ydHJhaXQlMjBmYWNlfGVufDF8fHx8MTc2NjA5ODkxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  );

  // Create rotating deck: current day at top, then subsequent days, with completed days at bottom
  const allWorkouts = React.useMemo(() => {
    const totalDays = 30;
    const displayDays = [];
    
    // Build rotating deck display order:
    // If currentDay = 21, display order is: 21, 22, ..., 30, 1, 2, ..., 20
    // The NEXT day (currentDay) is always at the top, followed by future days, then past days
    
    // First: Add current day through day 30
    for (let day = currentDay; day <= totalDays; day++) {
      const workout = workoutProgram.find(w => w.day === day);
      if (workout) displayDays.push(workout);
    }
    
    // Then: Wrap around and add days 1 through (currentDay - 1)
    for (let day = 1; day < currentDay; day++) {
      const workout = workoutProgram.find(w => w.day === day);
      if (workout) displayDays.push(workout);
    }
    
    return displayDays;
  }, [currentDay, workoutProgram]);
  
  // Refresh progress when component mounts or becomes visible
  useEffect(() => {
    const refreshProgress = () => {
      setProgress(initializeWorkoutProgress());
    };
    
    refreshProgress();
    window.addEventListener('focus', refreshProgress);
    
    return () => {
      window.removeEventListener('focus', refreshProgress);
    };
  }, []);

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

  // Listen for changes to motivational messages setting
  useEffect(() => {
    const updateMotivationalMessagesSetting = () => {
      const saved = localStorage.getItem('motivationalMessages');
      setShowMotivationalMessages(saved === 'true');
    };

    window.addEventListener('focus', updateMotivationalMessagesSetting);
    window.addEventListener('storage', updateMotivationalMessagesSetting);
    
    return () => {
      window.removeEventListener('focus', updateMotivationalMessagesSetting);
      window.removeEventListener('storage', updateMotivationalMessagesSetting);
    };
  }, []);

  const handleCompleteWorkout = (day: number) => {
    // This will be handled in ActiveWorkoutScreen
  };
  
  // Get daily content
  const dailyContent = getDailyContent(currentDay);
  
  const handleStartWorkout = () => {
    console.log('Starting workout with:', {
      currentDayWorkout,
      currentDay,
      difficultyLevel: progress.difficultyLevel,
      sets: currentDayWorkout?.sets
    });
    
    if (currentDayWorkout) {
      const workoutData = {
        day: currentDayWorkout.day,
        totalAmount: currentDayWorkout.totalAmount,
        breakdown: currentDayWorkout.sets.map(s => s.amount),
        month: 1,
        session: progress.completedDays.length + 1,
        level: progress.difficultyLevel
      };
      
      console.log('Navigating with data:', workoutData);
      
      // Store in localStorage as backup
      localStorage.setItem('activeWorkoutData', JSON.stringify(workoutData));
      
      navigate('/active-workout', {
        state: workoutData
      });
    } else {
      console.error('No currentDayWorkout found!');
    }
  };
  
  // Calculate weekly achievements
  const getWeeklyAchievement = (weekNumber: number) => {
    const weekStartDay = (weekNumber - 1) * 7 + 1;
    const weekEndDay = weekNumber * 7;
    
    // Check if all days in this week are completed
    const weekDays = [];
    for (let i = weekStartDay; i <= weekEndDay; i++) {
      weekDays.push(i);
    }
    const isWeekCompleted = weekDays.every(day => progress.completedDays.includes(day));
    
    // Calculate total pushups for the week
    let totalPushups = 0;
    weekDays.forEach(day => {
      const workout = workoutProgram.find(w => w.day === day);
      if (workout) {
        totalPushups += workout.totalAmount;
      }
    });
    
    return {
      weekNumber,
      isCompleted: isWeekCompleted,
      title: `Week ${weekNumber}`,
      subtitle: 'Achievement',
      totalAmount: totalPushups,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      gemCount: weekNumber,
      sets: `Day ${weekStartDay}-${weekEndDay}`,
      dayNumber: weekEndDay
    };
  };
  
  const handleAchievementClick = (weekData: any) => {
    if (weekData.isCompleted) {
      navigate('/achievement-detail', { state: weekData });
    }
  };
  
  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <ChevronRight className="w-4 h-4" />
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
        Today's<br />Workout
      </h1>
      
      {/* Current Workout */}
      <Card className="mb-6 bg-gradient-to-br from-[#FAFF04] to-[#D4DD04]">
        <div className="text-black">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span className="font-medium">Day {currentDay} of 30</span>
            </div>
            <span className="text-sm opacity-80">
              {progress.difficultyLevel.charAt(0).toUpperCase() + progress.difficultyLevel.slice(1)} level
            </span>
          </div>
          
          <div className="mb-6">
            <div className="text-sm opacity-80 mb-2">
              {currentDayWorkout?.sets.map(s => s.amount).join('-')} reps
            </div>
            <div className="text-5xl font-black mb-1">{currentDayWorkout?.totalAmount}</div>
            <div className="text-sm opacity-80">Total {APP_CONFIG.exerciseType}</div>
          </div>
          
          <button 
            onClick={handleStartWorkout}
            className="w-full bg-black text-[#FAFF04] hover:bg-[#1A1A1A] flex items-center justify-center py-4 px-6 rounded-full transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-[#FAFF04] flex items-center justify-center mr-4">
              <Play className="w-4 h-4 text-black" />
            </div>
            Start Today's Workout
          </button>
        </div>
      </Card>
      
      {/* Weekly Plan */}
      <div className="mb-6">
        <h2 className="mb-4" style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}>
          All Workouts
        </h2>
        
        <div className="space-y-3">
          {allWorkouts.map((workout, index) => {
            const isCompleted = progress.completedDays.includes(workout.day);
            const isCurrent = workout.day === currentDay;
            
            return (
              <div key={workout.day}>
                <Card 
                  variant={isCurrent ? 'default' : 'dark'}
                  className={`${isCurrent ? 'border-2 border-[#FAFF04]' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        isCompleted ? 'bg-[#FAFF04]' : 'bg-[#2A2A2A]'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="w-6 h-6 text-black" />
                        ) : (
                          <span className={`font-black ${isCurrent ? 'text-[#FAFF04]' : 'text-[#A0A0A0]'}`}>
                            {workout.day}
                          </span>
                        )}
                      </div>
                      
                      <div>
                        <div className={`font-medium ${isCurrent ? 'text-[#FAFF04]' : ''}`}>
                          Day {workout.day}
                        </div>
                        <div className="text-sm text-[#A0A0A0]">
                          {workout.sets.map(s => s.amount).join('-')}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-black text-lg">
                        {workout.totalAmount}
                      </div>
                      <div className="text-xs text-[#A0A0A0]">Total reps</div>
                    </div>
                  </div>
                </Card>
                
                {/* Daily Motivation card - shown after 2nd item when setting is enabled */}
                {index === 1 && showMotivationalMessages && (
                  <Card variant="dark" className="border border-[#2A2A2A] mt-3">
                    <div className="flex gap-3">
                      <div className="flex items-center justify-center w-8 h-8">
                        <Lightbulb className="w-6 h-6 text-[#FAFF04]" />
                      </div>
                      <div>
                        <div className="font-medium mb-1">
                          {dailyContent.type === 'motivation' ? 'Daily Motivation' : 'Fitness Tip'}
                        </div>
                        <div className="text-sm text-[#A0A0A0]">
                          {dailyContent.message}{' '}
                          <button 
                            onClick={() => navigate('/notifications')}
                            className="text-[#FAFF04] hover:underline text-[14px]"
                          >
                            Set Reminder
                          </button>.
                        </div>
                      </div>
                    </div>
                  </Card>
                )}
                
                {/* Weekly Achievement Cards */}
                {workout.day === 7 && (() => {
                  const weekData = getWeeklyAchievement(1);
                  return (
                    <button
                      onClick={() => handleAchievementClick(weekData)}
                      disabled={!weekData.isCompleted}
                      className={`w-full mt-3 ${weekData.isCompleted ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <Card className={`${weekData.isCompleted ? 'bg-gradient-to-br from-[#FAFF04] to-[#D4DD04]' : 'bg-[#1A1A1A] opacity-50'}`}>
                        <div className={`flex items-center justify-between ${weekData.isCompleted ? 'text-black' : 'text-white'}`}>
                          <div className="flex items-center gap-4">
                            {/* Gem Icons Container - matches day circle width */}
                            <div className="w-12 h-12 flex items-center justify-center">
                              {/* 1 gem: centered */}
                              <Gem className="w-5 h-5 fill-none stroke-[1.5]" />
                            </div>
                            
                            <div className="text-left leading-tight">
                              <div className={`font-medium ${weekData.isCompleted ? '' : 'text-white'}`}>
                                {weekData.title}
                              </div>
                              <div className={`font-medium ${weekData.isCompleted ? '' : 'text-white'}`}>
                                Achievement
                              </div>
                              <div className={`text-sm ${weekData.isCompleted ? 'opacity-80' : 'text-[#A0A0A0]'} mt-0.5`}>
                                {weekData.sets}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-black text-lg">
                              {weekData.totalAmount}
                            </div>
                            <div className={`text-xs ${weekData.isCompleted ? 'opacity-80' : 'text-[#A0A0A0]'}`}>Total pushups</div>
                          </div>
                        </div>
                      </Card>
                    </button>
                  );
                })()}
                
                {workout.day === 14 && (() => {
                  const weekData = getWeeklyAchievement(2);
                  return (
                    <button
                      onClick={() => handleAchievementClick(weekData)}
                      disabled={!weekData.isCompleted}
                      className={`w-full mt-3 ${weekData.isCompleted ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <Card className={`${weekData.isCompleted ? 'bg-gradient-to-br from-[#FAFF04] to-[#D4DD04]' : 'bg-[#1A1A1A] opacity-50'}`}>
                        <div className={`flex items-center justify-between ${weekData.isCompleted ? 'text-black' : 'text-white'}`}>
                          <div className="flex items-center gap-4">
                            {/* Gem Icons Container - matches day circle width */}
                            <div className="w-12 h-12 flex items-center justify-center">
                              {/* 2 gems: side by side */}
                              <div className="flex gap-1">
                                <Gem className="w-5 h-5 fill-none stroke-[1.5]" />
                                <Gem className="w-5 h-5 fill-none stroke-[1.5]" />
                              </div>
                            </div>
                            
                            <div className="text-left leading-tight">
                              <div className={`font-medium ${weekData.isCompleted ? '' : 'text-white'}`}>
                                {weekData.title}
                              </div>
                              <div className={`font-medium ${weekData.isCompleted ? '' : 'text-white'}`}>
                                Achievement
                              </div>
                              <div className={`text-sm ${weekData.isCompleted ? 'opacity-80' : 'text-[#A0A0A0]'} mt-0.5`}>
                                {weekData.sets}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-black text-lg">
                              {weekData.totalAmount}
                            </div>
                            <div className={`text-xs ${weekData.isCompleted ? 'opacity-80' : 'text-[#A0A0A0]'}`}>Total pushups</div>
                          </div>
                        </div>
                      </Card>
                    </button>
                  );
                })()}
                
                {workout.day === 22 && (() => {
                  const weekData = getWeeklyAchievement(3);
                  return (
                    <button
                      onClick={() => handleAchievementClick(weekData)}
                      disabled={!weekData.isCompleted}
                      className={`w-full mt-3 ${weekData.isCompleted ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <Card className={`${weekData.isCompleted ? 'bg-gradient-to-br from-[#FAFF04] to-[#D4DD04]' : 'bg-[#1A1A1A] opacity-50'}`}>
                        <div className={`flex items-center justify-between ${weekData.isCompleted ? 'text-black' : 'text-white'}`}>
                          <div className="flex items-center gap-4">
                            {/* Gem Icons Container - matches day circle width */}
                            <div className="w-12 h-12 flex items-center justify-center">
                              {/* 3 gems: pyramid (1 top, 2 bottom) */}
                              <div className="flex flex-col items-center gap-0.5">
                                <Gem className="w-5 h-5 fill-none stroke-[1.5]" />
                                <div className="flex gap-1">
                                  <Gem className="w-5 h-5 fill-none stroke-[1.5]" />
                                  <Gem className="w-5 h-5 fill-none stroke-[1.5]" />
                                </div>
                              </div>
                            </div>
                            
                            <div className="text-left leading-tight">
                              <div className={`font-medium ${weekData.isCompleted ? '' : 'text-white'}`}>
                                {weekData.title}
                              </div>
                              <div className={`font-medium ${weekData.isCompleted ? '' : 'text-white'}`}>
                                Achievement
                              </div>
                              <div className={`text-sm ${weekData.isCompleted ? 'opacity-80' : 'text-[#A0A0A0]'} mt-0.5`}>
                                {weekData.sets}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-black text-lg">{weekData.totalAmount}</div>
                            <div className="text-xs opacity-80">Total pushups</div>
                          </div>
                        </div>
                      </Card>
                    </button>
                  );
                })()}
                
                {workout.day === 28 && (() => {
                  const weekData = getWeeklyAchievement(4);
                  return (
                    <button
                      onClick={() => handleAchievementClick(weekData)}
                      disabled={!weekData.isCompleted}
                      className={`w-full mt-3 ${weekData.isCompleted ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                      <Card className={`${weekData.isCompleted ? 'bg-gradient-to-br from-[#FAFF04] to-[#D4DD04]' : 'bg-[#1A1A1A] opacity-50'}`}>
                        <div className={`flex items-center justify-between ${weekData.isCompleted ? 'text-black' : 'text-white'}`}>
                          <div className="flex items-center gap-4">
                            {/* Gem Icons Container - matches day circle width */}
                            <div className="w-12 h-12 flex items-center justify-center">
                              {/* 4 gems: 2x2 grid */}
                              <div className="flex flex-col gap-0.5">
                                <div className="flex gap-1">
                                  <Gem className="w-5 h-5 fill-none stroke-[1.5]" />
                                  <Gem className="w-5 h-5 fill-none stroke-[1.5]" />
                                </div>
                                <div className="flex gap-1">
                                  <Gem className="w-5 h-5 fill-none stroke-[1.5]" />
                                  <Gem className="w-5 h-5 fill-none stroke-[1.5]" />
                                </div>
                              </div>
                            </div>
                            
                            <div className="text-left leading-tight">
                              <div className={`font-medium ${weekData.isCompleted ? '' : 'text-white'}`}>
                                {weekData.title}
                              </div>
                              <div className={`font-medium ${weekData.isCompleted ? '' : 'text-white'}`}>
                                Achievement
                              </div>
                              <div className={`text-sm ${weekData.isCompleted ? 'opacity-80' : 'text-[#A0A0A0]'} mt-0.5`}>
                                {weekData.sets}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-black text-lg">{weekData.totalAmount}</div>
                            <div className={`text-xs ${weekData.isCompleted ? 'opacity-80' : 'text-[#A0A0A0]'}`}>Total pushups</div>
                          </div>
                        </div>
                      </Card>
                    </button>
                  );
                })()}
              </div>
            );
          })}
        </div>
      </div>
      
      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default WorkoutScreen;