import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProgramByClientId } from '../../data/workouts';
import { CheckCircle2, Circle, Minus } from 'lucide-react';

const dayNames = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export default function ClientWorkout() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const program = getProgramByClientId(user.id);

  if (!program) {
    return (
      <div className="max-w-lg mx-auto px-4 pt-6">
        <h1 className="text-2xl font-bold text-forge-text mb-2">Workout</h1>
        <p className="text-forge-muted">No program assigned yet. Your trainer will set one up soon.</p>
      </div>
    );
  }

  const today = (new Date().getDay() + 6) % 7;

  // Simulate completed days (first few days of the week are "done")
  const completedDays = [0, 1, 2].filter(d => d < today);

  const getDayStatus = (dayOfWeek, isRest) => {
    if (isRest) return 'rest';
    if (dayOfWeek === today) return 'today';
    if (completedDays.includes(dayOfWeek)) return 'completed';
    if (dayOfWeek > today) return 'upcoming';
    return 'missed';
  };

  return (
    <div className="max-w-lg mx-auto px-4 pt-6">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-forge-text">Training Schedule</h1>
        <p className="text-forge-muted text-sm mt-0.5">{program.name}</p>
      </div>

      <div className="space-y-2.5">
        {program.days.map((day) => {
          const status = getDayStatus(day.dayOfWeek, day.isRest);

          return (
            <button
              key={day.id}
              onClick={() => !day.isRest && navigate(`/client/workout/${day.id}`)}
              disabled={day.isRest}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                status === 'today'
                  ? 'bg-forge-accent/5 border-forge-accent/30'
                  : status === 'completed'
                  ? 'bg-forge-card border-forge-border opacity-75'
                  : status === 'rest'
                  ? 'bg-forge-card/50 border-forge-border/50 cursor-default'
                  : 'bg-forge-card border-forge-border hover:border-forge-accent/20'
              }`}
            >
              {/* Day label */}
              <div className={`w-10 text-center ${
                status === 'today' ? 'text-forge-accent' : 'text-forge-muted'
              }`}>
                <span className="text-xs font-bold">{dayNames[day.dayOfWeek]}</span>
              </div>

              {/* Status icon */}
              <div>
                {status === 'completed' && <CheckCircle2 className="w-5 h-5 text-forge-success" />}
                {status === 'today' && <Circle className="w-5 h-5 text-forge-accent" />}
                {status === 'upcoming' && <Circle className="w-5 h-5 text-forge-muted/40" />}
                {status === 'rest' && <Minus className="w-5 h-5 text-forge-muted/40" />}
                {status === 'missed' && <Circle className="w-5 h-5 text-forge-danger/60" />}
              </div>

              {/* Workout info */}
              <div className="flex-1 min-w-0">
                <p className={`font-semibold text-sm truncate ${
                  status === 'today' ? 'text-forge-text' :
                  status === 'rest' ? 'text-forge-muted' : 'text-forge-text'
                }`}>
                  {day.name}
                </p>
                <p className="text-xs text-forge-muted truncate">{day.category}</p>
              </div>

              {/* Duration */}
              {!day.isRest && day.estimatedDuration > 0 && (
                <span className="text-xs text-forge-muted">{day.estimatedDuration} min</span>
              )}

              {status === 'today' && (
                <span className="text-[10px] font-bold text-forge-accent bg-forge-accent/10 px-2 py-0.5 rounded-full">
                  TODAY
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
