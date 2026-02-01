import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Menu } from 'lucide-react';
import HamburgerMenu from '../components/HamburgerMenu';
import Card from '../components/Card';

const NotificationsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [workoutReminder, setWorkoutReminder] = useState(true);
  const [restDayReminder, setRestDayReminder] = useState(true);
  const [achievementAlerts, setAchievementAlerts] = useState(true);
  const [motivationalMessages, setMotivationalMessages] = useState(() => {
    // Initialize from localStorage
    const saved = localStorage.getItem('motivationalMessages');
    return saved === 'true';
  });

  // Persist motivational messages setting to localStorage
  useEffect(() => {
    localStorage.setItem('motivationalMessages', motivationalMessages.toString());
  }, [motivationalMessages]);

  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div></div> {/* Spacer */}
        
        <button onClick={() => setIsMenuOpen(true)} className="p-0">
          <Menu className="w-6 h-6 text-white" />
        </button>
      </div>
      
      {/* Title */}
      <h1 
        className="text-[32px] leading-[1.1] mb-4" 
        style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
      >
        FAST30™ —<br />Notifications &<br />Reminders
      </h1>

      {/* Description */}
      <p className="text-[#A0A0A0] mb-8">
        Customize your notification preferences to stay on track with your fitness goals.
      </p>

      {/* Notification Settings */}
      <div className="space-y-4">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-white font-bold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Workout Reminders</h3>
              <p className="text-[#A0A0A0] text-sm">Daily notifications for scheduled workouts</p>
            </div>
            <button
              onClick={() => setWorkoutReminder(!workoutReminder)}
              className={`w-12 h-6 rounded-full transition-colors ${
                workoutReminder ? 'bg-[#FAFF04]' : 'bg-[#2A2A2A]'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  workoutReminder ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          {workoutReminder && (
            <div>
              <label className="text-[#A0A0A0] text-sm mb-2 block">Reminder time</label>
              <input
                type="time"
                defaultValue="09:00"
                className="w-full bg-[#2A2A2A] text-white px-4 py-3 rounded-lg"
              />
            </div>
          )}
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-white font-bold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Rest Day Reminders</h3>
              <p className="text-[#A0A0A0] text-sm">Get notified on your scheduled rest days</p>
            </div>
            <button
              onClick={() => setRestDayReminder(!restDayReminder)}
              className={`w-12 h-6 rounded-full transition-colors ${
                restDayReminder ? 'bg-[#FAFF04]' : 'bg-[#2A2A2A]'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  restDayReminder ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          {restDayReminder && (
            <div>
              <label className="text-[#A0A0A0] text-sm mb-2 block">Reminder time</label>
              <input
                type="time"
                defaultValue="08:00"
                className="w-full bg-[#2A2A2A] text-white px-4 py-3 rounded-lg"
              />
            </div>
          )}
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-white font-bold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Achievement Alerts</h3>
              <p className="text-[#A0A0A0] text-sm">Celebrate when you unlock new achievements</p>
            </div>
            <button
              onClick={() => setAchievementAlerts(!achievementAlerts)}
              className={`w-12 h-6 rounded-full transition-colors ${
                achievementAlerts ? 'bg-[#FAFF04]' : 'bg-[#2A2A2A]'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  achievementAlerts ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          {achievementAlerts && (
            <div>
              <label className="text-[#A0A0A0] text-sm mb-2 block">Reminder time</label>
              <input
                type="time"
                defaultValue="18:00"
                className="w-full bg-[#2A2A2A] text-white px-4 py-3 rounded-lg"
              />
            </div>
          )}
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-white font-bold mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>Motivational Messages</h3>
              <p className="text-[#A0A0A0] text-sm">Receive daily motivation and tips</p>
            </div>
            <button
              onClick={() => setMotivationalMessages(!motivationalMessages)}
              className={`w-12 h-6 rounded-full transition-colors ${
                motivationalMessages ? 'bg-[#FAFF04]' : 'bg-[#2A2A2A]'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  motivationalMessages ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          {motivationalMessages && (
            <div>
              <label className="text-[#A0A0A0] text-sm mb-2 block">Reminder time</label>
              <input
                type="time"
                defaultValue="07:00"
                className="w-full bg-[#2A2A2A] text-white px-4 py-3 rounded-lg"
              />
            </div>
          )}
        </Card>
      </div>

      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default NotificationsScreen;