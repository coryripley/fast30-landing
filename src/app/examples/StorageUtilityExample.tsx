/**
 * EXAMPLE: How to Use the Storage Utility
 * 
 * This example shows how to migrate from localStorage to the storage utility.
 * Copy these patterns when converting your code.
 */

import React, { useState, useEffect } from 'react';
import { getStorageItem, setStorageItem, STORAGE_KEYS } from '../utils/storage';

// ============================================================================
// BEFORE (using localStorage directly - WEB ONLY)
// ============================================================================

const BadExampleComponent_OLD = () => {
  const [userName, setUserName] = useState('');
  const [age, setAge] = useState(0);
  
  // ❌ BAD: Direct localStorage usage (won't work in native app)
  useEffect(() => {
    const name = localStorage.getItem('userName');
    const userAge = localStorage.getItem('userAge');
    
    if (name) setUserName(name);
    if (userAge) setAge(parseInt(userAge));
  }, []);
  
  const handleSave = () => {
    // ❌ BAD: Direct localStorage usage
    localStorage.setItem('userName', userName);
    localStorage.setItem('userAge', age.toString());
  };
  
  return (
    <div>
      <input value={userName} onChange={(e) => setUserName(e.target.value)} />
      <input type="number" value={age} onChange={(e) => setAge(parseInt(e.target.value))} />
      <button onClick={handleSave}>Save</button>
    </div>
  );
};

// ============================================================================
// AFTER (using storage utility - WORKS ON WEB AND NATIVE)
// ============================================================================

const GoodExampleComponent = () => {
  const [userName, setUserName] = useState('');
  const [age, setAge] = useState(0);
  const [loading, setLoading] = useState(true);
  
  // ✅ GOOD: Using storage utility (works everywhere)
  useEffect(() => {
    const loadData = async () => {
      try {
        // Use STORAGE_KEYS constant to avoid typos
        const name = await getStorageItem<string>(STORAGE_KEYS.USER_NAME, 'Shannon');
        const userAge = await getStorageItem<number>(STORAGE_KEYS.USER_AGE, 25);
        
        if (name) setUserName(name);
        if (userAge) setAge(userAge);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);
  
  const handleSave = async () => {
    try {
      // Storage utility handles serialization automatically
      await setStorageItem(STORAGE_KEYS.USER_NAME, userName);
      await setStorageItem(STORAGE_KEYS.USER_AGE, age);
      
      console.log('Data saved successfully!');
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  return (
    <div>
      <input value={userName} onChange={(e) => setUserName(e.target.value)} />
      <input type="number" value={age} onChange={(e) => setAge(parseInt(e.target.value))} />
      <button onClick={handleSave}>Save</button>
    </div>
  );
};

// ============================================================================
// EXAMPLE: Complex Data (Arrays, Objects)
// ============================================================================

interface WorkoutProgress {
  day: number;
  completed: boolean;
  reps: number;
  date: string;
}

const WorkoutProgressExample = () => {
  const [progress, setProgress] = useState<WorkoutProgress[]>([]);
  
  // ✅ Load array of objects
  useEffect(() => {
    const loadProgress = async () => {
      const savedProgress = await getStorageItem<WorkoutProgress[]>(
        STORAGE_KEYS.WORKOUT_PROGRESS,
        [] // Default to empty array
      );
      
      if (savedProgress) {
        setProgress(savedProgress);
      }
    };
    
    loadProgress();
  }, []);
  
  // ✅ Save array of objects
  const saveProgress = async (newProgress: WorkoutProgress[]) => {
    await setStorageItem(STORAGE_KEYS.WORKOUT_PROGRESS, newProgress);
    setProgress(newProgress);
  };
  
  const completeDay = async (day: number, reps: number) => {
    const newProgress = [
      ...progress,
      {
        day,
        completed: true,
        reps,
        date: new Date().toISOString(),
      },
    ];
    
    await saveProgress(newProgress);
  };
  
  return (
    <div>
      {progress.map((p) => (
        <div key={p.day}>
          Day {p.day}: {p.completed ? '✅' : '⏳'} ({p.reps} reps)
        </div>
      ))}
    </div>
  );
};

// ============================================================================
// EXAMPLE: Multiple Storage Operations
// ============================================================================

const OnboardingExample = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState(0);
  const [weight, setWeight] = useState(0);
  const [goals, setGoals] = useState<string[]>([]);
  
  // ✅ Save multiple values at once
  const handleComplete = async () => {
    try {
      // All operations happen in parallel for better performance
      await Promise.all([
        setStorageItem(STORAGE_KEYS.USER_NAME, name),
        setStorageItem(STORAGE_KEYS.USER_AGE, age),
        setStorageItem(STORAGE_KEYS.USER_WEIGHT, weight),
        setStorageItem(STORAGE_KEYS.HEALTH_GOALS, goals),
        setStorageItem(STORAGE_KEYS.ONBOARDING_COMPLETE, true),
      ]);
      
      console.log('Onboarding complete!');
      // Navigate to dashboard
    } catch (error) {
      console.error('Error saving onboarding data:', error);
    }
  };
  
  return (
    <div>
      {/* Form fields... */}
      <button onClick={handleComplete}>Complete Onboarding</button>
    </div>
  );
};

// ============================================================================
// EXAMPLE: Checking if User Has Completed Onboarding
// ============================================================================

const AppExample = () => {
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const checkOnboarding = async () => {
      const complete = await getStorageItem<boolean>(
        STORAGE_KEYS.ONBOARDING_COMPLETE,
        false // Default to false if not set
      );
      
      setOnboardingComplete(complete || false);
      setLoading(false);
    };
    
    checkOnboarding();
  }, []);
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  return (
    <div>
      {onboardingComplete ? (
        <div>Welcome back!</div>
      ) : (
        <div>Please complete onboarding</div>
      )}
    </div>
  );
};

// ============================================================================
// PATTERNS TO FOLLOW
// ============================================================================

/**
 * ✅ DO:
 * - Always use async/await with storage functions
 * - Use STORAGE_KEYS constants (prevents typos)
 * - Provide default values to getStorageItem
 * - Handle errors with try/catch
 * - Show loading states while fetching data
 * 
 * ❌ DON'T:
 * - Use localStorage directly (won't work on native)
 * - Forget async/await (will cause bugs)
 * - Use string literals for keys (use STORAGE_KEYS)
 * - Assume data exists (always provide defaults)
 * - Forget error handling
 */

// ============================================================================
// SEARCH & REPLACE PATTERNS
// ============================================================================

/**
 * When converting your code, search for these patterns:
 * 
 * PATTERN 1: Simple get
 * FIND:    localStorage.getItem('userName')
 * REPLACE: await getStorageItem(STORAGE_KEYS.USER_NAME, 'Shannon')
 * 
 * PATTERN 2: Simple set
 * FIND:    localStorage.setItem('userName', name)
 * REPLACE: await setStorageItem(STORAGE_KEYS.USER_NAME, name)
 * 
 * PATTERN 3: JSON parse
 * FIND:    JSON.parse(localStorage.getItem('goals'))
 * REPLACE: await getStorageItem(STORAGE_KEYS.HEALTH_GOALS, [])
 * 
 * PATTERN 4: JSON stringify
 * FIND:    localStorage.setItem('goals', JSON.stringify(goals))
 * REPLACE: await setStorageItem(STORAGE_KEYS.HEALTH_GOALS, goals)
 * 
 * Remember to:
 * - Add 'async' to the function
 * - Add 'await' before storage calls
 * - Import the utility at the top
 */

export default GoodExampleComponent;
