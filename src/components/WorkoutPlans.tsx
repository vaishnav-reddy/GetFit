import React, { useState } from 'react';
import { Dumbbell, Target, Clock, Star } from 'lucide-react';
import { useFitness } from '../contexts/FitnessContext';
import { workoutPlans } from '../data/healthTips';

const WorkoutPlans: React.FC = () => {
  const { state } = useFitness();
  const [selectedGoal, setSelectedGoal] = useState(state.userData.fitnessGoal || 'weight-loss');
  const [selectedLevel, setSelectedLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');

  const currentPlan = workoutPlans[selectedGoal as keyof typeof workoutPlans];

  const goalOptions = [
    { id: 'weight-loss', label: 'Weight Loss', icon: '🔥', color: 'text-red-500' },
    { id: 'muscle-gain', label: 'Muscle Gain', icon: '💪', color: 'text-blue-500' },
    { id: 'endurance', label: 'Endurance', icon: '🏃', color: 'text-green-500' },
  ];

  const levelOptions = [
    { id: 'beginner', label: 'Beginner', description: 'New to fitness or returning after a break' },
    { id: 'intermediate', label: 'Intermediate', description: 'Regular exercise routine for 3-6 months' },
    { id: 'advanced', label: 'Advanced', description: 'Consistent training for over 6 months' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <Dumbbell className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Workout Plans</h1>
        <p className="text-gray-600">Get personalized workout recommendations based on your fitness goals</p>
      </div>

      {/* Goal Selection */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Choose Your Fitness Goal</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {goalOptions.map((goal) => (
            <button
              key={goal.id}
              onClick={() => setSelectedGoal(goal.id)}
              className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                selectedGoal === goal.id
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50'
              }`}
            >
              <div className="text-3xl mb-3">{goal.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{goal.label}</h3>
              <div className={`text-sm ${goal.color}`}>
                {goal.id === 'weight-loss' && 'Burn calories and lose fat'}
                {goal.id === 'muscle-gain' && 'Build strength and muscle mass'}
                {goal.id === 'endurance' && 'Improve cardiovascular fitness'}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Level Selection */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Select Your Fitness Level</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {levelOptions.map((level) => (
            <button
              key={level.id}
              onClick={() => setSelectedLevel(level.id as 'beginner' | 'intermediate' | 'advanced')}
              className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                selectedLevel === level.id
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50'
              }`}
            >
              <div className="flex items-center mb-2">
                <Star className={`h-5 w-5 mr-2 ${selectedLevel === level.id ? 'text-emerald-500' : 'text-gray-400'}`} />
                <h3 className="text-lg font-semibold text-gray-900">{level.label}</h3>
              </div>
              <p className="text-sm text-gray-600">{level.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Workout Plan */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center mb-6">
          <Target className="h-6 w-6 text-emerald-500 mr-3" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{currentPlan.title}</h2>
            <p className="text-gray-600">{currentPlan.description}</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl p-6 border border-emerald-100 mb-6">
          <div className="flex items-center mb-4">
            <Clock className="h-5 w-5 text-emerald-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">
              {selectedLevel.charAt(0).toUpperCase() + selectedLevel.slice(1)} Level Plan
            </h3>
          </div>
          
          <div className="space-y-3">
            {currentPlan[selectedLevel].map((exercise, index) => (
              <div key={index} className="flex items-start">
                <div className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                  {index + 1}
                </div>
                <span className="text-gray-700 leading-relaxed">{exercise}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
            <h4 className="text-lg font-semibold text-blue-900 mb-3">💡 Pro Tips</h4>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Start slowly and gradually increase intensity</li>
              <li>• Always warm up before and cool down after workouts</li>
              <li>• Stay hydrated throughout your session</li>
              <li>• Listen to your body and rest when needed</li>
            </ul>
          </div>

          <div className="bg-green-50 rounded-xl p-6 border border-green-100">
            <h4 className="text-lg font-semibold text-green-900 mb-3">📅 Weekly Schedule</h4>
            <ul className="space-y-2 text-sm text-green-800">
              <li>• Beginner: 3 days per week</li>
              <li>• Intermediate: 4-5 days per week</li>
              <li>• Advanced: 5-6 days per week</li>
              <li>• Always include at least 1 rest day</li>
            </ul>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 text-center">
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Ready to Start?</h4>
            <p className="text-gray-600 mb-4">
              Set up reminders to stay consistent with your workout routine!
            </p>
            <div className="text-sm text-emerald-600 font-medium">
              Go to Reminders to schedule your workouts →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutPlans;