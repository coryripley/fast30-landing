// Motivational messages for push notifications and in-app display
// Note: Specific exercise references use lowercase for natural reading
export const motivationalMessages = [
  "You're stronger than you think. Keep pushing!",
  "Every rep counts. You're building unstoppable strength.",
  "Consistency is the key. Show up today!",
  "Your future self will thank you for this workout.",
  "Champions are made in moments like this.",
  "Pain is temporary. Pride is forever.",
  "You didn't come this far to only come this far.",
  "The only bad workout is the one that didn't happen.",
  "Your body can stand almost anything. It's your mind you have to convince.",
  "Success is the sum of small efforts repeated daily.",
  "Don't wish for it. Work for it.",
  "You're not just building muscle, you're building discipline.",
  "Every rep brings you closer to your goal.",
  "Believe in yourself and push through the burn.",
  "Your commitment today shapes your strength tomorrow."
];

// Fitness tips for push notifications and in-app display
export const fitnessTips = [
  "Keep your core tight throughout each pushup for maximum effectiveness.",
  "Focus on controlled movements rather than speed.",
  "Warm up for 5-10 minutes before every workout.",
  "Stay hydrated—drink water before, during, and after your workout.",
  "Proper form prevents injury. Quality over quantity!",
  "Rest days are crucial for muscle recovery and growth.",
  "Breathe! Inhale on the way down, exhale on the way up.",
  "Track your progress to stay motivated and see improvements.",
  "If regular pushups are too hard, start with knee pushups.",
  "Fuel your body with protein after workouts for muscle repair.",
  "Stretch after your workout to improve flexibility and reduce soreness.",
  "Keep your elbows at a 45-degree angle to protect your shoulders.",
  "Consistency beats perfection. Show up even on tough days.",
  "Listen to your body—it's okay to take an extra rest day if needed.",
  "Visualize your success before starting each workout session."
];

// Function to get a random motivational message
export const getRandomMotivation = (): string => {
  return motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
};

// Function to get a random fitness tip
export const getRandomTip = (): string => {
  return fitnessTips[Math.floor(Math.random() * fitnessTips.length)];
};

// Function to get daily content based on day number (rotates through all messages)
export const getDailyContent = (dayNumber: number): { type: 'motivation' | 'tip'; message: string } => {
  // Alternate between motivation and tips based on day number
  const isMotivation = dayNumber % 2 === 1; // Odd days = motivation, Even days = tips
  return {
    type: isMotivation ? 'motivation' : 'tip',
    message: isMotivation 
      ? motivationalMessages[dayNumber % motivationalMessages.length]
      : fitnessTips[dayNumber % fitnessTips.length]
  };
};

// Function to get content type randomly (50/50 chance of motivation vs tip)
export const getRandomContent = (): { type: 'motivation' | 'tip'; message: string } => {
  const isMotivation = Math.random() < 0.5;
  return {
    type: isMotivation ? 'motivation' : 'tip',
    message: isMotivation ? getRandomMotivation() : getRandomTip()
  };
};