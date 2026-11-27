export const nutritionPlans = [
  {
    id: 'np-1',
    clientId: 'client-1',
    trainerId: 'trainer-1',
    name: 'Muscle Gain — Bulk Phase',
    status: 'active',
    dailyTargets: {
      calories: 2850,
      protein: 190,
      carbs: 320,
      fat: 85,
      water: 3.5,
    },
    meals: [
      {
        id: 'meal-1',
        name: 'Breakfast',
        time: '7:30 AM',
        notes: 'Eat within 30 minutes of waking. Drink at least 500ml of water with breakfast.',
        foods: [
          { name: 'Oatmeal', quantity: '80g', calories: 300, protein: 10, carbs: 54, fat: 6 },
          { name: 'Whole Eggs', quantity: '3 large', calories: 210, protein: 18, carbs: 1, fat: 15 },
          { name: 'Banana', quantity: '1 medium', calories: 105, protein: 1, carbs: 27, fat: 0 },
          { name: 'Greek Yogurt', quantity: '150g', calories: 130, protein: 15, carbs: 6, fat: 5 },
        ],
      },
      {
        id: 'meal-2',
        name: 'Lunch',
        time: '12:30 PM',
        notes: 'Prep this the night before for convenience.',
        foods: [
          { name: 'Chicken Breast', quantity: '200g', calories: 330, protein: 62, carbs: 0, fat: 7 },
          { name: 'Brown Rice', quantity: '150g cooked', calories: 180, protein: 4, carbs: 38, fat: 1 },
          { name: 'Mixed Vegetables', quantity: '150g', calories: 65, protein: 3, carbs: 12, fat: 1 },
          { name: 'Olive Oil', quantity: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
        ],
      },
      {
        id: 'meal-3',
        name: 'Pre-Workout Snack',
        time: '3:30 PM',
        notes: 'Eat 60-90 minutes before training.',
        foods: [
          { name: 'Rice Cakes', quantity: '3 cakes', calories: 105, protein: 2, carbs: 23, fat: 1 },
          { name: 'Peanut Butter', quantity: '2 tbsp', calories: 190, protein: 8, carbs: 6, fat: 16 },
          { name: 'Honey', quantity: '1 tbsp', calories: 60, protein: 0, carbs: 17, fat: 0 },
        ],
      },
      {
        id: 'meal-4',
        name: 'Post-Workout',
        time: '6:00 PM',
        notes: 'Within 30 minutes of finishing training. Fast-digesting carbs + protein.',
        foods: [
          { name: 'Whey Protein', quantity: '1.5 scoops', calories: 180, protein: 37, carbs: 3, fat: 2 },
          { name: 'Dextrose', quantity: '40g', calories: 160, protein: 0, carbs: 40, fat: 0 },
          { name: 'Creatine', quantity: '5g', calories: 0, protein: 0, carbs: 0, fat: 0 },
        ],
      },
      {
        id: 'meal-5',
        name: 'Dinner',
        time: '8:00 PM',
        notes: 'Last meal of the day. Keep it balanced.',
        foods: [
          { name: 'Salmon', quantity: '180g', calories: 360, protein: 36, carbs: 0, fat: 22 },
          { name: 'Sweet Potato', quantity: '200g', calories: 180, protein: 4, carbs: 42, fat: 0 },
          { name: 'Broccoli', quantity: '100g', calories: 35, protein: 3, carbs: 7, fat: 0 },
          { name: 'Avocado', quantity: '1/2', calories: 120, protein: 2, carbs: 6, fat: 11 },
        ],
      },
    ],
  },
  {
    id: 'np-2',
    clientId: 'client-2',
    trainerId: 'trainer-1',
    name: 'Fat Loss — Deficit Phase',
    status: 'active',
    dailyTargets: {
      calories: 1650,
      protein: 140,
      carbs: 130,
      fat: 55,
      water: 3.0,
    },
    meals: [
      {
        id: 'meal-6',
        name: 'Breakfast',
        time: '8:00 AM',
        notes: 'High protein start. Black coffee is fine.',
        foods: [
          { name: 'Egg Whites', quantity: '5 large', calories: 85, protein: 18, carbs: 1, fat: 0 },
          { name: 'Whole Egg', quantity: '1 large', calories: 70, protein: 6, carbs: 0, fat: 5 },
          { name: 'Spinach', quantity: '50g', calories: 12, protein: 2, carbs: 1, fat: 0 },
          { name: 'Whole Wheat Toast', quantity: '1 slice', calories: 80, protein: 4, carbs: 15, fat: 1 },
        ],
      },
      {
        id: 'meal-7',
        name: 'Lunch',
        time: '12:30 PM',
        notes: 'Big salad base keeps volume high and calories low.',
        foods: [
          { name: 'Grilled Chicken', quantity: '150g', calories: 248, protein: 47, carbs: 0, fat: 5 },
          { name: 'Mixed Greens', quantity: '100g', calories: 20, protein: 2, carbs: 3, fat: 0 },
          { name: 'Quinoa', quantity: '80g cooked', calories: 96, protein: 4, carbs: 17, fat: 2 },
          { name: 'Light Dressing', quantity: '1 tbsp', calories: 40, protein: 0, carbs: 3, fat: 3 },
        ],
      },
      {
        id: 'meal-8',
        name: 'Snack',
        time: '3:30 PM',
        notes: 'Keep it simple. High protein to control hunger.',
        foods: [
          { name: 'Greek Yogurt (0% fat)', quantity: '200g', calories: 120, protein: 22, carbs: 8, fat: 0 },
          { name: 'Berries', quantity: '80g', calories: 40, protein: 1, carbs: 10, fat: 0 },
        ],
      },
      {
        id: 'meal-9',
        name: 'Dinner',
        time: '7:00 PM',
        notes: 'Lean protein + vegetables. Avoid starchy carbs at night.',
        foods: [
          { name: 'White Fish', quantity: '180g', calories: 180, protein: 36, carbs: 0, fat: 3 },
          { name: 'Asparagus', quantity: '100g', calories: 20, protein: 2, carbs: 4, fat: 0 },
          { name: 'Cherry Tomatoes', quantity: '80g', calories: 15, protein: 1, carbs: 3, fat: 0 },
          { name: 'Olive Oil', quantity: '1 tsp', calories: 40, protein: 0, carbs: 0, fat: 5 },
        ],
      },
    ],
  },
];

export const getNutritionPlanByClientId = (clientId) => nutritionPlans.find(p => p.clientId === clientId && p.status === 'active');
export const getNutritionPlanById = (id) => nutritionPlans.find(p => p.id === id);
export const getAllNutritionPlans = () => nutritionPlans;
