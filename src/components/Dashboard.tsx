import React, { useEffect } from 'react';
import { Activity, Target, Droplets, Clock } from 'lucide-react';
import { useFitness } from '../contexts/FitnessContext';
import { healthTips } from '../data/healthTips';

const Dashboard: React.FC = () => {
  const { state, dispatch } = useFitness();

  // Set random tip on component mount
  useEffect(() => {
    if (!state.currentTip) {
      const randomTip = healthTips[Math.floor(Math.random() * healthTips.length)];
      dispatch({ type: 'SET_CURRENT_TIP', payload: randomTip });
    }
  }, [state.currentTip, dispatch]);

  const calculateBMI = () => {
    if (state.userData.height > 0 && state.userData.weight > 0) {
      const heightInMeters = state.userData.height / 100;
      return (state.userData.weight / (heightInMeters * heightInMeters)).toFixed(1);
    }
    return null;
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { text: 'Underweight', color: 'text-blue-600' };
    if (bmi < 25) return { text: 'Normal', color: 'text-green-600' };
    if (bmi < 30) return { text: 'Overweight', color: 'text-orange-600' };
    return { text: 'Obese', color: 'text-red-600' };
  };

  const todayCalories = state.todayCalories.reduce((sum, item) => sum + item.calories, 0);
  const caloriesLeft = state.userData.dailyCalorieLimit - todayCalories;
  const bmi = calculateBMI();
  const bmiCategory = bmi ? getBMICategory(parseFloat(bmi)) : null;

  const getNewTip = () => {
    const availableTips = healthTips.filter(tip => tip !== state.currentTip);
    const randomTip = availableTips[Math.floor(Math.random() * availableTips.length)];
    dispatch({ type: 'SET_CURRENT_TIP', payload: randomTip });
  };

  const stats = [
    {
      icon: <Activity className="h-6 w-6" />,
      label: 'BMI',
      value: bmi || '--',
      subtitle: bmiCategory?.text || 'Not calculated',
      color: bmiCategory?.color || 'text-gray-600',
    },
    {
      icon: <Target className="h-6 w-6" />,
      label: 'Calories Today',
      value: todayCalories,
      subtitle: `${caloriesLeft} left`,
      color: caloriesLeft >= 0 ? 'text-green-600' : 'text-red-600',
    },
    {
      icon: <Droplets className="h-6 w-6" />,
      label: 'Water Goal',
      value: '8 glasses',
      subtitle: 'Daily target',
      color: 'text-blue-600',
    },
    {
      icon: <Clock className="h-6 w-6" />,
      label: 'Active Reminders',
      value: state.reminders.filter(r => r.enabled).length,
      subtitle: 'Scheduled today',
      color: 'text-purple-600',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to FitZone{state.userData.name ? `, ${state.userData.name}` : ''}! 🏋️‍♀️
        </h1>
        <p className="text-gray-600">
          Track your fitness journey and achieve your health goals with our comprehensive tools.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="text-emerald-500">{stat.icon}</div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-600">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className={`text-sm ${stat.color}`}>{stat.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Daily Health Tip */}
      <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl p-6 mb-8 border border-emerald-100">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">💡 Daily Health Tip</h3>
            <p className="text-gray-700 leading-relaxed">{state.currentTip}</p>
          </div>
          <button
            onClick={getNewTip}
            className="ml-4 px-4 py-2 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors duration-200 text-sm font-medium"
          >
            New Tip
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">🎯 Fitness Goal</h3>
          <p className="text-gray-600 mb-4">
            {state.userData.fitnessGoal 
              ? `Current goal: ${state.userData.fitnessGoal.replace('-', ' ').toUpperCase()}`
              : 'Set your fitness goal to get personalized workouts'
            }
          </p>
          <div className="text-sm text-emerald-600 font-medium">
            Visit BMI Calculator to set your goal →
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">🍎 Nutrition Today</h3>
          <p className="text-gray-600 mb-4">
            {state.todayCalories.length > 0 
              ? `${state.todayCalories.length} food items logged`
              : 'Start tracking your calories for the day'
            }
          </p>
          <div className="text-sm text-emerald-600 font-medium">
            Go to Calorie Tracker →
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">⏰ Stay Consistent</h3>
          <p className="text-gray-600 mb-4">
            {state.reminders.length > 0 
              ? `${state.reminders.filter(r => r.enabled).length} active reminders`
              : 'Set up reminders for water, meals, and workouts'
            }
          </p>
          <div className="text-sm text-emerald-600 font-medium">
            Manage Reminders →
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;