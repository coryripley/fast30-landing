import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Dumbbell, Scale, HeartPulse, SquareDashed, Moon, Sparkles, Grip, ArrowRight, ChevronLeft } from 'lucide-react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

interface Goal {
  id: string;
  icon: React.ElementType;
  label: string;
}

interface DraggableGoalItemProps {
  goal: Goal;
  index: number;
  moveGoal: (dragIndex: number, hoverIndex: number) => void;
}

const DraggableGoalItem: React.FC<DraggableGoalItemProps> = ({ goal, index, moveGoal }) => {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = goal.icon;

  const [{ isDragging }, drag] = useDrag({
    type: 'goal',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'goal',
    hover: (item: { index: number }, monitor) => {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset!.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      moveGoal(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  drag(drop(ref));

  return (
    <div
      ref={ref}
      className={`bg-[#2A2A2A] rounded-2xl px-6 py-5 flex items-center gap-4 transition-opacity ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
      style={{ cursor: 'move' }}
    >
      <Icon className="w-5 h-5 text-[#A0A0A0]" />
      <span className="text-[#A0A0A0] text-base flex-1">{goal.label}</span>
      <Grip className="w-5 h-5 text-[#A0A0A0]" />
    </div>
  );
};

const OnboardingHealthGoalsScreen: React.FC = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Shannon';
  
  const [goals, setGoals] = useState<Goal[]>([
    { id: '1', icon: Dumbbell, label: 'Build muscle' },
    { id: '2', icon: Scale, label: 'Lose weight' },
    { id: '3', icon: HeartPulse, label: 'Improve cardiovascular health' },
    { id: '4', icon: Sparkles, label: 'Improve core strength' },
    { id: '5', icon: SquareDashed, label: 'Reduce stress' },
    { id: '6', icon: Moon, label: 'Achieve better sleep' },
  ]);

  const moveGoal = (dragIndex: number, hoverIndex: number) => {
    const draggedGoal = goals[dragIndex];
    const newGoals = [...goals];
    newGoals.splice(dragIndex, 1);
    newGoals.splice(hoverIndex, 0, draggedGoal);
    setGoals(newGoals);
  };

  const handleContinue = () => {
    // Save health goals to localStorage
    localStorage.setItem('healthGoals', JSON.stringify(goals));
    
    // Mark onboarding as complete
    localStorage.setItem('onboardingComplete', 'true');
    
    // Navigate to home
    navigate('/home');
  };

  const handleSkip = () => {
    // Mark onboarding as complete even if skipping goals
    localStorage.setItem('onboardingComplete', 'true');
    
    // Navigate to home
    navigate('/home');
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-black px-5 pt-12 pb-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={handleSkip}
            className="flex items-center gap-2 text-[#A0A0A0] hover:text-white text-sm transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
          
          <button className="p-0">
            <div className="w-6 h-6" />
          </button>
        </div>

        {/* Title */}
        <h1 
          className="text-[32px] leading-[1.1] mb-4" 
          style={{ fontFamily: "'Monument Extended', sans-serif", fontWeight: 400 }}
        >
          What Are Your Goals?
        </h1>
        
        <p className="text-[#A0A0A0] text-sm mb-6 leading-relaxed">
          Drag and order your health goals by priority. We'll send you daily motivational tips to keep you on track!
        </p>

        {/* Goals List */}
        <div className="space-y-3 mb-4">
          {goals.map((goal, index) => (
            <DraggableGoalItem
              key={goal.id}
              goal={goal}
              index={index}
              moveGoal={moveGoal}
            />
          ))}
        </div>

        {/* Notification Text */}
        <p className="text-[#808080] text-xs text-center mb-6">
          Notification and reminders must be set and on.
        </p>

        {/* Continue Button */}
        <div className="flex items-center justify-end gap-4 mb-4">
          <button
            onClick={handleContinue}
            className="flex items-center gap-3 group"
          >
            <span className="text-[#FAFF04] font-medium text-lg">Let's Go!</span>
            <div className="w-11 h-11 bg-[#FAFF04] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowRight className="w-6 h-6 text-black" />
            </div>
          </button>
        </div>

        {/* Skip Link */}
        <div className="text-center">
          <button
            onClick={handleSkip}
            className="text-[#A0A0A0] text-sm hover:text-white transition-colors"
          >
            Skip for now
          </button>
        </div>
      </div>
    </DndProvider>
  );
};

export default OnboardingHealthGoalsScreen;