import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Calendar, Menu, BookOpen } from 'lucide-react';
import Card from '../components/Card';
import { APP_CONFIG } from '../../config/app-config';
import HamburgerMenu from '../components/HamburgerMenu';

interface CompletedCycle {
  id: string;
  completedDate: string; // ISO date string
  difficultyLevel: 'entry' | 'intermediate' | 'expert';
  totalCompleted: number; // Total pushups/sit-ups/etc completed
  daysCompleted: number; // Should be 30
  workoutDays: number; // Number of actual workout days
  restDays: number; // Number of rest days
  totalSets: number; // Total sets completed
  cycleNumber: number; // 1st cycle, 2nd cycle, etc.
}

const JournalScreen: React.FC = () => {
  const navigate = useNavigate();
  const [completedCycles, setCompletedCycles] = useState<CompletedCycle[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userName, setUserName] = useState(localStorage.getItem('userName') || 'Shannon');
  
  // Get the namespaced storage key for completed cycles
  const getStorageKey = () => {
    const prefix = APP_CONFIG.storageKeyPrefix || 
                   APP_CONFIG.appSlug?.replace(/[^a-z0-9]/gi, '_') || 
                   APP_CONFIG.displayName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    return `${prefix}_completedCycles`;
  };
  
  useEffect(() => {
    loadCompletedCycles();
  }, []);
  
  // Update userName when component mounts or becomes visible
  useEffect(() => {
    const updateUserName = () => {
      const savedName = localStorage.getItem('userName');
      if (savedName) {
        setUserName(savedName);
      }
    };

    updateUserName();
    window.addEventListener('focus', updateUserName);
    window.addEventListener('storage', updateUserName);
    
    return () => {
      window.removeEventListener('focus', updateUserName);
      window.removeEventListener('storage', updateUserName);
    };
  }, []);
  
  const getCompletedCycles = (): CompletedCycle[] => {
    const storageKey = getStorageKey();
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse completed cycles:', e);
        return [];
      }
    }
    return [];
  };
  
  const loadCompletedCycles = () => {
    const cycles = getCompletedCycles();
    setCompletedCycles(cycles);
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };
  
  const getDifficultyLabel = (level: string) => {
    switch (level) {
      case 'entry': return 'Entry Level';
      case 'intermediate': return 'Intermediate';
      case 'expert': return 'Expert';
      default: return level;
    }
  };
  
  // Get motivational message based on current progress
  const getMotivationalMessage = () => {
    const totalCompleted = completedCycles.length;
    
    // If they have completed challenges
    if (totalCompleted > 0) {
      return `${totalCompleted} Challenge${totalCompleted > 1 ? 's' : ''} Achieved!`;
    }
    
    return "Start Your Journey!";
  };
  
  const getMotivationalSubtext = () => {
    return "Let's keep Reaching Your Goals";
  };
  
  // Get label for total exercises based on app type
  const getTotalLabel = () => {
    return `Total ${APP_CONFIG.displayName}`;
  };
  
  const totalCyclesCompleted = completedCycles.length;
  const totalExercisesCompleted = completedCycles.reduce((sum, cycle) => sum + cycle.totalCompleted, 0);
  
  // Get first name only
  const firstName = userName.split(' ')[0];
  const capitalizedFirstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
  
  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header - Matching Profile Screen Style */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        
        <button onClick={() => setIsMenuOpen(true)} className="p-0">
          <Menu className="w-6 h-6 text-white" />
        </button>
      </div>
      
      {/* Title - Matching Profile Screen Style */}
      <div className="mb-[22px]">
        <h1 
          className="text-[32px] leading-[1.1]" 
          style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
        >
          {capitalizedFirstName}'s<br />Journal
        </h1>
      </div>
      
      {/* Motivational Message */}
      <div className="bg-[#2E2E2E] rounded-2xl p-5 mb-4 text-center">
        <h2 
          className="text-white text-xl font-bold mb-1" 
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700 }}
        >
          {getMotivationalMessage()}
        </h2>
        <p className="text-white text-sm">
          {getMotivationalSubtext()}
        </p>
      </div>
      
      {/* Stats Overview - Yellow boxes */}
      {completedCycles.length > 0 && (
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-[#FAFF04] rounded-2xl px-4 py-4">
            <div className="text-black text-sm mb-1">
              Challenges<br />Completed
            </div>
            <div className="text-black text-[40px] leading-none mb-1 font-bold">{totalCyclesCompleted}</div>
            <div className="text-black text-sm font-medium">Total</div>
          </div>
          
          <div className="bg-[#FAFF04] rounded-2xl px-4 py-4">
            <div className="text-black text-sm mb-1">
              {APP_CONFIG.displayName}<br />Total
            </div>
            <div className="text-black text-[40px] leading-none mb-1 font-bold">{totalExercisesCompleted.toLocaleString()}</div>
            <div className="text-black text-sm font-medium">All time</div>
          </div>
        </div>
      )}
      
      {/* Empty State */}
      {completedCycles.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="w-20 h-20 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-4">
            <Calendar className="w-10 h-10 text-[#4A4A4A]" />
          </div>
          <h2 
            className="text-xl mb-2 text-center" 
            style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
          >
            No Completed Challenges Yet
          </h2>
          <p className="text-[#A0A0A0] text-center mb-6 max-w-sm">
            Complete your first 30-day challenge and it will appear here in your journal
          </p>
          <button 
            onClick={() => navigate('/workout')}
            className="bg-[#FAFF04] text-black px-6 py-3 rounded-full font-medium hover:bg-[#E8ED04] transition-colors"
          >
            Start Today's Workout
          </button>
        </div>
      )}
      
      {/* Completed Challenges List */}
      {completedCycles.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg mb-3 px-0.5" style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}>
            Completed
          </h2>
          
          {completedCycles.slice().reverse().map((cycle) => (
            <Card key={cycle.id} variant="dark" className="p-4 border border-[#2A2A2A]">
              {/* Challenge Header with Badge */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 
                    className="text-xl font-bold mb-2" 
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Challenge {cycle.cycleNumber}
                  </h3>
                  <div className="flex items-center gap-2 text-[#A0A0A0] text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>Completed {formatDate(cycle.completedDate)}</span>
                  </div>
                </div>
                <span className="text-xs bg-[#FAFF04] text-black px-3 py-1.5 rounded-full font-medium">
                  {getDifficultyLabel(cycle.difficultyLevel)}
                </span>
              </div>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#1A1A1A] rounded-lg p-4">
                  <div className="text-[#A0A0A0] text-xs mb-3">Workout<br />/Rest Days</div>
                  <div className="text-white text-2xl leading-none font-normal">{cycle.workoutDays}/{cycle.restDays}</div>
                </div>
                <div className="bg-[#1A1A1A] rounded-lg p-4">
                  <div className="text-[#A0A0A0] text-xs mb-3">Sets<br />Total</div>
                  <div className="text-white text-2xl leading-none font-normal">{cycle.totalSets}</div>
                </div>
                <div className="bg-[#1A1A1A] rounded-lg p-4">
                  <div className="text-[#A0A0A0] text-xs mb-3">{APP_CONFIG.displayName}<br />Total</div>
                  <div className="text-white text-2xl leading-none font-normal">{cycle.totalCompleted.toLocaleString()}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      
      {/* Keep Progress Access CTA - Greyed Out */}
      {completedCycles.length > 0 && (
        <Card variant="dark" className={`mt-5 p-5 ${!APP_CONFIG.enableKeepProgressAccess ? 'opacity-40' : ''}`}>
          <div className="text-white">
            <h3 
              className="text-base mb-2" 
              style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
            >
              Keep Progress Access — $2.99 (one-time)
            </h3>
            <p className="text-xs mb-3 text-white">
              Unlock lifetime access to your personal journal and continue tracking all future challenges
            </p>
            <button 
              disabled={!APP_CONFIG.enableKeepProgressAccess}
              className={`w-full bg-transparent border border-white text-white px-6 py-3 rounded-full font-bold ${
                APP_CONFIG.enableKeepProgressAccess ? 'hover:bg-white/10 cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              Unlock Journal Access
            </button>
          </div>
        </Card>
      )}
      
      {/* Hamburger Menu */}
      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default JournalScreen;
