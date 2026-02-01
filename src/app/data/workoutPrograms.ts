export interface WorkoutSet {
  amount: number;
  rest: number; // seconds
}

export interface DayWorkout {
  day: number;
  sets: WorkoutSet[];
  totalAmount: number;
}

export interface WorkoutProgram {
  level: 'entry' | 'intermediate' | 'expert';
  days: DayWorkout[];
}

// Entry Level Program - Start at ~20, build to 100
export const entryLevelProgram: DayWorkout[] = [
  { day: 1, sets: [{ amount: 5, rest: 60 }, { amount: 5, rest: 60 }, { amount: 4, rest: 60 }, { amount: 4, rest: 60 }, { amount: 2, rest: 0 }], totalAmount: 20 },
  { day: 2, sets: [{ amount: 6, rest: 60 }, { amount: 6, rest: 60 }, { amount: 4, rest: 60 }, { amount: 4, rest: 60 }, { amount: 3, rest: 0 }], totalAmount: 23 },
  { day: 3, sets: [{ amount: 7, rest: 60 }, { amount: 6, rest: 60 }, { amount: 5, rest: 60 }, { amount: 5, rest: 60 }, { amount: 3, rest: 0 }], totalAmount: 26 },
  { day: 4, sets: [{ amount: 8, rest: 90 }, { amount: 7, rest: 90 }, { amount: 6, rest: 90 }, { amount: 5, rest: 90 }, { amount: 4, rest: 0 }], totalAmount: 30 },
  { day: 5, sets: [{ amount: 9, rest: 90 }, { amount: 8, rest: 90 }, { amount: 6, rest: 90 }, { amount: 6, rest: 90 }, { amount: 4, rest: 0 }], totalAmount: 33 },
  { day: 6, sets: [{ amount: 10, rest: 90 }, { amount: 8, rest: 90 }, { amount: 7, rest: 90 }, { amount: 6, rest: 90 }, { amount: 5, rest: 0 }], totalAmount: 36 },
  { day: 7, sets: [{ amount: 11, rest: 90 }, { amount: 9, rest: 90 }, { amount: 8, rest: 90 }, { amount: 7, rest: 90 }, { amount: 5, rest: 0 }], totalAmount: 40 },
  { day: 8, sets: [{ amount: 12, rest: 90 }, { amount: 10, rest: 90 }, { amount: 9, rest: 90 }, { amount: 7, rest: 90 }, { amount: 6, rest: 0 }], totalAmount: 44 },
  { day: 9, sets: [{ amount: 13, rest: 90 }, { amount: 11, rest: 90 }, { amount: 9, rest: 90 }, { amount: 8, rest: 90 }, { amount: 7, rest: 0 }], totalAmount: 48 },
  { day: 10, sets: [{ amount: 14, rest: 120 }, { amount: 12, rest: 120 }, { amount: 10, rest: 120 }, { amount: 9, rest: 120 }, { amount: 7, rest: 0 }], totalAmount: 52 },
  { day: 11, sets: [{ amount: 15, rest: 120 }, { amount: 13, rest: 120 }, { amount: 11, rest: 120 }, { amount: 9, rest: 120 }, { amount: 8, rest: 0 }], totalAmount: 56 },
  { day: 12, sets: [{ amount: 16, rest: 120 }, { amount: 14, rest: 120 }, { amount: 12, rest: 120 }, { amount: 10, rest: 120 }, { amount: 8, rest: 0 }], totalAmount: 60 },
  { day: 13, sets: [{ amount: 17, rest: 120 }, { amount: 15, rest: 120 }, { amount: 13, rest: 120 }, { amount: 11, rest: 120 }, { amount: 9, rest: 0 }], totalAmount: 65 },
  { day: 14, sets: [{ amount: 18, rest: 120 }, { amount: 16, rest: 120 }, { amount: 14, rest: 120 }, { amount: 11, rest: 120 }, { amount: 9, rest: 0 }], totalAmount: 68 },
  { day: 15, sets: [{ amount: 19, rest: 120 }, { amount: 17, rest: 120 }, { amount: 14, rest: 120 }, { amount: 12, rest: 120 }, { amount: 10, rest: 0 }], totalAmount: 72 },
  { day: 16, sets: [{ amount: 20, rest: 120 }, { amount: 18, rest: 120 }, { amount: 15, rest: 120 }, { amount: 13, rest: 120 }, { amount: 10, rest: 0 }], totalAmount: 76 },
  { day: 17, sets: [{ amount: 21, rest: 120 }, { amount: 19, rest: 120 }, { amount: 16, rest: 120 }, { amount: 14, rest: 120 }, { amount: 11, rest: 0 }], totalAmount: 81 },
  { day: 18, sets: [{ amount: 22, rest: 120 }, { amount: 20, rest: 120 }, { amount: 17, rest: 120 }, { amount: 14, rest: 120 }, { amount: 12, rest: 0 }], totalAmount: 85 },
  { day: 19, sets: [{ amount: 23, rest: 120 }, { amount: 21, rest: 120 }, { amount: 18, rest: 120 }, { amount: 15, rest: 120 }, { amount: 12, rest: 0 }], totalAmount: 89 },
  { day: 20, sets: [{ amount: 24, rest: 120 }, { amount: 22, rest: 120 }, { amount: 19, rest: 120 }, { amount: 16, rest: 120 }, { amount: 13, rest: 0 }], totalAmount: 94 },
  { day: 21, sets: [{ amount: 25, rest: 120 }, { amount: 23, rest: 120 }, { amount: 20, rest: 120 }, { amount: 17, rest: 120 }, { amount: 13, rest: 0 }], totalAmount: 98 },
  { day: 22, sets: [{ amount: 26, rest: 120 }, { amount: 24, rest: 120 }, { amount: 21, rest: 120 }, { amount: 17, rest: 120 }, { amount: 14, rest: 0 }], totalAmount: 102 },
  { day: 23, sets: [{ amount: 27, rest: 120 }, { amount: 25, rest: 120 }, { amount: 22, rest: 120 }, { amount: 18, rest: 120 }, { amount: 15, rest: 0 }], totalAmount: 107 },
  { day: 24, sets: [{ amount: 28, rest: 120 }, { amount: 26, rest: 120 }, { amount: 23, rest: 120 }, { amount: 19, rest: 120 }, { amount: 16, rest: 0 }], totalAmount: 112 },
  { day: 25, sets: [{ amount: 29, rest: 120 }, { amount: 27, rest: 120 }, { amount: 24, rest: 120 }, { amount: 20, rest: 120 }, { amount: 17, rest: 0 }], totalAmount: 117 },
  { day: 26, sets: [{ amount: 30, rest: 120 }, { amount: 28, rest: 120 }, { amount: 25, rest: 120 }, { amount: 21, rest: 120 }, { amount: 18, rest: 0 }], totalAmount: 122 },
  { day: 27, sets: [{ amount: 31, rest: 120 }, { amount: 29, rest: 120 }, { amount: 26, rest: 120 }, { amount: 22, rest: 120 }, { amount: 19, rest: 0 }], totalAmount: 127 },
  { day: 28, sets: [{ amount: 32, rest: 120 }, { amount: 30, rest: 120 }, { amount: 27, rest: 120 }, { amount: 23, rest: 120 }, { amount: 20, rest: 0 }], totalAmount: 132 },
  { day: 29, sets: [{ amount: 33, rest: 120 }, { amount: 31, rest: 120 }, { amount: 28, rest: 120 }, { amount: 24, rest: 120 }, { amount: 21, rest: 0 }], totalAmount: 137 },
  { day: 30, sets: [{ amount: 35, rest: 120 }, { amount: 33, rest: 120 }, { amount: 30, rest: 120 }, { amount: 26, rest: 120 }, { amount: 22, rest: 0 }], totalAmount: 146 },
];

// Intermediate Level Program - Start at ~40, build to 100
export const intermediateLevelProgram: DayWorkout[] = [
  { day: 1, sets: [{ amount: 10, rest: 60 }, { amount: 10, rest: 60 }, { amount: 8, rest: 60 }, { amount: 7, rest: 60 }, { amount: 5, rest: 0 }], totalAmount: 40 },
  { day: 2, sets: [{ amount: 11, rest: 60 }, { amount: 11, rest: 60 }, { amount: 9, rest: 60 }, { amount: 8, rest: 60 }, { amount: 6, rest: 0 }], totalAmount: 45 },
  { day: 3, sets: [{ amount: 12, rest: 60 }, { amount: 12, rest: 60 }, { amount: 10, rest: 60 }, { amount: 9, rest: 60 }, { amount: 7, rest: 0 }], totalAmount: 50 },
  { day: 4, sets: [{ amount: 14, rest: 90 }, { amount: 13, rest: 90 }, { amount: 11, rest: 90 }, { amount: 10, rest: 90 }, { amount: 7, rest: 0 }], totalAmount: 55 },
  { day: 5, sets: [{ amount: 15, rest: 90 }, { amount: 14, rest: 90 }, { amount: 12, rest: 90 }, { amount: 10, rest: 90 }, { amount: 8, rest: 0 }], totalAmount: 59 },
  { day: 6, sets: [{ amount: 16, rest: 90 }, { amount: 15, rest: 90 }, { amount: 13, rest: 90 }, { amount: 11, rest: 90 }, { amount: 9, rest: 0 }], totalAmount: 64 },
  { day: 7, sets: [{ amount: 17, rest: 90 }, { amount: 16, rest: 90 }, { amount: 14, rest: 90 }, { amount: 12, rest: 90 }, { amount: 10, rest: 0 }], totalAmount: 69 },
  { day: 8, sets: [{ amount: 18, rest: 90 }, { amount: 17, rest: 90 }, { amount: 15, rest: 90 }, { amount: 13, rest: 90 }, { amount: 11, rest: 0 }], totalAmount: 74 },
  { day: 9, sets: [{ amount: 19, rest: 90 }, { amount: 18, rest: 90 }, { amount: 16, rest: 90 }, { amount: 14, rest: 90 }, { amount: 12, rest: 0 }], totalAmount: 79 },
  { day: 10, sets: [{ amount: 20, rest: 120 }, { amount: 19, rest: 120 }, { amount: 17, rest: 120 }, { amount: 15, rest: 120 }, { amount: 13, rest: 0 }], totalAmount: 84 },
  { day: 11, sets: [{ amount: 21, rest: 120 }, { amount: 20, rest: 120 }, { amount: 18, rest: 120 }, { amount: 16, rest: 120 }, { amount: 14, rest: 0 }], totalAmount: 89 },
  { day: 12, sets: [{ amount: 22, rest: 120 }, { amount: 21, rest: 120 }, { amount: 19, rest: 120 }, { amount: 17, rest: 120 }, { amount: 15, rest: 0 }], totalAmount: 94 },
  { day: 13, sets: [{ amount: 23, rest: 120 }, { amount: 22, rest: 120 }, { amount: 20, rest: 120 }, { amount: 18, rest: 120 }, { amount: 16, rest: 0 }], totalAmount: 99 },
  { day: 14, sets: [{ amount: 24, rest: 120 }, { amount: 23, rest: 120 }, { amount: 21, rest: 120 }, { amount: 19, rest: 120 }, { amount: 17, rest: 0 }], totalAmount: 104 },
  { day: 15, sets: [{ amount: 25, rest: 120 }, { amount: 24, rest: 120 }, { amount: 22, rest: 120 }, { amount: 20, rest: 120 }, { amount: 18, rest: 0 }], totalAmount: 109 },
  { day: 16, sets: [{ amount: 26, rest: 120 }, { amount: 25, rest: 120 }, { amount: 23, rest: 120 }, { amount: 21, rest: 120 }, { amount: 19, rest: 0 }], totalAmount: 114 },
  { day: 17, sets: [{ amount: 27, rest: 120 }, { amount: 26, rest: 120 }, { amount: 24, rest: 120 }, { amount: 22, rest: 120 }, { amount: 20, rest: 0 }], totalAmount: 119 },
  { day: 18, sets: [{ amount: 28, rest: 120 }, { amount: 27, rest: 120 }, { amount: 25, rest: 120 }, { amount: 23, rest: 120 }, { amount: 21, rest: 0 }], totalAmount: 124 },
  { day: 19, sets: [{ amount: 29, rest: 120 }, { amount: 28, rest: 120 }, { amount: 26, rest: 120 }, { amount: 24, rest: 120 }, { amount: 22, rest: 0 }], totalAmount: 129 },
  { day: 20, sets: [{ amount: 30, rest: 120 }, { amount: 29, rest: 120 }, { amount: 27, rest: 120 }, { amount: 25, rest: 120 }, { amount: 23, rest: 0 }], totalAmount: 134 },
  { day: 21, sets: [{ amount: 31, rest: 120 }, { amount: 30, rest: 120 }, { amount: 28, rest: 120 }, { amount: 26, rest: 120 }, { amount: 24, rest: 0 }], totalAmount: 139 },
  { day: 22, sets: [{ amount: 32, rest: 120 }, { amount: 31, rest: 120 }, { amount: 29, rest: 120 }, { amount: 27, rest: 120 }, { amount: 25, rest: 0 }], totalAmount: 144 },
  { day: 23, sets: [{ amount: 33, rest: 120 }, { amount: 32, rest: 120 }, { amount: 30, rest: 120 }, { amount: 28, rest: 120 }, { amount: 26, rest: 0 }], totalAmount: 149 },
  { day: 24, sets: [{ amount: 34, rest: 120 }, { amount: 33, rest: 120 }, { amount: 31, rest: 120 }, { amount: 29, rest: 120 }, { amount: 27, rest: 0 }], totalAmount: 154 },
  { day: 25, sets: [{ amount: 35, rest: 120 }, { amount: 34, rest: 120 }, { amount: 32, rest: 120 }, { amount: 30, rest: 120 }, { amount: 28, rest: 0 }], totalAmount: 159 },
  { day: 26, sets: [{ amount: 36, rest: 120 }, { amount: 35, rest: 120 }, { amount: 33, rest: 120 }, { amount: 31, rest: 120 }, { amount: 29, rest: 0 }], totalAmount: 164 },
  { day: 27, sets: [{ amount: 37, rest: 120 }, { amount: 36, rest: 120 }, { amount: 34, rest: 120 }, { amount: 32, rest: 120 }, { amount: 30, rest: 0 }], totalAmount: 169 },
  { day: 28, sets: [{ amount: 38, rest: 120 }, { amount: 37, rest: 120 }, { amount: 35, rest: 120 }, { amount: 33, rest: 120 }, { amount: 31, rest: 0 }], totalAmount: 174 },
  { day: 29, sets: [{ amount: 39, rest: 120 }, { amount: 38, rest: 120 }, { amount: 36, rest: 120 }, { amount: 34, rest: 120 }, { amount: 32, rest: 0 }], totalAmount: 179 },
  { day: 30, sets: [{ amount: 40, rest: 120 }, { amount: 39, rest: 120 }, { amount: 37, rest: 120 }, { amount: 35, rest: 120 }, { amount: 33, rest: 0 }], totalAmount: 184 },
];

// Expert Level Program - Start at ~60, build to 100
export const expertLevelProgram: DayWorkout[] = [
  { day: 1, sets: [{ amount: 15, rest: 60 }, { amount: 15, rest: 60 }, { amount: 12, rest: 60 }, { amount: 10, rest: 60 }, { amount: 8, rest: 0 }], totalAmount: 60 },
  { day: 2, sets: [{ amount: 16, rest: 60 }, { amount: 16, rest: 60 }, { amount: 13, rest: 60 }, { amount: 11, rest: 60 }, { amount: 9, rest: 0 }], totalAmount: 65 },
  { day: 3, sets: [{ amount: 17, rest: 60 }, { amount: 17, rest: 60 }, { amount: 14, rest: 60 }, { amount: 12, rest: 60 }, { amount: 10, rest: 0 }], totalAmount: 70 },
  { day: 4, sets: [{ amount: 19, rest: 90 }, { amount: 18, rest: 90 }, { amount: 15, rest: 90 }, { amount: 13, rest: 90 }, { amount: 10, rest: 0 }], totalAmount: 75 },
  { day: 5, sets: [{ amount: 20, rest: 90 }, { amount: 19, rest: 90 }, { amount: 16, rest: 90 }, { amount: 14, rest: 90 }, { amount: 11, rest: 0 }], totalAmount: 80 },
  { day: 6, sets: [{ amount: 21, rest: 90 }, { amount: 20, rest: 90 }, { amount: 17, rest: 90 }, { amount: 15, rest: 90 }, { amount: 12, rest: 0 }], totalAmount: 85 },
  { day: 7, sets: [{ amount: 22, rest: 90 }, { amount: 21, rest: 90 }, { amount: 18, rest: 90 }, { amount: 16, rest: 90 }, { amount: 13, rest: 0 }], totalAmount: 90 },
  { day: 8, sets: [{ amount: 23, rest: 90 }, { amount: 22, rest: 90 }, { amount: 19, rest: 90 }, { amount: 17, rest: 90 }, { amount: 14, rest: 0 }], totalAmount: 95 },
  { day: 9, sets: [{ amount: 24, rest: 90 }, { amount: 23, rest: 90 }, { amount: 20, rest: 90 }, { amount: 18, rest: 90 }, { amount: 15, rest: 0 }], totalAmount: 100 },
  { day: 10, sets: [{ amount: 25, rest: 120 }, { amount: 24, rest: 120 }, { amount: 21, rest: 120 }, { amount: 19, rest: 120 }, { amount: 16, rest: 0 }], totalAmount: 105 },
  { day: 11, sets: [{ amount: 26, rest: 120 }, { amount: 25, rest: 120 }, { amount: 22, rest: 120 }, { amount: 20, rest: 120 }, { amount: 17, rest: 0 }], totalAmount: 110 },
  { day: 12, sets: [{ amount: 27, rest: 120 }, { amount: 26, rest: 120 }, { amount: 23, rest: 120 }, { amount: 21, rest: 120 }, { amount: 18, rest: 0 }], totalAmount: 115 },
  { day: 13, sets: [{ amount: 28, rest: 120 }, { amount: 27, rest: 120 }, { amount: 24, rest: 120 }, { amount: 22, rest: 120 }, { amount: 19, rest: 0 }], totalAmount: 120 },
  { day: 14, sets: [{ amount: 29, rest: 120 }, { amount: 28, rest: 120 }, { amount: 25, rest: 120 }, { amount: 23, rest: 120 }, { amount: 20, rest: 0 }], totalAmount: 125 },
  { day: 15, sets: [{ amount: 30, rest: 120 }, { amount: 29, rest: 120 }, { amount: 26, rest: 120 }, { amount: 24, rest: 120 }, { amount: 21, rest: 0 }], totalAmount: 130 },
  { day: 16, sets: [{ amount: 31, rest: 120 }, { amount: 30, rest: 120 }, { amount: 27, rest: 120 }, { amount: 25, rest: 120 }, { amount: 22, rest: 0 }], totalAmount: 135 },
  { day: 17, sets: [{ amount: 32, rest: 120 }, { amount: 31, rest: 120 }, { amount: 28, rest: 120 }, { amount: 26, rest: 120 }, { amount: 23, rest: 0 }], totalAmount: 140 },
  { day: 18, sets: [{ amount: 33, rest: 120 }, { amount: 32, rest: 120 }, { amount: 29, rest: 120 }, { amount: 27, rest: 120 }, { amount: 24, rest: 0 }], totalAmount: 145 },
  { day: 19, sets: [{ amount: 34, rest: 120 }, { amount: 33, rest: 120 }, { amount: 30, rest: 120 }, { amount: 28, rest: 120 }, { amount: 25, rest: 0 }], totalAmount: 150 },
  { day: 20, sets: [{ amount: 35, rest: 120 }, { amount: 34, rest: 120 }, { amount: 31, rest: 120 }, { amount: 29, rest: 120 }, { amount: 26, rest: 0 }], totalAmount: 155 },
  { day: 21, sets: [{ amount: 36, rest: 120 }, { amount: 35, rest: 120 }, { amount: 32, rest: 120 }, { amount: 30, rest: 120 }, { amount: 27, rest: 0 }], totalAmount: 160 },
  { day: 22, sets: [{ amount: 37, rest: 120 }, { amount: 36, rest: 120 }, { amount: 33, rest: 120 }, { amount: 31, rest: 120 }, { amount: 28, rest: 0 }], totalAmount: 165 },
  { day: 23, sets: [{ amount: 38, rest: 120 }, { amount: 37, rest: 120 }, { amount: 34, rest: 120 }, { amount: 32, rest: 120 }, { amount: 29, rest: 0 }], totalAmount: 170 },
  { day: 24, sets: [{ amount: 39, rest: 120 }, { amount: 38, rest: 120 }, { amount: 35, rest: 120 }, { amount: 33, rest: 120 }, { amount: 30, rest: 0 }], totalAmount: 175 },
  { day: 25, sets: [{ amount: 40, rest: 120 }, { amount: 39, rest: 120 }, { amount: 36, rest: 120 }, { amount: 34, rest: 120 }, { amount: 31, rest: 0 }], totalAmount: 180 },
  { day: 26, sets: [{ amount: 41, rest: 120 }, { amount: 40, rest: 120 }, { amount: 37, rest: 120 }, { amount: 35, rest: 120 }, { amount: 32, rest: 0 }], totalAmount: 185 },
  { day: 27, sets: [{ amount: 42, rest: 120 }, { amount: 41, rest: 120 }, { amount: 38, rest: 120 }, { amount: 36, rest: 120 }, { amount: 33, rest: 0 }], totalAmount: 190 },
  { day: 28, sets: [{ amount: 43, rest: 120 }, { amount: 42, rest: 120 }, { amount: 39, rest: 120 }, { amount: 37, rest: 120 }, { amount: 34, rest: 0 }], totalAmount: 195 },
  { day: 29, sets: [{ amount: 44, rest: 120 }, { amount: 43, rest: 120 }, { amount: 40, rest: 120 }, { amount: 38, rest: 120 }, { amount: 35, rest: 0 }], totalAmount: 200 },
  { day: 30, sets: [{ amount: 45, rest: 120 }, { amount: 44, rest: 120 }, { amount: 41, rest: 120 }, { amount: 39, rest: 120 }, { amount: 36, rest: 0 }], totalAmount: 205 },
];

export const getWorkoutProgram = (level: 'entry' | 'intermediate' | 'expert'): DayWorkout[] => {
  switch (level) {
    case 'entry':
      return entryLevelProgram;
    case 'intermediate':
      return intermediateLevelProgram;
    case 'expert':
      return expertLevelProgram;
    default:
      return entryLevelProgram;
  }
};

export const getWorkoutForDay = (level: 'entry' | 'intermediate' | 'expert', day: number): DayWorkout | null => {
  const program = getWorkoutProgram(level);
  return program.find(workout => workout.day === day) || null;
};