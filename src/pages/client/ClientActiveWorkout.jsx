import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWorkout } from '../../context/WorkoutContext';
import { getExerciseById } from '../../data/exercises';
import { X, SkipForward, Plus, Check } from 'lucide-react';

export default function ClientActiveWorkout() {
  const navigate = useNavigate();
  const {
    activeWorkout,
    currentExerciseIndex,
    currentSetIndex,
    completedSets,
    isResting,
    restTimeLeft,
    setRestTimeLeft,
    completeSet,
    skipRest,
    addRestTime,
    cancelWorkout,
    finishWorkout,
  } = useWorkout();

  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');

  // Rest timer
  useEffect(() => {
    if (!isResting || restTimeLeft <= 0) return;
    const timer = setInterval(() => {
      setRestTimeLeft(prev => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isResting, restTimeLeft, setRestTimeLeft]);

  // Auto-skip rest when timer hits 0
  useEffect(() => {
    if (isResting && restTimeLeft === 0) {
      skipRest();
    }
  }, [isResting, restTimeLeft, skipRest]);

  if (!activeWorkout) {
    navigate('/client/workout');
    return null;
  }

  const currentExercise = activeWorkout.exercises[currentExerciseIndex];
  const exerciseData = getExerciseById(currentExercise?.exerciseId);
  const totalExercises = activeWorkout.exercises.length;
  const progress = ((currentExerciseIndex * currentExercise?.sets + currentSetIndex) /
    (totalExercises * (currentExercise?.sets || 1))) * 100;

  // Set default weight from exercise
  useEffect(() => {
    if (currentExercise?.weight) {
      setWeight(String(currentExercise.weight));
    }
    setReps('');
  }, [currentExerciseIndex, currentSetIndex, currentExercise?.weight]);

  const handleCompleteSet = () => {
    if (!reps) return;
    completeSet(currentExerciseIndex, currentSetIndex, {
      weight: parseFloat(weight) || 0,
      reps: parseInt(reps) || 0,
    });
  };

  const handleFinish = () => {
    finishWorkout();
    navigate('/client/workout');
  };

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  // Check if workout is complete
  const isWorkoutComplete = currentExerciseIndex >= totalExercises - 1 &&
    currentSetIndex >= (currentExercise?.sets || 1) - 1 &&
    completedSets.length > 0;

  // Rest screen
  if (isResting && restTimeLeft > 0) {
    const nextSetNum = currentSetIndex + 1;
    const nextExerciseName = exerciseData?.name;

    return (
      <div className="min-h-screen bg-forge-bg flex flex-col items-center justify-center px-4">
        <p className="text-forge-muted text-sm font-medium uppercase tracking-widest mb-4">REST</p>
        <p className="text-7xl font-bold text-forge-text mb-2 font-mono">{formatTime(restTimeLeft)}</p>
        <p className="text-forge-muted text-sm mb-10">
          Next: {nextExerciseName} — Set {nextSetNum}
        </p>

        <div className="flex gap-3">
          <button
            onClick={skipRest}
            className="flex items-center gap-2 bg-forge-card border border-forge-border rounded-xl px-5 py-3 text-forge-text font-medium hover:border-forge-accent/30 transition-colors"
          >
            <SkipForward className="w-4 h-4" />
            Skip
          </button>
          <button
            onClick={() => addRestTime(30)}
            className="flex items-center gap-2 bg-forge-card border border-forge-border rounded-xl px-5 py-3 text-forge-text font-medium hover:border-forge-accent/30 transition-colors"
          >
            <Plus className="w-4 h-4" />
            +30s
          </button>
        </div>

        {/* Progress */}
        <div className="absolute bottom-8 left-4 right-4">
          <div className="w-full h-1.5 bg-forge-surface rounded-full">
            <div
              className="h-full bg-forge-accent rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-forge-muted text-center mt-2">
            Exercise {currentExerciseIndex + 1} of {totalExercises}
          </p>
        </div>
      </div>
    );
  }

  // Active exercise screen
  return (
    <div className="min-h-screen bg-forge-bg flex flex-col px-4 pt-4 pb-6">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => {
            if (confirm('Cancel workout? Progress will be lost.')) {
              cancelWorkout();
              navigate('/client/workout');
            }
          }}
          className="p-2 rounded-xl bg-forge-card border border-forge-border"
        >
          <X className="w-5 h-5 text-forge-muted" />
        </button>
        <div className="text-center">
          <p className="text-[10px] text-forge-muted uppercase tracking-wide">
            Exercise {currentExerciseIndex + 1} / {totalExercises}
          </p>
        </div>
        <div className="w-9" />
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-forge-surface rounded-full mb-8">
        <div
          className="h-full bg-forge-accent rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Exercise name */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-forge-text mb-1">{exerciseData?.name}</h1>
        <p className="text-forge-accent font-semibold">
          SET {currentSetIndex + 1} OF {currentExercise?.sets}
        </p>
        <p className="text-sm text-forge-muted mt-2">
          Target: {currentExercise?.reps} reps
        </p>
      </div>

      {/* Previous set info */}
      {completedSets.length > 0 && (
        <div className="bg-forge-card border border-forge-border rounded-xl p-3 mb-6 text-center">
          <p className="text-xs text-forge-muted">Previous set</p>
          <p className="text-sm text-forge-text font-medium">
            {completedSets[completedSets.length - 1].weight} kg × {completedSets[completedSets.length - 1].reps} reps
          </p>
        </div>
      )}

      {/* Input fields */}
      <div className="flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block text-xs text-forge-muted mb-2 text-center">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full bg-forge-surface border border-forge-border rounded-xl px-4 py-4 text-center text-2xl font-bold text-forge-text focus:outline-none focus:border-forge-accent/50"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-xs text-forge-muted mb-2 text-center">Reps</label>
            <input
              type="number"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              className="w-full bg-forge-surface border border-forge-border rounded-xl px-4 py-4 text-center text-2xl font-bold text-forge-text focus:outline-none focus:border-forge-accent/50"
              placeholder="0"
            />
          </div>
        </div>

        {/* Complete set button */}
        {isWorkoutComplete ? (
          <button
            onClick={handleFinish}
            className="w-full flex items-center justify-center gap-2 bg-forge-success text-forge-bg font-semibold rounded-xl px-4 py-4 hover:bg-forge-success/90 transition-all active:scale-[0.98]"
          >
            <Check className="w-5 h-5" />
            FINISH WORKOUT
          </button>
        ) : (
          <button
            onClick={handleCompleteSet}
            disabled={!reps}
            className="w-full flex items-center justify-center gap-2 bg-forge-accent text-forge-bg font-semibold rounded-xl px-4 py-4 hover:bg-forge-accent/90 transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Check className="w-5 h-5" />
            COMPLETE SET
          </button>
        )}
      </div>
    </div>
  );
}
