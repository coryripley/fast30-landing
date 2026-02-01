import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { X, Star, Gem } from 'lucide-react';
import Card from '../components/Card';
import { getWorkoutProgress, getCycleProgress } from '../utils/workoutProgress';
import { APP_CONFIG } from '../../config/app-config';

interface AchievementCardProps {
  title: string;
  subtitle?: string;
  totalAmount: number;
  date: string;
  type: 'weekly' | 'milestone';
  gemCount?: number;
  onClick?: () => void;
}

const AchievementCard: React.FC<AchievementCardProps> = ({ title, subtitle, totalAmount, date, type, gemCount, onClick }) => {
  const cardContent = (
    <Card variant="default" className="bg-gradient-to-br from-[#FAFF04] to-[#D4DD04]">
      <div className="flex items-center justify-between text-black">
        <div className="flex items-center gap-4">
          <div className="flex gap-1 w-16 justify-center items-center">
            {type === 'milestone' ? (
              <>
                {/* Milestone achievements show progressive diamonds (1, 2, 3, 4) - outline only */}
                {[...Array(gemCount || 1)].map((_, i) => (
                  <Gem key={i} className="w-4 h-4 text-black fill-none stroke-[1.5]" />
                ))}
              </>
            ) : (
              <>
                {/* Weekly achievements show 3 stars - outline only with thicker line */}
                {[...Array(3)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-black fill-none stroke-[2]" />
                ))}
              </>
            )}
          </div>
          
          <div className="min-w-[140px]">
            <div className="font-medium leading-tight">{title}</div>
            {subtitle && <div className="font-medium leading-tight">{subtitle}</div>}
            <div className="text-sm opacity-80 mt-1">{totalAmount.toLocaleString()} {APP_CONFIG.displayName.toLowerCase()}</div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-xs opacity-70">{date}</div>
        </div>
      </div>
    </Card>
  );

  if (onClick) {
    return (
      <button onClick={onClick} className="w-full text-left">
        {cardContent}
      </button>
    );
  }

  return cardContent;
};

const AchievementsScreen: React.FC = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Shannon';
  const [isOpen, setIsOpen] = useState(true);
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

  // Prevent body scroll when overlay is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const achievements = [
    { title: 'Month 1', subtitle: '3 Weeks', totalAmount: 840, date: '12/15/2025', type: 'milestone' as const, gemCount: 3, sets: '5-4-3-5-4-5', dayNumber: 21 },
    { title: 'Month 1', subtitle: '18 Days', totalAmount: 770, date: '12/12/2025', type: 'weekly' as const, sets: '5-3-3-5-4-5', dayNumber: 18 },
    { title: 'Month 1', subtitle: '15 Days', totalAmount: 700, date: '12/09/2025', type: 'weekly' as const, sets: '4-3-3-5-4-5', dayNumber: 15 },
    { title: 'Month 1', subtitle: '2 Weeks', totalAmount: 675, date: '12/08/2025', type: 'milestone' as const, gemCount: 2, sets: '4-3-3-5-4-5', dayNumber: 14 },
    { title: 'Month 1', subtitle: '12 Days', totalAmount: 620, date: '12/06/2025', type: 'weekly' as const, sets: '4-3-2-4-3-5', dayNumber: 12 },
    { title: 'Month 1', subtitle: '9 Days', totalAmount: 565, date: '12/03/2025', type: 'weekly' as const, sets: '3-3-2-4-3-4', dayNumber: 9 },
    { title: 'Month 1', subtitle: '1 Week', totalAmount: 550, date: '12/01/2025', type: 'milestone' as const, gemCount: 1, sets: '3-2-2-4-3-4', dayNumber: 7 },
    { title: 'Month 1', subtitle: '6 Days', totalAmount: 480, date: '11/30/2025', type: 'weekly' as const, sets: '3-2-2-4-3-3', dayNumber: 6 },
    { title: 'Month 1', subtitle: '3 Days', totalAmount: 315, date: '11/27/2025', type: 'weekly' as const, sets: '2-2-2-3-2-3', dayNumber: 3 },
  ];

  const handleAchievementClick = (achievement: any) => {
    if (achievement.type === 'milestone') {
      // Store achievement data in sessionStorage
      sessionStorage.setItem('currentAchievement', JSON.stringify({
        title: achievement.title,
        subtitle: achievement.subtitle,
        totalAmount: achievement.totalAmount,
        date: achievement.date,
        gemCount: achievement.gemCount,
        sets: achievement.sets,
        dayNumber: achievement.dayNumber,
      }));
      
      // Navigate to detail screen
      navigate('/achievement-detail');
    }
  };
  
  // Calculate stats
  const workoutProgress = getWorkoutProgress();
  const daysCompleted = getCycleProgress(workoutProgress);
  
  // Calculate total stars (3 stars per weekly achievement)
  const totalStars = achievements.filter(a => a.type === 'weekly').length * 3;
  
  // Calculate total gems (sum of all gem counts from milestone achievements)
  const totalGems = achievements
    .filter(a => a.type === 'milestone')
    .reduce((sum, a) => sum + (a.gemCount || 0), 0);
  
  const handleClose = () => {
    setIsOpen(false);
    // Navigate back after animation completes (300ms)
    setTimeout(() => {
      // Get the return path from sessionStorage
      const returnPath = sessionStorage.getItem('achievementsReturnPath');
      // Clear it after reading
      sessionStorage.removeItem('achievementsReturnPath');
      // Navigate to the stored path or default to home
      navigate(returnPath || '/home', { replace: true });
    }, 300);
  };
  
  return (
    <div 
      className={`fixed inset-0 bg-black/80 z-50 flex items-end justify-center px-[10px] pt-[40px] pb-[40px] transition-opacity duration-300 ${!isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      onClick={handleClose}
    >
      {/* Popup Modal */}
      <div 
        className={`bg-[#252525] w-full max-w-md rounded-t-3xl h-full overflow-hidden flex flex-col transition-transform duration-300 ease-out ${!isOpen ? 'translate-y-full' : 'translate-y-0'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with X Button */}
        <div className="flex justify-end pt-6 px-5 pb-2">
          <button 
            onClick={handleClose}
            className="w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center hover:bg-[#3A3A3A] transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>
        
        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 pb-32">
          {/* Title */}
          <h1 
            className="text-[32px] leading-[1.1] mb-6 text-[#FAFF04]" 
            style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
          >
            {userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase()}'s<br />Achievements
          </h1>
          
          {/* Profile Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-6">
              <img 
                src={profileImage}
                alt="Profile" 
                className="w-32 h-32 rounded-full object-cover"
              />
              <button 
                onClick={() => navigate('/update-profile-image')}
                className="absolute bottom-0 right-0 w-10 h-10 bg-[#FAFF04] rounded-full flex items-center justify-center"
              >
                <Gem className="w-5 h-5 text-black" />
              </button>
            </div>
            
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-[#FAFF04]" />
                <span className="text-white text-lg font-bold">{daysCompleted}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-[#FAFF04]" />
                <span className="text-white text-lg font-bold">{totalStars}</span>
              </div>
              <div className="flex items-center gap-2">
                <Gem className="w-5 h-5 text-[#FAFF04]" />
                <span className="text-white text-lg font-bold">{totalGems}</span>
              </div>
            </div>
          </div>
          
          {/* Achievements List */}
          <div className="space-y-3">
            {achievements.map((achievement, index) => (
              <AchievementCard
                key={index}
                title={achievement.title}
                subtitle={achievement.subtitle}
                totalAmount={achievement.totalAmount}
                date={achievement.date}
                type={achievement.type}
                gemCount={achievement.gemCount}
                onClick={() => handleAchievementClick(achievement)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsScreen;