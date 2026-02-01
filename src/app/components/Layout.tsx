import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Home, BarChart3, CalendarDays, CalendarHeart, User, Settings, Award } from 'lucide-react';

const Layout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const isActive = (path: string) => {
    // Check for exact path match
    if (location.pathname === path) return true;
    
    // Profile-related pages should highlight the Profile nav item
    if (path === '/profile' && (
      location.pathname === '/account-info' ||
      location.pathname === '/physical-status' ||
      location.pathname === '/health-goals' ||
      location.pathname === '/more-fast30-apps' ||
      location.pathname === '/faq'
    )) {
      return true;
    }

    // Settings-related pages should highlight the Settings nav item
    if (path === '/settings' && (
      location.pathname === '/more-fast30-apps'
    )) {
      return true;
    }
    
    return false;
  };
  
  const navItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/schedule', icon: CalendarDays, label: 'Schedule' },
    { path: '/workout', icon: CalendarHeart, label: 'Workout' },
    { path: '/achievements', icon: Award, label: 'Achievements' },
    { path: '/profile', icon: User, label: 'Profile' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];
  
  // Hide nav on auth screens
  const hideNav = [
    '/',
    '/sign-in',
    '/sign-up',
    '/forgot-password',
    '/reset-password',
    '/onboarding',
  ].includes(location.pathname);
  
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <div className="max-w-md mx-auto min-h-screen relative pb-20">
        <Outlet />
        
        {!hideNav && (
          <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#1A1A1A] border-t border-[#2A2A2A]">
            <div className="flex justify-around items-center h-16 px-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                
                return (
                  <button
                    key={item.path}
                    onClick={() => {
                      if (item.path === '/achievements') {
                        // Store the current page before navigating to achievements
                        sessionStorage.setItem('achievementsReturnPath', location.pathname);
                      }
                      navigate(item.path);
                    }}
                    className="flex flex-col items-center gap-1 flex-1"
                  >
                    <Icon
                      className={`w-[14px] h-[14px] ${
                        active ? 'text-[#FAFF04]' : 'text-[#A0A0A0]'
                      }`}
                    />
                    <span
                      className={`text-[8px] pb-[10px] ${
                        active ? 'text-[#FAFF04]' : 'text-[#A0A0A0]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Layout;