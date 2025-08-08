import React, { useState } from 'react';
import { Plus, Minus, Search, Target } from 'lucide-react';
import { useFitness } from '../contexts/FitnessContext';
import { foodDatabase } from '../data/healthTips';

const CalorieTracker: React.FC = () => {
  const { state, dispatch } = useFitness();
  const [searchTerm, setSearchTerm] = useState('');
  const [customFood, setCustomFood] = useState({ name: '', calories: '' });
  const [showCustomForm, setShowCustomForm] = useState(false);

  const filteredFoods = foodDatabase.filter(food =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addFoodItem = (food: { name: string; calories: number }) => {
    const newFoodItem = {
      id: Date.now().toString(),
      name: food.name,
      calories: food.calories,
      timestamp: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_FOOD_ITEM', payload: newFoodItem });
  };

  const removeFoodItem = (id: string) => {
    dispatch({ type: 'REMOVE_FOOD_ITEM', payload: id });
  };

  const addCustomFood = () => {
    if (customFood.name && customFood.calories) {
      addFoodItem({
        name: customFood.name,
        calories: parseInt(customFood.calories),
      });
      setCustomFood({ name: '', calories: '' });
      setShowCustomForm(false);
    }
  };

  const todayCalories = state.todayCalories.reduce((sum, item) => sum + item.calories, 0);
  const caloriesLeft = state.userData.dailyCalorieLimit - todayCalories;
  const progressPercentage = Math.min((todayCalories / state.userData.dailyCalorieLimit) * 100, 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <Target className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Calorie Tracker</h1>
        <p className="text-gray-600">Track your daily calorie intake and stay on target</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress and Today's Foods */}
        <div className="lg:col-span-2 space-y-6">
          {/* Daily Progress */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Today's Progress</h2>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Calories consumed</span>
                <span>{todayCalories} / {state.userData.dailyCalorieLimit}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all duration-300 ${
                    caloriesLeft >= 0 ? 'bg-emerald-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-emerald-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-emerald-600">{todayCalories}</div>
                <div className="text-sm text-gray-600">Consumed</div>
              </div>
              <div className={`rounded-lg p-4 ${caloriesLeft >= 0 ? 'bg-blue-50' : 'bg-red-50'}`}>
                <div className={`text-2xl font-bold ${caloriesLeft >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                  {Math.abs(caloriesLeft)}
                </div>
                <div className="text-sm text-gray-600">{caloriesLeft >= 0 ? 'Remaining' : 'Over limit'}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-gray-700">{state.userData.dailyCalorieLimit}</div>
                <div className="text-sm text-gray-600">Daily Goal</div>
              </div>
            </div>
          </div>

          {/* Today's Foods */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Today's Foods</h2>
            
            {state.todayCalories.length > 0 ? (
              <div className="space-y-3">
                {state.todayCalories.map((food) => (
                  <div key={food.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{food.name}</div>
                      <div className="text-sm text-gray-600">{food.calories} calories</div>
                    </div>
                    <button
                      onClick={() => removeFoodItem(food.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Target className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No foods logged today. Start tracking your meals!</p>
              </div>
            )}
          </div>
        </div>

        {/* Add Foods */}
        <div className="space-y-6">
          {/* Search Foods */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add Foods</h2>
            
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Search foods..."
              />
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto">
              {filteredFoods.map((food, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                  <div>
                    <div className="font-medium text-gray-900">{food.name}</div>
                    <div className="text-sm text-gray-600">{food.calories} calories</div>
                  </div>
                  <button
                    onClick={() => addFoodItem(food)}
                    className="p-2 text-emerald-500 hover:bg-emerald-50 rounded-lg transition-colors duration-200"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Custom Food */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Custom Food</h3>
            
            {!showCustomForm ? (
              <button
                onClick={() => setShowCustomForm(true)}
                className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-emerald-300 hover:text-emerald-600 transition-colors duration-200"
              >
                <Plus className="h-5 w-5 mx-auto mb-1" />
                Add custom food item
              </button>
            ) : (
              <div className="space-y-4">
                <input
                  type="text"
                  value={customFood.name}
                  onChange={(e) => setCustomFood({ ...customFood, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Food name"
                />
                <input
                  type="number"
                  value={customFood.calories}
                  onChange={(e) => setCustomFood({ ...customFood, calories: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Calories"
                />
                <div className="flex space-x-2">
                  <button
                    onClick={addCustomFood}
                    className="flex-1 bg-emerald-500 text-white py-2 px-4 rounded-lg hover:bg-emerald-600 transition-colors duration-200"
                  >
                    Add Food
                  </button>
                  <button
                    onClick={() => {
                      setShowCustomForm(false);
                      setCustomFood({ name: '', calories: '' });
                    }}
                    className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalorieTracker;