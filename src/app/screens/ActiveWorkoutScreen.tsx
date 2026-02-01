import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { ChevronLeft, Play, Check, X, ChevronRight, Menu, Pause, CheckCircle, Clock, Loader, ChevronUp, ChevronDown } from 'lucide-react';
import Card from '../components/Card';
import { completeWorkout, getWorkoutProgress, getCurrentDay } from '../utils/workoutProgress';
import { getWorkoutForDay } from '../data/workoutPrograms';
import { APP_CONFIG } from '../../config/app-config';

interface WorkoutStep {
  type: 'warmup' | 'set' | 'rest' | 'complete';
  setNumber?: number;
  reps?: number;
  duration?: number;
}

const ActiveWorkoutScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Try to get data from location.state first, then fall back to localStorage
  let workoutData = location.state || null;
  
  if (!workoutData) {
    const storedData = localStorage.getItem('activeWorkoutData');
    if (storedData) {
      try {
        workoutData = JSON.parse(storedData);
        console.log('Loaded workout data from localStorage:', workoutData);
      } catch (e) {
        console.error('Failed to parse stored workout data:', e);
      }
    }
  }
  
  // If still no data, fetch it directly from workout progress
  if (!workoutData) {
    console.log('No workout data from state or localStorage, fetching from progress...');
    const progress = getWorkoutProgress();
    const currentDay = getCurrentDay(progress);
    const currentDayWorkout = getWorkoutForDay(progress.difficultyLevel, currentDay);
    
    if (currentDayWorkout) {
      workoutData = {
        day: currentDayWorkout.day,
        totalAmount: currentDayWorkout.totalAmount,
        breakdown: currentDayWorkout.sets.map(s => s.amount),
        month: 1,
        session: progress.completedDays.length + 1,
        level: progress.difficultyLevel
      };
      console.log('Fetched workout data from progress:', workoutData);
    } else {
      console.error('Could not fetch workout data!');
    }
  }
  
  const { day, totalAmount, breakdown, month, session } = workoutData || {};
  
  // Debug: log the data to console
  useEffect(() => {
    console.log('ActiveWorkoutScreen received:', { day, totalAmount, breakdown, month, session });
  }, []);
  
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [timer, setTimer] = useState<number>(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showWarmUpModal, setShowWarmUpModal] = useState(false);
  const [expandedExercise, setExpandedExercise] = useState<number | null>(null);
  
  // Build workout steps
  const workoutSteps: WorkoutStep[] = [
    { type: 'warmup', duration: 300 }, // 5 minutes
  ];
  
  // Safety check: ensure breakdown exists and is an array
  if (breakdown && Array.isArray(breakdown) && breakdown.length > 0) {
    breakdown.forEach((reps: number, index: number) => {
      workoutSteps.push({ type: 'set', setNumber: index + 1, reps });
      if (index < breakdown.length - 1) {
        workoutSteps.push({ type: 'rest', duration: 120 }); // 2 minutes
      }
    });
  } else {
    console.error('No breakdown data received or breakdown is not an array:', breakdown);
  }
  
  workoutSteps.push({ type: 'complete' });
  
  const currentStep = workoutSteps[currentStepIndex];
  
  // Initialize timer when step changes
  useEffect(() => {
    const step = workoutSteps[currentStepIndex];
    if (step?.type === 'warmup' || step?.type === 'rest') {
      setTimer(step.duration || 0);
      setIsTimerActive(false);
    }
  }, [currentStepIndex]);
  
  // Timer countdown effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isTimerActive) {
      interval = setInterval(() => {
        setTimer((prevTimer) => {
          if (prevTimer <= 1) {
            setIsTimerActive(false);
            return 0;
          }
          return prevTimer - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerActive]);
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  const handleStartTimer = () => {
    setIsTimerActive(true);
  };
  
  const handleSkipStep = () => {
    setIsTimerActive(false);
    setCompletedSteps([...completedSteps, currentStepIndex]);
    setCurrentStepIndex(currentStepIndex + 1);
  };
  
  const handleCompleteStep = () => {
    setIsTimerActive(false);
    setCompletedSteps([...completedSteps, currentStepIndex]);
    setCurrentStepIndex(currentStepIndex + 1);
  };
  
  const handleFinishWorkout = () => {
    // Mark the workout as complete
    if (day) {
      completeWorkout(day);
    }
    navigate('/workout');
  };
  
  const handleQuit = () => {
    navigate('/workout');
  };
  
  const warmUpExercises = [
    {
      name: 'Arm Circles & Arm Swings',
      description: 'Small, controlled circles forward and backward, gradually increasing size, then big horizontal swings across the chest to open up the shoulders.',
      reps: '10-15 reps each way'
    },
    {
      name: 'Shoulder Rolls',
      description: 'Roll shoulders up, back, and down in smooth, large circles to loosen the upper back and traps.',
      reps: '10 reps back, 10 reps forward'
    },
    {
      name: 'Wrist Circles & Stretches',
      description: 'Gently rotate wrists in both directions, then stretch them by pulling fingers back and forth to prepare for weight-bearing.',
      reps: '15-30 seconds each'
    },
    {
      name: 'T-Spine Rotations (Cat-Cow variation)',
      description: 'On your hands and knees, reach one arm under your chest, rotating your spine, then open up to the ceiling.',
      reps: '5-10 reps per side'
    },
    {
      name: 'Scapular Push-Ups (Plank Position)',
      description: 'In a high plank, keep arms straight and just let your chest sink between your shoulder blades (retraction), then push up to squeeze them together (protraction).',
      reps: '10-15 reps'
    }
  ];
  
  const toggleExercise = (index: number) => {
    setExpandedExercise(expandedExercise === index ? null : index);
  };
  
  if (currentStep?.type === 'complete') {
    return (
      <div className="min-h-screen bg-black px-5 pt-12 pb-24 flex flex-col items-center justify-center">
        <div className="w-24 h-24 rounded-full bg-[#FAFF04] flex items-center justify-center mb-6">
          <CheckCircle className="w-12 h-12 text-black" />
        </div>
        
        <h1 
          className="text-[32px] leading-[1.1] mb-4 text-center" 
          style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
        >
          Workout<br />complete!
        </h1>
        
        <p className="text-[#A0A0A0] text-center mb-8">
          Great job! You completed {totalAmount} {APP_CONFIG.exerciseType} today.
        </p>
        
        <button 
          onClick={handleFinishWorkout}
          className="w-full max-w-sm bg-[#FAFF04] text-black hover:bg-[#E8ED04] py-4 px-6 rounded-full font-medium transition-colors"
        >
          Back To Workouts
        </button>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-black px-5 pt-12 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={handleQuit}
          className="flex items-center gap-2 text-[#A0A0A0] text-sm"
        >
          <X className="w-4 h-4" />
          Quit
        </button>
        
        <div className="text-sm text-[#A0A0A0]">
          Session {session}/25
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="h-2 bg-[#1A1A1A] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#FAFF04] transition-all duration-700 ease-out"
            style={{ width: `${(currentStepIndex / workoutSteps.length) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-[#A0A0A0]">
          <span>Month {month} - Day {day}</span>
          <span>{currentStepIndex}/{workoutSteps.length}</span>
        </div>
      </div>
      
      {/* Current Step Display */}
      <div className="mb-8">
        {currentStep?.type === 'warmup' && (
          <>
            <div className="text-center mb-8">
              <div className="text-sm text-[#A0A0A0] mb-2">Get Ready</div>
              <h1 
                className="text-[32px] leading-[1.1] mb-4" 
                style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
              >
                Warm Up
              </h1>
            </div>
            
            <Card className="mb-6 bg-gradient-to-br from-[#FAFF04] to-[#D4DD04]">
              <div className="text-center text-black py-8">
                <div className="text-7xl font-black mb-2 tabular-nums">{formatTime(timer)}</div>
                <div className="text-sm opacity-80">Minutes Remaining</div>
              </div>
            </Card>
            
            {!isTimerActive && timer > 0 && (
              <button 
                onClick={handleStartTimer}
                className="w-full mb-3 bg-[#FAFF04] text-black hover:bg-[#E8ED04] py-4 px-6 rounded-full font-medium transition-colors"
              >
                Start Warm Up
              </button>
            )}
            
            <button
              onClick={() => setShowWarmUpModal(true)}
              className="w-full text-center text-[#FAFF04] text-sm underline mb-3 hover:text-[#D4DD04] transition-colors"
            >
              View Warm-Up Exercises
            </button>
            
            {isTimerActive && (
              <button 
                onClick={handleSkipStep}
                className="w-full mb-3 bg-[#2A2A2A] text-white hover:bg-[#3A3A3A] py-4 px-6 rounded-full font-medium transition-colors"
              >
                Skip Warm Up
              </button>
            )}
            
            {timer === 0 && (
              <button 
                onClick={handleCompleteStep}
                className="w-full mb-3 bg-[#FAFF04] text-black hover:bg-[#E8ED04] py-4 px-6 rounded-full font-medium transition-colors"
              >
                Continue
              </button>
            )}
          </>
        )}
        
        {currentStep?.type === 'set' && (
          <>
            <div className="text-center mb-8">
              <div className="text-sm text-[#A0A0A0] mb-2">Set {currentStep.setNumber}/{breakdown?.length}</div>
              <h1 
                className="text-[48px] leading-[1.1] mb-4" 
                style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
              >
                {currentStep.reps}<br />
                <span className="text-[24px]">{APP_CONFIG.exerciseType}</span>
              </h1>
            </div>
            
            <Card className="mb-6 bg-gradient-to-br from-[#FAFF04] to-[#D4DD04]">
              <div className="text-center text-black py-12">
                <div className="text-8xl font-black mb-2">{currentStep.reps}</div>
                <div className="text-lg">Reps</div>
              </div>
            </Card>
            
            <button 
              onClick={handleCompleteStep}
              className="w-full mb-3 bg-[#FAFF04] text-black hover:bg-[#E8ED04] py-4 px-6 rounded-full font-medium transition-colors flex items-center justify-center gap-3"
            >
              <CheckCircle className="w-5 h-5" />
              Complete Set
            </button>
          </>
        )}
        
        {currentStep?.type === 'rest' && (
          <>
            <div className="text-center mb-8">
              <div className="text-sm text-[#A0A0A0] mb-2">Take A Break</div>
              <h1 
                className="text-[32px] leading-[1.1] mb-4" 
                style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
              >
                Rest
              </h1>
            </div>
            
            <Card variant="dark" className="mb-6 border border-[#2A2A2A]">
              <div className="text-center py-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Clock className="w-8 h-8 text-[#FAFF04]" />
                </div>
                <div className="text-7xl font-black mb-2 tabular-nums">{formatTime(timer)}</div>
                <div className="text-sm text-[#A0A0A0]">Seconds Remaining</div>
              </div>
            </Card>
            
            {!isTimerActive && timer > 0 && (
              <button 
                onClick={handleStartTimer}
                className="w-full mb-3 bg-[#2A2A2A] text-white hover:bg-[#3A3A3A] py-4 px-6 rounded-full font-medium transition-colors"
              >
                Start Rest Timer
              </button>
            )}
            
            {isTimerActive && (
              <button 
                onClick={handleSkipStep}
                className="w-full mb-3 bg-[#2A2A2A] text-white hover:bg-[#3A3A3A] py-4 px-6 rounded-full font-medium transition-colors"
              >
                Skip Rest
              </button>
            )}
            
            {timer === 0 && (
              <button 
                onClick={handleCompleteStep}
                className="w-full mb-3 bg-[#FAFF04] text-black hover:bg-[#E8ED04] py-4 px-6 rounded-full font-medium transition-colors"
              >
                Continue To Next Set
              </button>
            )}
          </>
        )}
      </div>
      
      {/* Workout Steps Overview */}
      <div className="space-y-2 mb-32 mt-8">
        <h3 className="text-sm text-[#A0A0A0] mb-3">Workout Steps</h3>
        {workoutSteps.map((step, index) => {
          const isCompleted = completedSteps.includes(index);
          const isCurrent = index === currentStepIndex;
          
          return (
            <Card 
              key={index} 
              variant="dark" 
              className={`border transition-all ${
                isCurrent 
                  ? 'border-[#FAFF04] bg-[#FAFF04]/10' 
                  : isCompleted 
                    ? 'border-[#2A2A2A] bg-[#1A1A1A]/50' 
                    : 'border-[#1A1A1A]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {isCompleted ? (
                    <CheckCircle className="w-5 h-5 text-[#FAFF04]" />
                  ) : (
                    <>
                      {step.type === 'warmup' && <Clock className={`w-5 h-5 ${isCurrent ? 'text-[#FAFF04]' : 'text-[#A0A0A0]'}`} />}
                      {step.type === 'set' && <Loader className={`w-5 h-5 ${isCurrent ? 'text-[#FAFF04]' : 'text-[#A0A0A0]'}`} />}
                      {step.type === 'rest' && <Clock className={`w-5 h-5 ${isCurrent ? 'text-[#FAFF04]' : 'text-[#A0A0A0]'}`} />}
                      {step.type === 'complete' && <CheckCircle className={`w-5 h-5 ${isCurrent ? 'text-[#FAFF04]' : 'text-[#A0A0A0]'}`} />}
                    </>
                  )}
                  <span className={`text-sm ${
                    isCurrent 
                      ? 'text-[#FAFF04]' 
                      : isCompleted 
                        ? 'text-[#505050] line-through' 
                        : 'text-[#A0A0A0]'
                  }`}>
                    {step.type === 'warmup' && 'Warm Up'}
                    {step.type === 'set' && `Set ${step.setNumber}: ${APP_CONFIG.exerciseType}`}
                    {step.type === 'rest' && 'Rest'}
                    {step.type === 'complete' && 'Finish'}
                  </span>
                </div>
                <span className={`text-sm ${
                  isCurrent 
                    ? 'text-[#FAFF04]' 
                    : isCompleted 
                      ? 'text-[#505050]' 
                      : 'text-[#A0A0A0]'
                }`}>
                  {step.type === 'warmup' && `${formatTime(step.duration || 0)} min`}
                  {step.type === 'set' && `${step.reps} reps`}
                  {step.type === 'rest' && `${formatTime(step.duration || 0)} min`}
                </span>
              </div>
            </Card>
          );
        })}
      </div>
      
      {/* Bottom Action Buttons */}
      <div className="fixed bottom-20 left-0 right-0 px-5 pb-5 bg-gradient-to-t from-black via-black to-transparent pt-8">
        <div className="flex gap-3">
          <button 
            onClick={handleQuit}
            className="flex-1 bg-[#2A2A2A] text-white hover:bg-[#3A3A3A] py-4 px-6 rounded-full font-medium transition-colors"
          >
            End
          </button>
          <button 
            onClick={handleCompleteStep}
            className="flex-1 bg-[#FAFF04] text-black hover:bg-[#E8ED04] py-4 px-6 rounded-full font-medium transition-colors"
          >
            Done
          </button>
        </div>
      </div>
      
      {/* Warm-Up Exercises Modal */}
      {showWarmUpModal && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowWarmUpModal(false)}
        >
          <div 
            className="bg-[#252525] rounded-3xl w-full md:max-w-2xl max-h-[85vh] overflow-hidden p-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-4">
              <h2 
                className="text-white text-2xl" 
                style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
              >
                Warm-Up Exercises
              </h2>
              <button 
                onClick={() => setShowWarmUpModal(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            
            {/* Exercises List - Black Container */}
            <div className="bg-black rounded-2xl p-4 mb-4 max-h-[60vh] overflow-y-auto">
              <div className="space-y-3">
                {warmUpExercises.map((exercise, index) => (
                  <div 
                    key={index}
                    className="bg-[#1A1A1A] rounded-lg overflow-hidden border border-[#2A2A2A]"
                  >
                    <button
                      onClick={() => toggleExercise(index)}
                      className="w-full px-4 py-4 flex items-center justify-between hover:bg-[#2A2A2A]/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#FAFF04] flex items-center justify-center flex-shrink-0">
                          <span className="text-black font-black text-sm flex items-center justify-center" style={{ lineHeight: '0', height: '100%' }}>{index + 1}</span>
                        </div>
                        <span className="text-white text-left font-medium">{exercise.name}</span>
                      </div>
                      {expandedExercise === index ? (
                        <ChevronUp className="w-5 h-5 text-[#FAFF04] flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#A0A0A0] flex-shrink-0" />
                      )}
                    </button>
                    
                    {expandedExercise === index && (
                      <div className="px-4 pb-4 space-y-3 border-t border-[#2A2A2A]">
                        <p className="text-[#A0A0A0] text-sm pt-3 leading-relaxed">{exercise.description}</p>
                        <div className="bg-[#FAFF04] rounded-lg px-3 py-2">
                          <span className="text-black text-sm font-bold">{exercise.reps}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Modal Footer */}
            <button
              onClick={() => setShowWarmUpModal(false)}
              className="w-full bg-[#FAFF04] text-black px-6 py-4 rounded-xl font-bold hover:bg-[#E0E600] transition-colors"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveWorkoutScreen;