import { createContext, useContext, useState } from 'react';

const WorkoutContext = createContext(null);

export function WorkoutProvider({ children }) {
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSetIndex, setCurrentSetIndex] = useState(0);
  const [completedSets, setCompletedSets] = useState([]);
  const [isResting, setIsResting] = useState(false);
  const [restTimeLeft, setRestTimeLeft] = useState(0);

  const startWorkout = (workout) => {
    setActiveWorkout(workout);
    setCurrentExerciseIndex(0);
    setCurrentSetIndex(0);
    setCompletedSets([]);
    setIsResting(false);
  };

  const completeSet = (exerciseIndex, setIndex, data) => {
    const newSet = {
      exerciseIndex,
      setIndex,
      weight: data.weight,
      reps: data.reps,
      timestamp: new Date().toISOString(),
    };
    setCompletedSets(prev => [...prev, newSet]);

    const exercise = activeWorkout.exercises[exerciseIndex];
    if (setIndex + 1 < exercise.sets) {
      setCurrentSetIndex(setIndex + 1);
      setIsResting(true);
      setRestTimeLeft(exercise.restSeconds);
    } else if (exerciseIndex + 1 < activeWorkout.exercises.length) {
      setCurrentExerciseIndex(exerciseIndex + 1);
      setCurrentSetIndex(0);
      setIsResting(true);
      setRestTimeLeft(exercise.restSeconds);
    } else {
      finishWorkout();
    }
  };

  const skipRest = () => {
    setIsResting(false);
    setRestTimeLeft(0);
  };

  const addRestTime = (seconds = 30) => {
    setRestTimeLeft(prev => prev + seconds);
  };

  const finishWorkout = () => {
    const summary = {
      workout: activeWorkout,
      completedSets,
      startTime: completedSets[0]?.timestamp,
      endTime: new Date().toISOString(),
    };
    setActiveWorkout(null);
    setCurrentExerciseIndex(0);
    setCurrentSetIndex(0);
    setCompletedSets([]);
    setIsResting(false);
    return summary;
  };

  const cancelWorkout = () => {
    setActiveWorkout(null);
    setCurrentExerciseIndex(0);
    setCurrentSetIndex(0);
    setCompletedSets([]);
    setIsResting(false);
  };

  return (
    <WorkoutContext.Provider value={{
      activeWorkout,
      currentExerciseIndex,
      currentSetIndex,
      completedSets,
      isResting,
      restTimeLeft,
      setRestTimeLeft,
      startWorkout,
      completeSet,
      skipRest,
      addRestTime,
      finishWorkout,
      cancelWorkout,
    }}>
      {children}
    </WorkoutContext.Provider>
  );
}

export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (!context) throw new Error('useWorkout must be used within WorkoutProvider');
  return context;
};
