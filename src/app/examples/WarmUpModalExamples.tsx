/**
 * WARM-UP MODAL USAGE EXAMPLES
 * 
 * This file demonstrates how to use the WarmUpModal component
 * across different FAST30 apps for various exercise types.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import WarmUpModal from '../components/WarmUpModal';

// ============================================
// EXAMPLE 1: PULL-UPS APP (Default Usage)
// ============================================
const PullUpsExample = () => {
  const [isWarmUpOpen, setIsWarmUpOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <button onClick={() => setIsWarmUpOpen(true)}>
        View Warm-Up Tips
      </button>

      <WarmUpModal
        isOpen={isWarmUpOpen}
        onClose={() => setIsWarmUpOpen(false)}
        onViewExercises={() => {
          setIsWarmUpOpen(false);
          navigate('/warm-up-exercises');
        }}
        // Uses default pull-ups warm-up content
      />
    </>
  );
};

// ============================================
// EXAMPLE 2: PUSH-UPS APP (Custom Content)
// ============================================
const PushUpsExample = () => {
  const [isWarmUpOpen, setIsWarmUpOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <button onClick={() => setIsWarmUpOpen(true)}>
        View Warm-Up Tips
      </button>

      <WarmUpModal
        isOpen={isWarmUpOpen}
        onClose={() => setIsWarmUpOpen(false)}
        onViewExercises={() => {
          setIsWarmUpOpen(false);
          navigate('/warm-up-exercises');
        }}
        title="Be Sure To Warm Up"
        description="Always start with a 5-10 minute warm-up to prepare your muscles and joints. Include:"
        warmUpItems={[
          'Arm Circles & Shoulder Rolls',
          'Band Pull Aparts',
          'Wrist & Elbow Mobility',
          'Light Push-Ups on Knees',
          'Plank Hold (20-30 seconds)'
        ]}
        buttonText="Warm-Up Exercises"
      />
    </>
  );
};

// ============================================
// EXAMPLE 3: SIT-UPS APP (Custom Content)
// ============================================
const SitUpsExample = () => {
  const [isWarmUpOpen, setIsWarmUpOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <button onClick={() => setIsWarmUpOpen(true)}>
        View Warm-Up Tips
      </button>

      <WarmUpModal
        isOpen={isWarmUpOpen}
        onClose={() => setIsWarmUpOpen(false)}
        onViewExercises={() => {
          setIsWarmUpOpen(false);
          navigate('/warm-up-exercises');
        }}
        title="Be Sure To Warm Up"
        description="Always start with a 5-10 minute warm-up to prepare your core and lower back. Include:"
        warmUpItems={[
          'Cat-Cow Stretches',
          'Pelvic Tilts',
          'Hip Circles',
          'Dead Bug Exercise',
          'Bird Dog Hold'
        ]}
        buttonText="Warm-Up Exercises"
      />
    </>
  );
};

// ============================================
// EXAMPLE 4: BURPEES APP (Custom Content)
// ============================================
const BurpeesExample = () => {
  const [isWarmUpOpen, setIsWarmUpOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <button onClick={() => setIsWarmUpOpen(true)}>
        View Warm-Up Tips
      </button>

      <WarmUpModal
        isOpen={isWarmUpOpen}
        onClose={() => setIsWarmUpOpen(false)}
        onViewExercises={() => {
          setIsWarmUpOpen(false);
          navigate('/warm-up-exercises');
        }}
        title="Be Sure To Warm Up"
        description="Always start with a 5-10 minute warm-up for full-body preparation. Include:"
        warmUpItems={[
          'Jumping Jacks',
          'High Knees',
          'Arm Circles & Shoulder Rolls',
          'Inchworms',
          'Dynamic Leg Swings'
        ]}
        buttonText="Warm-Up Exercises"
      />
    </>
  );
};

// ============================================
// EXAMPLE 5: SQUATS APP (Custom Content)
// ============================================
const SquatsExample = () => {
  const [isWarmUpOpen, setIsWarmUpOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <button onClick={() => setIsWarmUpOpen(true)}>
        View Warm-Up Tips
      </button>

      <WarmUpModal
        isOpen={isWarmUpOpen}
        onClose={() => setIsWarmUpOpen(false)}
        onViewExercises={() => {
          setIsWarmUpOpen(false);
          navigate('/warm-up-exercises');
        }}
        title="Be Sure To Warm Up"
        description="Always start with a 5-10 minute warm-up to prepare your legs and hips. Include:"
        warmUpItems={[
          'Leg Swings (Forward/Back)',
          'Hip Circles',
          'Bodyweight Squats',
          'Walking Lunges',
          'Ankle Mobility Exercises'
        ]}
        buttonText="Warm-Up Exercises"
      />
    </>
  );
};

// ============================================
// EXAMPLE 6: WITHOUT BUTTON (Info Only)
// ============================================
const InfoOnlyExample = () => {
  const [isWarmUpOpen, setIsWarmUpOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsWarmUpOpen(true)}>
        View Warm-Up Tips
      </button>

      <WarmUpModal
        isOpen={isWarmUpOpen}
        onClose={() => setIsWarmUpOpen(false)}
        // Don't pass onViewExercises to hide the button
      />
    </>
  );
};

// ============================================
// EXAMPLE 7: SHOW ON FIRST WORKOUT
// ============================================
const FirstWorkoutExample = () => {
  const [isWarmUpOpen, setIsWarmUpOpen] = useState(false);
  const navigate = useNavigate();

  // Show modal automatically on component mount (first workout)
  React.useEffect(() => {
    const hasSeenWarmUp = localStorage.getItem('hasSeenWarmUp');
    if (!hasSeenWarmUp) {
      setIsWarmUpOpen(true);
      localStorage.setItem('hasSeenWarmUp', 'true');
    }
  }, []);

  return (
    <WarmUpModal
      isOpen={isWarmUpOpen}
      onClose={() => setIsWarmUpOpen(false)}
      onViewExercises={() => {
        setIsWarmUpOpen(false);
        navigate('/warm-up-exercises');
      }}
    />
  );
};

// ============================================
// EXAMPLE 8: INTEGRATED IN ACTIVE WORKOUT
// ============================================
const ActiveWorkoutWithWarmUpExample = () => {
  const [isWarmUpOpen, setIsWarmUpOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black p-5">
      {/* Warm-up button in header */}
      <button 
        onClick={() => setIsWarmUpOpen(true)}
        className="text-[#FAFF04] text-sm underline"
      >
        View Warm-Up Tips
      </button>

      {/* Your workout content here */}

      <WarmUpModal
        isOpen={isWarmUpOpen}
        onClose={() => setIsWarmUpOpen(false)}
        onViewExercises={() => {
          setIsWarmUpOpen(false);
          navigate('/warm-up-exercises');
        }}
      />
    </div>
  );
};

export {
  PullUpsExample,
  PushUpsExample,
  SitUpsExample,
  BurpeesExample,
  SquatsExample,
  InfoOnlyExample,
  FirstWorkoutExample,
  ActiveWorkoutWithWarmUpExample
};