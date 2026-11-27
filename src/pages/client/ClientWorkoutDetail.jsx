import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWorkout } from '../../context/WorkoutContext';
import { getProgramByClientId } from '../../data/workouts';
import { getExerciseById } from '../../data/exercises';
import { ArrowLeft, Play, Clock, Dumbbell, Video, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export default function ClientWorkoutDetail() {
  const { dayId } = useParams();
  const { user } = useAuth();
  const { startWorkout } = useWorkout();
  const navigate = useNavigate();
  const program = getProgramByClientId(user.id);
  const [expandedExercise, setExpandedExercise] = useState(null);

  const day = program?.days.find(d => d.id === dayId);

  if (!day) {
    return (
      <div className="max-w-lg mx-auto px-4 pt-6">
        <p className="text-forge-muted">Workout not found.</p>
      </div>
    );
  }

  const handleStartWorkout = () => {
    startWorkout(day);
    navigate('/client/workout/active');
  };

  return (
    <div className="max-w-lg mx-auto px-4 pt-4 pb-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={() => navigate('/client/workout')}
          className="p-2 rounded-xl bg-forge-card border border-forge-border hover:border-forge-accent/30 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-forge-text" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-forge-text">{day.name}</h1>
          <p className="text-sm text-forge-muted">{day.category}</p>
        </div>
      </div>

      {/* Stats bar */}
      <div className="flex items-center gap-4 mb-5 text-sm text-forge-muted">
        <div className="flex items-center gap-1.5">
          <Dumbbell className="w-4 h-4" />
          <span>{day.exercises.length} exercises</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-4 h-4" />
          <span>{day.estimatedDuration} min</span>
        </div>
      </div>

      {/* Exercise List */}
      <div className="space-y-3 mb-6">
        {day.exercises.map((we, index) => {
          const exercise = getExerciseById(we.exerciseId);
          const isExpanded = expandedExercise === we.id;

          return (
            <div
              key={we.id}
              className="bg-forge-card border border-forge-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedExercise(isExpanded ? null : we.id)}
                className="w-full flex items-center gap-3 p-4 text-left"
              >
                {/* Exercise number */}
                <div className="w-8 h-8 bg-forge-surface rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-forge-accent">{index + 1}</span>
                </div>

                {/* Exercise info */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-forge-text truncate">{exercise?.name}</p>
                  <p className="text-xs text-forge-muted">
                    {we.sets} sets × {we.reps} reps
                    {we.weight ? ` • ${we.weight} kg` : ''}
                  </p>
                </div>

                {/* Rest time */}
                <span className="text-[10px] text-forge-muted bg-forge-surface px-2 py-1 rounded-lg">
                  {we.restSeconds}s rest
                </span>
              </button>

              {/* Expanded details */}
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-forge-border pt-3 space-y-3">
                  {we.notes && (
                    <div className="flex gap-2">
                      <MessageSquare className="w-4 h-4 text-forge-accent shrink-0 mt-0.5" />
                      <p className="text-xs text-forge-muted italic">"{we.notes}"</p>
                    </div>
                  )}
                  {exercise?.videoUrl && (
                    <a
                      href={exercise.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs text-forge-accent hover:underline"
                    >
                      <Video className="w-4 h-4" />
                      Watch instructional video
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Start Button */}
      <button
        onClick={handleStartWorkout}
        className="w-full flex items-center justify-center gap-2 bg-forge-accent text-forge-bg font-semibold rounded-xl px-4 py-4 hover:bg-forge-accent/90 transition-all active:scale-[0.98]"
      >
        <Play className="w-5 h-5" />
        START WORKOUT
      </button>
    </div>
  );
}
