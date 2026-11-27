import { useState } from 'react';
import { exercises, muscleGroups, equipmentTypes } from '../../data/exercises';
import { Search, Plus, Filter, Video, Dumbbell } from 'lucide-react';

export default function TrainerExercises() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMuscle, setFilterMuscle] = useState('all');
  const [filterEquipment, setFilterEquipment] = useState('all');

  const filteredExercises = exercises.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMuscle = filterMuscle === 'all' || ex.muscleGroup === filterMuscle;
    const matchesEquipment = filterEquipment === 'all' || ex.equipment === filterEquipment;
    return matchesSearch && matchesMuscle && matchesEquipment;
  });

  const getMuscleColor = (muscle) => {
    const colors = {
      'Chest': 'bg-red-500/10 text-red-400',
      'Back': 'bg-blue-500/10 text-blue-400',
      'Shoulders': 'bg-purple-500/10 text-purple-400',
      'Biceps': 'bg-orange-500/10 text-orange-400',
      'Triceps': 'bg-pink-500/10 text-pink-400',
      'Legs': 'bg-green-500/10 text-green-400',
      'Glutes': 'bg-yellow-500/10 text-yellow-400',
      'Core': 'bg-teal-500/10 text-teal-400',
      'Cardio': 'bg-cyan-500/10 text-cyan-400',
    };
    return colors[muscle] || 'bg-forge-surface text-forge-muted';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-forge-text">Exercise Library</h1>
          <p className="text-forge-muted text-sm mt-0.5">{exercises.length} exercises</p>
        </div>
        <button className="flex items-center gap-2 bg-forge-accent text-forge-bg font-semibold rounded-xl px-4 py-2.5 text-sm hover:bg-forge-accent/90 transition-all">
          <Plus className="w-4 h-4" />
          Add Exercise
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-5">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-forge-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exercises..."
            className="w-full bg-forge-card border border-forge-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-forge-text placeholder-forge-muted/50 focus:outline-none focus:border-forge-accent/50 transition-colors"
          />
        </div>
        <div className="flex gap-3">
        <select
          value={filterMuscle}
          onChange={(e) => setFilterMuscle(e.target.value)}
          className="flex-1 sm:flex-none bg-forge-card border border-forge-border rounded-xl px-4 py-2.5 text-sm text-forge-text focus:outline-none focus:border-forge-accent/50 appearance-none cursor-pointer"
        >
          <option value="all">All Muscles</option>
          {muscleGroups.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
        <select
          value={filterEquipment}
          onChange={(e) => setFilterEquipment(e.target.value)}
          className="flex-1 sm:flex-none bg-forge-card border border-forge-border rounded-xl px-4 py-2.5 text-sm text-forge-text focus:outline-none focus:border-forge-accent/50 appearance-none cursor-pointer"
        >
          <option value="all">All Equipment</option>
          {equipmentTypes.map(e => <option key={e} value={e}>{e}</option>)}
        </select>
        </div>
      </div>

      {/* Exercise Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {filteredExercises.map(exercise => (
          <div
            key={exercise.id}
            className="bg-forge-card border border-forge-border rounded-xl p-4 hover:border-forge-accent/20 transition-all duration-200 hover:shadow-lg hover:shadow-forge-accent/5"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-forge-surface rounded-lg flex items-center justify-center shrink-0">
                <Dumbbell className="w-5 h-5 text-forge-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-forge-text truncate">{exercise.name}</p>
                <p className="text-xs text-forge-muted">{exercise.equipment}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${getMuscleColor(exercise.muscleGroup)}`}>
                {exercise.muscleGroup}
              </span>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-forge-surface text-forge-muted">
                {exercise.type}
              </span>
            </div>

            <p className="text-xs text-forge-muted line-clamp-2 mb-3">{exercise.instructions}</p>

            {exercise.videoUrl && (
              <a
                href={exercise.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-forge-accent hover:underline"
              >
                <Video className="w-3.5 h-3.5" />
                Watch video
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
