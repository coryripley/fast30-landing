import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { X, Gem } from 'lucide-react';
import { APP_CONFIG } from '@/config/app-config';

interface AchievementData {
  title: string;
  subtitle: string;
  totalAmount: number;
  date: string;
  gemCount: number;
  sets: string;
  dayNumber: number;
}

const AchievementDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Try to get achievement from sessionStorage first, then fall back to location.state
  const getAchievementData = (): AchievementData | null => {
    const sessionData = sessionStorage.getItem('currentAchievement');
    if (sessionData) {
      return JSON.parse(sessionData);
    }
    return location.state as AchievementData | null;
  };
  
  const achievement = getAchievementData();
  
  console.log('AchievementDetailScreen rendering, achievement:', achievement);
  
  const userName = localStorage.getItem('userName') || 'Shannon';
  const [profileImage, setProfileImage] = React.useState<string>(
    localStorage.getItem('profileImage') || 'https://images.unsplash.com/photo-1610854847337-ad87c496d4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRlJTIwcG9ydHJhaXQlMjBmYWNlfGVufDF8fHx8MTc2NjA5ODkxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  );

  // Update profile image when localStorage changes
  React.useEffect(() => {
    const updateProfileImage = () => {
      const savedImage = localStorage.getItem('profileImage');
      if (savedImage) {
        setProfileImage(savedImage);
      }
    };

    updateProfileImage();
    window.addEventListener('storage', updateProfileImage);
    window.addEventListener('profileImageUpdated', updateProfileImage);
    
    return () => {
      window.removeEventListener('storage', updateProfileImage);
      window.removeEventListener('profileImageUpdated', updateProfileImage);
    };
  }, []);
  
  // If no achievement data, redirect back to achievements
  React.useEffect(() => {
    if (!achievement) {
      navigate('/achievements', { replace: true });
    }
  }, [achievement, navigate]);
  
  // Return null while redirecting - AFTER all hooks have been called
  if (!achievement) {
    return null;
  }
  
  const handleShare = async () => {
    const shareText = `I just completed ${achievement.totalAmount} push-ups on ${achievement.title} ${achievement.subtitle}! 💪`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'FAST30™ Achievement',
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Share cancelled or failed');
      }
    } else {
      // Fallback - show shareable text
      alert(`Share this achievement:\n\n${shareText}\n\n${shareUrl}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Achievement Card */}
        <div className="bg-[#FAFF04] rounded-3xl p-4 relative">
          {/* Close Button */}
          <button 
            onClick={() => {
              // Navigate back to achievements with proper state
              sessionStorage.setItem('achievementsReturnPath', sessionStorage.getItem('achievementsReturnPath') || '/home');
              navigate('/achievements');
            }}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 flex items-center justify-center hover:bg-black/30 transition-colors z-10"
          >
            <X className="w-5 h-5 text-black" />
          </button>

          {/* Congrats Text */}
          <h1 
            className="text-black pt-12 pb-6"
            style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
          >
            Congratulations, {userName.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')}!
          </h1>

          {/* Profile Image */}
          <div className="flex justify-center mb-6">
            <img 
              src={profileImage}
              alt="Profile" 
              className="w-32 h-32 rounded-full object-cover"
            />
          </div>

          {/* Achievement Details Card */}
          <div className="bg-black rounded-2xl p-4 mb-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="text-[#FAFF04] font-bold">{achievement.title} - Day {achievement.dayNumber}</div>
                <div className="text-[#FAFF04] text-sm">{achievement.sets}</div>
              </div>
              <div className="text-right">
                <div className="text-[#FAFF04] font-bold text-sm">Completed</div>
                <div className="text-[#FAFF04]/70 text-xs bg-white/10 px-2 py-1 rounded-md mt-1">
                  {achievement.date}
                </div>
              </div>
            </div>
          </div>

          {/* Gems */}
          <div className="flex justify-center gap-2 mb-6">
            {[...Array(achievement.gemCount)].map((_, i) => (
              <Gem key={i} className="w-8 h-8 text-black fill-none stroke-[1.5]" />
            ))}
          </div>

          {/* Completion Message */}
          <h2 
            className="text-center text-black mb-6 uppercase"
            style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
          >
            YOU'VE COMPLETED {achievement.totalAmount} {APP_CONFIG.displayName.toUpperCase()}!
          </h2>
        </div>

        {/* Share Button */}
        <button 
          onClick={handleShare}
          className="w-full bg-[#FAFF04] text-black px-6 py-4 rounded-lg font-medium hover:bg-[#E0E600] transition-colors mt-4"
        >
          Share
        </button>
      </div>
    </div>
  );
};

export default AchievementDetailScreen;