import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { getUserById } from '../../data/users';
import { getProgramByClientId } from '../../data/workouts';
import { getNutritionPlanByClientId } from '../../data/nutrition';
import { getWeightHistory, getPersonalRecords, getWorkoutCompletion } from '../../data/progress';
import { getExerciseById } from '../../data/exercises';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { ArrowLeft, Target, TrendingUp, Dumbbell, Calendar, Trophy, Clock } from 'lucide-react';

export default function TrainerClientDetail() {
  const { clientId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const client = getUserById(clientId);
  const program = getProgramByClientId(clientId);
  const nutritionPlan = getNutritionPlanByClientId(clientId);
  const weightData = getWeightHistory(clientId);
  const prs = getPersonalRecords(clientId);
  const completion = getWorkoutCompletion(clientId);

  if (!client) {
    return (
      <div>
        <p className="text-forge-muted">Client not found.</p>
      </div>
    );
  }

  const tabs = ['overview', 'workout', 'nutrition', 'progress'];
  const chartData = weightData.map(d => ({
    date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    weight: d.weight,
  }));

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate('/trainer/clients')}
          className="p-2 rounded-xl bg-forge-card border border-forge-border hover:border-forge-accent/30 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-forge-text" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-forge-accent/10 rounded-full flex items-center justify-center">
            <span className="text-lg font-bold text-forge-accent">
              {client.firstName[0]}{client.lastName[0]}
            </span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-forge-text">{client.firstName} {client.lastName}</h1>
            <p className="text-sm text-forge-muted">{client.goal} • Member since {new Date(client.memberSince).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-forge-card border border-forge-border rounded-xl p-1">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors capitalize ${
              activeTab === tab
                ? 'bg-forge-accent text-forge-bg'
                : 'text-forge-muted hover:text-forge-text'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-forge-card border border-forge-border rounded-xl p-4 text-center">
              <Target className="w-4 h-4 text-forge-accent mx-auto mb-2" />
              <p className="text-xl font-bold text-forge-text">{client.currentWeight}</p>
              <p className="text-[10px] text-forge-muted">Current (kg)</p>
            </div>
            <div className="bg-forge-card border border-forge-border rounded-xl p-4 text-center">
              <TrendingUp className="w-4 h-4 text-forge-success mx-auto mb-2" />
              <p className="text-xl font-bold text-forge-text">{completion.percentage}%</p>
              <p className="text-[10px] text-forge-muted">Compliance</p>
            </div>
            <div className="bg-forge-card border border-forge-border rounded-xl p-4 text-center">
              <Dumbbell className="w-4 h-4 text-blue-400 mx-auto mb-2" />
              <p className="text-xl font-bold text-forge-text">{client.weeklyFrequency}</p>
              <p className="text-[10px] text-forge-muted">Days/week</p>
            </div>
            <div className="bg-forge-card border border-forge-border rounded-xl p-4 text-center">
              <Calendar className="w-4 h-4 text-forge-warning mx-auto mb-2" />
              <p className="text-xl font-bold text-forge-text">{client.currentStreak}</p>
              <p className="text-[10px] text-forge-muted">Day streak</p>
            </div>
          </div>

          {/* Weight Chart */}
          <div className="bg-forge-card border border-forge-border rounded-xl p-5">
            <h3 className="text-sm font-semibold text-forge-text mb-4">Weight Progress</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#929992' }} interval={2} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#929992' }} domain={['dataMin - 1', 'dataMax + 1']} width={35} />
                  <Tooltip contentStyle={{ backgroundColor: '#121512', border: '1px solid #292E2A', borderRadius: '8px', fontSize: '12px' }} />
                  <Line type="monotone" dataKey="weight" stroke="#B6FF32" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Personal Records */}
          {prs.length > 0 && (
            <div className="bg-forge-card border border-forge-border rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Trophy className="w-4 h-4 text-forge-warning" />
                <h3 className="text-sm font-semibold text-forge-text">Personal Records</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {prs.map((pr, i) => (
                  <div key={i} className="bg-forge-surface rounded-lg p-3">
                    <p className="text-xs text-forge-muted">{pr.exercise}</p>
                    <p className="text-lg font-bold text-forge-accent">{pr.weight} kg</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'workout' && (
        <div className="space-y-4">
          {program ? (
            <>
              <div className="bg-forge-card border border-forge-border rounded-xl p-5">
                <h3 className="text-lg font-bold text-forge-text mb-1">{program.name}</h3>
                <p className="text-sm text-forge-muted mb-4">{program.description}</p>
              </div>
              {program.days.map(day => (
                <div key={day.id} className="bg-forge-card border border-forge-border rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold text-sm text-forge-text">{day.name}</p>
                      <p className="text-xs text-forge-muted">{day.category}</p>
                    </div>
                    {day.estimatedDuration > 0 && (
                      <span className="flex items-center gap-1 text-xs text-forge-muted">
                        <Clock className="w-3 h-3" /> {day.estimatedDuration} min
                      </span>
                    )}
                  </div>
                  {day.exercises.length > 0 && (
                    <div className="space-y-2">
                      {day.exercises.map((ex, i) => {
                        const exercise = getExerciseById(ex.exerciseId);
                        return (
                          <div key={ex.id} className="flex items-center gap-3 text-xs">
                            <span className="w-5 h-5 bg-forge-surface rounded flex items-center justify-center text-[10px] text-forge-accent font-bold">{i + 1}</span>
                            <span className="flex-1 text-forge-text">{exercise?.name}</span>
                            <span className="text-forge-muted">{ex.sets}×{ex.reps}</span>
                            {ex.weight && <span className="text-forge-muted">{ex.weight}kg</span>}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </>
          ) : (
            <p className="text-forge-muted">No workout program assigned.</p>
          )}
        </div>
      )}

      {activeTab === 'nutrition' && (
        <div className="space-y-4">
          {nutritionPlan ? (
            <>
              <div className="bg-forge-card border border-forge-border rounded-xl p-5">
                <h3 className="text-lg font-bold text-forge-text mb-1">{nutritionPlan.name}</h3>
                <div className="grid grid-cols-4 gap-3 mt-4">
                  <div className="text-center">
                    <p className="text-lg font-bold text-forge-accent">{nutritionPlan.dailyTargets.calories}</p>
                    <p className="text-[10px] text-forge-muted">kcal</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-forge-text">{nutritionPlan.dailyTargets.protein}g</p>
                    <p className="text-[10px] text-forge-muted">protein</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-forge-text">{nutritionPlan.dailyTargets.carbs}g</p>
                    <p className="text-[10px] text-forge-muted">carbs</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-forge-text">{nutritionPlan.dailyTargets.fat}g</p>
                    <p className="text-[10px] text-forge-muted">fat</p>
                  </div>
                </div>
              </div>
              {nutritionPlan.meals.map(meal => (
                <div key={meal.id} className="bg-forge-card border border-forge-border rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-sm text-forge-text">{meal.name}</p>
                    <span className="text-xs text-forge-muted">{meal.time}</span>
                  </div>
                  <div className="space-y-1">
                    {meal.foods.map((food, i) => (
                      <div key={i} className="flex items-center justify-between text-xs">
                        <span className="text-forge-text">{food.name}</span>
                        <span className="text-forge-muted">{food.quantity} • {food.calories} kcal</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </>
          ) : (
            <p className="text-forge-muted">No nutrition plan assigned.</p>
          )}
        </div>
      )}

      {activeTab === 'progress' && (
        <div className="space-y-4">
          <div className="bg-forge-card border border-forge-border rounded-xl p-5">
            <h3 className="text-sm font-semibold text-forge-text mb-4">Weight History</h3>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#929992' }} interval={2} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#929992' }} domain={['dataMin - 1', 'dataMax + 1']} width={35} />
                  <Tooltip contentStyle={{ backgroundColor: '#121512', border: '1px solid #292E2A', borderRadius: '8px', fontSize: '12px' }} />
                  <Line type="monotone" dataKey="weight" stroke="#B6FF32" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-forge-card border border-forge-border rounded-xl p-5">
              <h3 className="text-sm font-semibold text-forge-text mb-3">Workout Completion</h3>
              <p className="text-3xl font-bold text-forge-accent">{completion.percentage}%</p>
              <p className="text-xs text-forge-muted mt-1">{completion.thisMonth} of {completion.totalMonth} workouts this month</p>
            </div>
            <div className="bg-forge-card border border-forge-border rounded-xl p-5">
              <h3 className="text-sm font-semibold text-forge-text mb-3">This Week</h3>
              <p className="text-3xl font-bold text-forge-text">{completion.thisWeek} / {completion.totalWeek}</p>
              <p className="text-xs text-forge-muted mt-1">workouts completed</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
