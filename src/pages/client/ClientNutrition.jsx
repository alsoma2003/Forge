import { useAuth } from '../../context/AuthContext';
import { getNutritionPlanByClientId } from '../../data/nutrition';
import { Droplets, Flame, Beef, Wheat, Droplet, MessageSquare } from 'lucide-react';
import { useState } from 'react';

export default function ClientNutrition() {
  const { user } = useAuth();
  const plan = getNutritionPlanByClientId(user.id);
  const [waterIntake, setWaterIntake] = useState(2.4);

  if (!plan) {
    return (
      <div className="max-w-lg mx-auto px-4 pt-6">
        <h1 className="text-2xl font-bold text-forge-text mb-2">Nutrition</h1>
        <p className="text-forge-muted">No nutrition plan assigned yet.</p>
      </div>
    );
  }

  const { dailyTargets } = plan;
  const waterPercentage = Math.min((waterIntake / dailyTargets.water) * 100, 100);

  const MacroRing = ({ value, max, color, label, unit }) => {
    const percentage = Math.min((value / max) * 100, 100);
    const circumference = 2 * Math.PI * 28;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="flex flex-col items-center">
        <div className="relative w-16 h-16">
          <svg className="w-16 h-16 transform -rotate-90">
            <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="none" className="text-forge-surface" />
            <circle cx="32" cy="32" r="28" stroke={color} strokeWidth="4" fill="none"
              strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round"
              className="transition-all duration-500" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-forge-text">{max}</span>
          </div>
        </div>
        <p className="text-[10px] text-forge-muted mt-1">{label}</p>
        <p className="text-[10px] text-forge-muted">{unit}</p>
      </div>
    );
  };

  return (
    <div className="max-w-lg mx-auto px-4 pt-6 pb-4">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-forge-text">Nutrition</h1>
        <p className="text-forge-muted text-sm mt-0.5">{plan.name}</p>
      </div>

      {/* Daily Targets */}
      <div className="bg-forge-card border border-forge-border rounded-2xl p-5 mb-5">
        <h3 className="text-xs font-semibold text-forge-muted uppercase tracking-wide mb-4">Daily Targets</h3>
        <div className="flex items-center justify-around">
          <MacroRing value={0} max={dailyTargets.calories} color="#B6FF32" label="Calories" unit="kcal" />
          <MacroRing value={0} max={dailyTargets.protein} color="#42E87B" label="Protein" unit="g" />
          <MacroRing value={0} max={dailyTargets.carbs} color="#FF9D32" label="Carbs" unit="g" />
          <MacroRing value={0} max={dailyTargets.fat} color="#8B5CF6" label="Fat" unit="g" />
        </div>
      </div>

      {/* Water Intake */}
      <div className="bg-forge-card border border-forge-border rounded-2xl p-5 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-semibold text-forge-text">Water Intake</h3>
          </div>
          <span className="text-sm text-forge-text font-medium">{waterIntake} / {dailyTargets.water} L</span>
        </div>
        <div className="w-full h-2.5 bg-forge-surface rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-400 rounded-full transition-all duration-300"
            style={{ width: `${waterPercentage}%` }}
          />
        </div>
        <div className="flex gap-2 mt-3">
          {[0.25, 0.5, 0.75].map(amount => (
            <button
              key={amount}
              onClick={() => setWaterIntake(prev => Math.min(prev + amount, dailyTargets.water + 1))}
              className="flex-1 bg-forge-surface border border-forge-border rounded-lg py-1.5 text-xs text-forge-muted hover:text-forge-text hover:border-blue-400/30 transition-colors"
            >
              +{amount}L
            </button>
          ))}
        </div>
      </div>

      {/* Meals */}
      <div className="space-y-3">
        {plan.meals.map((meal) => {
          const mealCalories = meal.foods.reduce((sum, f) => sum + f.calories, 0);
          const mealProtein = meal.foods.reduce((sum, f) => sum + f.protein, 0);
          const mealCarbs = meal.foods.reduce((sum, f) => sum + f.carbs, 0);
          const mealFat = meal.foods.reduce((sum, f) => sum + f.fat, 0);

          return (
            <div key={meal.id} className="bg-forge-card border border-forge-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-sm text-forge-text">{meal.name}</h4>
                  <p className="text-[10px] text-forge-muted">{meal.time}</p>
                </div>
                <span className="text-sm font-bold text-forge-accent">{mealCalories} kcal</span>
              </div>

              {/* Foods list */}
              <div className="space-y-1.5 mb-3">
                {meal.foods.map((food, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <span className="text-forge-text">{food.name}</span>
                    <span className="text-forge-muted">{food.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Macro row */}
              <div className="flex items-center gap-3 text-[10px] text-forge-muted border-t border-forge-border pt-2">
                <span className="flex items-center gap-1"><Beef className="w-3 h-3" /> {mealProtein}g P</span>
                <span className="flex items-center gap-1"><Wheat className="w-3 h-3" /> {mealCarbs}g C</span>
                <span className="flex items-center gap-1"><Droplet className="w-3 h-3" /> {mealFat}g F</span>
              </div>

              {/* Trainer notes */}
              {meal.notes && (
                <div className="flex gap-2 mt-3 pt-2 border-t border-forge-border">
                  <MessageSquare className="w-3.5 h-3.5 text-forge-accent shrink-0 mt-0.5" />
                  <p className="text-[10px] text-forge-muted italic">"{meal.notes}"</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
