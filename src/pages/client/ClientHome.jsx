import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProgramByClientId } from '../../data/workouts';
import { getWorkoutCompletion } from '../../data/progress';
import { Play, Flame, Target, TrendingUp, Calendar } from 'lucide-react';

export default function ClientHome() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const program = getProgramByClientId(user.id);
  const completion = getWorkoutCompletion(user.id);

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const dayOfWeek = (now.getDay() + 6) % 7; // Convert to Mon=0
  const todayWorkout = program?.days.find(d => d.dayOfWeek === dayOfWeek);

  const weeklyPercentage = completion.totalWeek > 0
    ? Math.round((completion.thisWeek / completion.totalWeek) * 100)
    : 0;

  return (
    <div className="max-w-lg mx-auto px-4 pt-6 pb-4">
      {/* Greeting */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-forge-text">
          {greeting}, {user.firstName}
        </h1>
        <p className="text-forge-muted text-sm mt-0.5">Ready for another strong session?</p>
      </div>

      {/* Today's Workout Card */}
      {todayWorkout && !todayWorkout.isRest ? (
        <div className="bg-forge-card border border-forge-border rounded-2xl p-5 mb-5">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-forge-accent" />
            <span className="text-xs font-medium text-forge-accent uppercase tracking-wide">Today's Workout</span>
          </div>
          <h2 className="text-xl font-bold text-forge-text mb-1">{todayWorkout.name}</h2>
          <p className="text-forge-muted text-sm mb-4">{todayWorkout.category}</p>

          <div className="flex items-center gap-4 mb-5 text-sm text-forge-muted">
            <span>{todayWorkout.exercises.length} exercises</span>
            <span>•</span>
            <span>{todayWorkout.estimatedDuration} min</span>
          </div>

          <button
            onClick={() => navigate(`/client/workout/${todayWorkout.id}`)}
            className="w-full flex items-center justify-center gap-2 bg-forge-accent text-forge-bg font-semibold rounded-xl px-4 py-3.5 hover:bg-forge-accent/90 transition-all active:scale-[0.98]"
          >
            <Play className="w-5 h-5" />
            START WORKOUT
          </button>
        </div>
      ) : (
        <div className="bg-forge-card border border-forge-border rounded-2xl p-5 mb-5">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-forge-accent" />
            <span className="text-xs font-medium text-forge-accent uppercase tracking-wide">Today</span>
          </div>
          <h2 className="text-xl font-bold text-forge-text mb-1">Rest Day</h2>
          <p className="text-forge-muted text-sm">Recovery is part of the process. Let your muscles rebuild.</p>
        </div>
      )}

      {/* Weekly Progress */}
      <div className="bg-forge-card border border-forge-border rounded-2xl p-5 mb-5">
        <h3 className="text-sm font-semibold text-forge-text mb-3">Weekly Progress</h3>
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-2xl font-bold text-forge-text">{completion.thisWeek}</span>
            <span className="text-forge-muted text-lg"> / {completion.totalWeek}</span>
          </div>
          <span className="text-forge-accent font-bold text-lg">{weeklyPercentage}%</span>
        </div>
        <div className="w-full h-2.5 bg-forge-surface rounded-full overflow-hidden">
          <div
            className="h-full bg-forge-accent rounded-full transition-all duration-500"
            style={{ width: `${weeklyPercentage}%` }}
          />
        </div>
        <p className="text-xs text-forge-muted mt-2">Workouts completed this week</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-forge-card border border-forge-border rounded-xl p-4 text-center">
          <Target className="w-5 h-5 text-forge-accent mx-auto mb-2" />
          <p className="text-lg font-bold text-forge-text">{user.currentWeight}</p>
          <p className="text-[10px] text-forge-muted">kg</p>
        </div>
        <div className="bg-forge-card border border-forge-border rounded-xl p-4 text-center">
          <Flame className="w-5 h-5 text-forge-warning mx-auto mb-2" />
          <p className="text-lg font-bold text-forge-text">{completion.thisWeek}</p>
          <p className="text-[10px] text-forge-muted">this week</p>
        </div>
        <div className="bg-forge-card border border-forge-border rounded-xl p-4 text-center">
          <TrendingUp className="w-5 h-5 text-forge-success mx-auto mb-2" />
          <p className="text-lg font-bold text-forge-text">{user.currentStreak}</p>
          <p className="text-[10px] text-forge-muted">day streak</p>
        </div>
      </div>
    </div>
  );
}
