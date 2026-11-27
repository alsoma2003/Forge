import { useState } from 'react';
import { getAllNutritionPlans } from '../../data/nutrition';
import { getUserById } from '../../data/users';
import { Plus, ChevronDown, ChevronRight, Flame, Beef, Wheat, Droplet } from 'lucide-react';

export default function TrainerNutrition() {
  const plans = getAllNutritionPlans();
  const [expandedPlan, setExpandedPlan] = useState(plans[0]?.id || null);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-forge-text">Nutrition Plans</h1>
          <p className="text-forge-muted text-sm mt-0.5">{plans.length} active plans</p>
        </div>
        <button className="flex items-center gap-2 bg-forge-accent text-forge-bg font-semibold rounded-xl px-4 py-2.5 text-sm hover:bg-forge-accent/90 transition-all">
          <Plus className="w-4 h-4" />
          New Plan
        </button>
      </div>

      <div className="space-y-4">
        {plans.map(plan => {
          const client = getUserById(plan.clientId);
          const isExpanded = expandedPlan === plan.id;

          return (
            <div key={plan.id} className="bg-forge-card border border-forge-border rounded-xl overflow-hidden">
              {/* Plan header */}
              <button
                onClick={() => setExpandedPlan(isExpanded ? null : plan.id)}
                className="w-full flex items-center gap-4 p-5 text-left hover:bg-forge-surface/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-forge-text">{plan.name}</h3>
                  <p className="text-sm text-forge-muted mt-0.5">
                    {client?.firstName} {client?.lastName}
                  </p>
                </div>

                {/* Macro summary */}
                <div className="hidden md:flex items-center gap-4 text-xs text-forge-muted">
                  <span className="flex items-center gap-1">
                    <Flame className="w-3 h-3 text-forge-accent" /> {plan.dailyTargets.calories} kcal
                  </span>
                  <span className="flex items-center gap-1">
                    <Beef className="w-3 h-3 text-forge-success" /> {plan.dailyTargets.protein}g
                  </span>
                  <span className="flex items-center gap-1">
                    <Wheat className="w-3 h-3 text-forge-warning" /> {plan.dailyTargets.carbs}g
                  </span>
                  <span className="flex items-center gap-1">
                    <Droplet className="w-3 h-3 text-purple-400" /> {plan.dailyTargets.fat}g
                  </span>
                </div>

                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  plan.status === 'active' ? 'bg-forge-success/10 text-forge-success' : 'bg-forge-surface text-forge-muted'
                }`}>
                  {plan.status}
                </span>
                {isExpanded ? <ChevronDown className="w-5 h-5 text-forge-muted" /> : <ChevronRight className="w-5 h-5 text-forge-muted" />}
              </button>

              {/* Expanded content */}
              {isExpanded && (
                <div className="border-t border-forge-border px-5 pb-5 pt-4">
                  {/* Targets */}
                  <div className="grid grid-cols-5 gap-3 mb-5">
                    <div className="bg-forge-surface rounded-xl p-3 text-center">
                      <p className="text-lg font-bold text-forge-accent">{plan.dailyTargets.calories}</p>
                      <p className="text-[10px] text-forge-muted">Calories</p>
                    </div>
                    <div className="bg-forge-surface rounded-xl p-3 text-center">
                      <p className="text-lg font-bold text-forge-text">{plan.dailyTargets.protein}g</p>
                      <p className="text-[10px] text-forge-muted">Protein</p>
                    </div>
                    <div className="bg-forge-surface rounded-xl p-3 text-center">
                      <p className="text-lg font-bold text-forge-text">{plan.dailyTargets.carbs}g</p>
                      <p className="text-[10px] text-forge-muted">Carbs</p>
                    </div>
                    <div className="bg-forge-surface rounded-xl p-3 text-center">
                      <p className="text-lg font-bold text-forge-text">{plan.dailyTargets.fat}g</p>
                      <p className="text-[10px] text-forge-muted">Fat</p>
                    </div>
                    <div className="bg-forge-surface rounded-xl p-3 text-center">
                      <p className="text-lg font-bold text-forge-text">{plan.dailyTargets.water}L</p>
                      <p className="text-[10px] text-forge-muted">Water</p>
                    </div>
                  </div>

                  {/* Meals */}
                  <div className="space-y-3">
                    {plan.meals.map(meal => {
                      const mealCals = meal.foods.reduce((s, f) => s + f.calories, 0);
                      const mealProtein = meal.foods.reduce((s, f) => s + f.protein, 0);

                      return (
                        <div key={meal.id} className="bg-forge-surface border border-forge-border rounded-xl p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-semibold text-sm text-forge-text">{meal.name}</p>
                              <p className="text-[10px] text-forge-muted">{meal.time}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-forge-accent">{mealCals} kcal</p>
                              <p className="text-[10px] text-forge-muted">{mealProtein}g protein</p>
                            </div>
                          </div>
                          <div className="space-y-1">
                            {meal.foods.map((food, i) => (
                              <div key={i} className="flex items-center justify-between text-xs">
                                <span className="text-forge-text">{food.name}</span>
                                <span className="text-forge-muted">{food.quantity}</span>
                              </div>
                            ))}
                          </div>
                          {meal.notes && (
                            <p className="text-[10px] text-forge-muted italic mt-2 pt-2 border-t border-forge-border">
                              Note: {meal.notes}
                            </p>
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
