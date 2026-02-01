import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import CoverScreen from './screens/CoverScreen';
import OnboardingScreen1 from './screens/OnboardingScreen1';
import OnboardingScreen2 from './screens/OnboardingScreen2';
import OnboardingPhysicalStatusScreen from './screens/OnboardingPhysicalStatusScreen';
import OnboardingHealthGoalsScreen from './screens/OnboardingHealthGoalsScreen';
import SignInScreen from './screens/SignInScreen';
import SignUpScreen from './screens/SignUpScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import StatsScreen from './screens/StatsScreen';
import ScheduleScreen from './screens/ScheduleScreen';
import WorkoutScreen from './screens/WorkoutScreen';
import ActiveWorkoutScreen from './screens/ActiveWorkoutScreen';
import AchievementsScreen from './screens/AchievementsScreen';
import AchievementDetailScreen from './screens/AchievementDetailScreen';
import ProfileScreen from './screens/ProfileScreen';
import AccountInfoScreen from './screens/AccountInfoScreen';
import PhysicalStatusScreen from './screens/PhysicalStatusScreen';
import HealthGoalsScreen from './screens/HealthGoalsScreen';
import SettingsScreen from './screens/SettingsScreen';
import FAQScreen from './screens/FAQScreen';
import MoreFast30AppsScreen from './screens/MoreFast30AppsScreen';
import HowToScreen from './screens/HowToScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import HelpSupportScreen from './screens/HelpSupportScreen';
import RateUsScreen from './screens/RateUsScreen';
import SendFeedbackScreen from './screens/SendFeedbackScreen';
import LegalDisclaimerScreen from './screens/LegalDisclaimerScreen';
import PrivacyPolicyScreen from './screens/PrivacyPolicyScreen';
import PrivacySecurityScreen from './screens/PrivacySecurityScreen';
import TermsOfServiceScreen from './screens/TermsOfServiceScreen';
import UpdateProfileImageScreen from './screens/UpdateProfileImageScreen';
import JournalScreen from './screens/JournalScreen';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<CoverScreen />} />
        <Route path="/onboarding-1" element={<OnboardingScreen1 />} />
        <Route path="/onboarding-2" element={<OnboardingScreen2 />} />
        <Route path="/onboarding-physical-status" element={<OnboardingPhysicalStatusScreen />} />
        <Route path="/onboarding-health-goals" element={<OnboardingHealthGoalsScreen />} />
        <Route path="/achievement-detail" element={<AchievementDetailScreen />} />
        <Route element={<Layout />}>
          <Route path="/sign-in" element={<SignInScreen />} />
          <Route path="/sign-up" element={<SignUpScreen />} />
          <Route path="/forgot-password" element={<ForgotPasswordScreen />} />
          <Route path="/home" element={<StatsScreen />} />
          <Route path="/schedule" element={<ScheduleScreen />} />
          <Route path="/workout" element={<WorkoutScreen />} />
          <Route path="/active-workout" element={<ActiveWorkoutScreen />} />
          <Route path="/achievements" element={<AchievementsScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/account-info" element={<AccountInfoScreen />} />
          <Route path="/physical-status" element={<PhysicalStatusScreen />} />
          <Route path="/health-goals" element={<HealthGoalsScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/faq" element={<FAQScreen />} />
          <Route path="/more-fast30-apps" element={<MoreFast30AppsScreen />} />
          <Route path="/how-to" element={<HowToScreen />} />
          <Route path="/notifications" element={<NotificationsScreen />} />
          <Route path="/privacy-security" element={<PrivacySecurityScreen />} />
          <Route path="/help-support" element={<HelpSupportScreen />} />
          <Route path="/rate-us" element={<RateUsScreen />} />
          <Route path="/send-feedback" element={<SendFeedbackScreen />} />
          <Route path="/legal-disclaimer" element={<LegalDisclaimerScreen />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyScreen />} />
          <Route path="/terms-of-service" element={<TermsOfServiceScreen />} />
          <Route path="/update-profile-image" element={<UpdateProfileImageScreen />} />
          <Route path="/journal" element={<JournalScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;