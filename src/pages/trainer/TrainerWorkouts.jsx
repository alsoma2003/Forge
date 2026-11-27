import { useState } from 'react';
import { getAllPrograms } from '../../data/workouts';
import { getUserById } from '../../data/users';
import { getExerciseById } from '../../data/exercises';
import { Plus, ChevronDown, ChevronRight, Clock, Dumbbell, GripVertical } from 'lucide-react';

export default function TrainerWorkouts() {
  const programs = getAllPrograms();
  const [expandedProgram, setExpandedProgram] = useState(programs[0]?.id || null);
  const [expandedDay, setExpandedDay] = useState(null);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-forge-text">Workout Programs</h1>
          <p className="text-forge-muted text-sm mt-0.5">{programs.length} active programs</p>
        </div>
        <button className="flex items-center gap-2 bg-forge-accent text-forge-bg font-semibold rounded-xl px-4 py-2.5 text-sm hover:bg-forge-accent/90 transition-all">
          <Plus className="w-4 h-4" />
          New Program
        </button>
      </div>

      <div className="space-y-4">
        {programs.map(program => {
          const client = getUserById(program.clientId);
          const isExpanded = expandedProgram === program.id;

          return (
            <div key={program.id} className="bg-forge-card border border-forge-border rounded-xl overflow-hidden">
              {/* Program header */}
              <button
                onClick={() => setExpandedProgram(isExpanded ? null : program.id)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-forge-surface/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-forge-text">{program.name}</h3>
                  <p className="text-sm text-forge-muted mt-0.5">
                    {client?.firstName} {client?.lastName} • {program.description}
                  </p>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  program.status === 'active' ? 'bg-forge-success/10 text-forge-success' : 'bg-forge-surface text-forge-muted'
                }`}>
                  {program.status}
                </span>
                {isExpanded ? <ChevronDown className="w-5 h-5 text-forge-muted" /> : <ChevronRight className="w-5 h-5 text-forge-muted" />}
              </button>

              {/* Expanded content */}
              {isExpanded && (
                <div className="border-t border-forge-border px-5 pb-5 pt-3">
                  <div className="space-y-2">
                    {program.days.map(day => {
                      const isDayExpanded = expandedDay === day.id;
                      return (
                        <div key={day.id} className="bg-forge-surface border border-forge-border rounded-xl overflow-hidden">
                          <button
                            onClick={() => setExpandedDay(isDayExpanded ? null : day.id)}
                            className="w-full flex items-center gap-3 p-3 text-left hover:bg-forge-bg/30 transition-colors"
                          >
                            <span className="text-xs font-bold text-forge-accent w-8">
                              {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][day.dayOfWeek]}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-forge-text">{day.name}</p>
                              <p className="text-[10px] text-forge-muted">{day.category}</p>
                            </div>
                            {day.exercises.length > 0 && (
                              <span className="flex items-center gap-1 text-xs text-forge-muted">
                                <Dumbbell className="w-3 h-3" /> {day.exercises.length}
                              </span>
                            )}
                            {day.estimatedDuration > 0 && (
                              <span className="flex items-center gap-1 text-xs text-forge-muted">
                                <Clock className="w-3 h-3" /> {day.estimatedDuration}m
                              </span>
                            )}
                          </button>

                          {isDayExpanded && day.exercises.length > 0 && (
                            <div className="border-t border-forge-border px-3 pb-3 pt-2 space-y-1.5">
                              {day.exercises.map((ex, i) => {
                                const exercise = getExerciseById(ex.exerciseId);
                                return (
                                  <div key={ex.id} className="flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-forge-card transition-colors group">
                                    <GripVertical className="w-3 h-3 text-forge-muted/30 group-hover:text-forge-muted" />
                                    <span className="text-[10px] text-forge-accent font-bold w-4">{i + 1}</span>
                                    <span className="flex-1 text-xs text-forge-text truncate">{exercise?.name}</span>
                                    <span className="text-[10px] text-forge-muted">{ex.sets}×{ex.reps}</span>
                                    {ex.weight && <span className="text-[10px] text-forge-muted">{ex.weight}kg</span>}
                                    <span className="text-[10px] text-forge-muted">{ex.restSeconds}s</span>
                                  </div>
                                );
                              })}
                              <button className="w-full flex items-center justify-center gap-1 mt-2 py-2 text-xs text-forge-accent bg-forge-accent/5 rounded-lg hover:bg-forge-accent/10 transition-colors">
                                <Plus className="w-3 h-3" /> Add Exercise
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
