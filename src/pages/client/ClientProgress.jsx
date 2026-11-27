import { useAuth } from '../../context/AuthContext';
import { getWeightHistory, getPersonalRecords, getWorkoutCompletion } from '../../data/progress';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingDown, TrendingUp, Trophy, Target, Calendar } from 'lucide-react';

export default function ClientProgress() {
  const { user } = useAuth();
  const weightData = getWeightHistory(user.id);
  const prs = getPersonalRecords(user.id);
  const completion = getWorkoutCompletion(user.id);

  const startWeight = weightData[0]?.weight || 0;
  const currentWeight = weightData[weightData.length - 1]?.weight || 0;
  const weightChange = (currentWeight - startWeight).toFixed(1);
  const isGaining = parseFloat(weightChange) > 0;

  const chartData = weightData.map(d => ({
    date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    weight: d.weight,
  }));

  return (
    <div className="max-w-lg mx-auto px-4 pt-6 pb-4">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-forge-text">Progress</h1>
        <p className="text-forge-muted text-sm mt-0.5">Track your transformation</p>
      </div>

      {/* Weight Chart */}
      <div className="bg-forge-card border border-forge-border rounded-2xl p-5 mb-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-forge-text">Body Weight</h3>
          <div className={`flex items-center gap-1 text-xs font-medium ${
            isGaining ? 'text-forge-accent' : 'text-forge-success'
          }`}>
            {isGaining ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {weightChange > 0 ? '+' : ''}{weightChange} kg
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center">
            <p className="text-lg font-bold text-forge-text">{startWeight}</p>
            <p className="text-[10px] text-forge-muted">Start (kg)</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-forge-accent">{currentWeight}</p>
            <p className="text-[10px] text-forge-muted">Current (kg)</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-forge-text">{user.targetWeight}</p>
            <p className="text-[10px] text-forge-muted">Target (kg)</p>
          </div>
        </div>

        {/* Chart */}
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#929992' }}
                interval={2}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#929992' }}
                domain={['dataMin - 1', 'dataMax + 1']}
                width={35}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#121512',
                  border: '1px solid #292E2A',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
                labelStyle={{ color: '#929992' }}
                itemStyle={{ color: '#B6FF32' }}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#B6FF32"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: '#B6FF32' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Workout Consistency */}
      <div className="bg-forge-card border border-forge-border rounded-2xl p-5 mb-5">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-forge-accent" />
          <h3 className="text-sm font-semibold text-forge-text">Workout Consistency</h3>
        </div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-2xl font-bold text-forge-text">{completion.thisMonth}</p>
            <p className="text-xs text-forge-muted">workouts this month</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-forge-accent">{completion.percentage}%</p>
            <p className="text-xs text-forge-muted">completion</p>
          </div>
        </div>
        <div className="w-full h-2.5 bg-forge-surface rounded-full overflow-hidden">
          <div
            className="h-full bg-forge-accent rounded-full"
            style={{ width: `${completion.percentage}%` }}
          />
        </div>
      </div>

      {/* Personal Records */}
      <div className="bg-forge-card border border-forge-border rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-4 h-4 text-forge-warning" />
          <h3 className="text-sm font-semibold text-forge-text">Personal Records</h3>
        </div>
        <div className="space-y-3">
          {prs.map((pr, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-forge-border last:border-0">
              <div>
                <p className="text-sm font-medium text-forge-text">{pr.exercise}</p>
                <p className="text-[10px] text-forge-muted">
                  {new Date(pr.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </p>
              </div>
              <p className="text-lg font-bold text-forge-accent">{pr.weight} kg</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
