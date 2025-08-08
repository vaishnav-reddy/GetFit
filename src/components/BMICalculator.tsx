import React, { useState } from 'react';
import { Calculator, User, Target } from 'lucide-react';
import { useFitness } from '../contexts/FitnessContext';

const BMICalculator: React.FC = () => {
  const { state, dispatch } = useFitness();
  const [height, setHeight] = useState(state.userData.height || '');
  const [weight, setWeight] = useState(state.userData.weight || '');
  const [age, setAge] = useState(state.userData.age || '');
  const [name, setName] = useState(state.userData.name || '');
  const [fitnessGoal, setFitnessGoal] = useState(state.userData.fitnessGoal || '');

  const calculateBMI = () => {
    const h = parseFloat(height.toString());
    const w = parseFloat(weight.toString());
    if (h > 0 && w > 0) {
      const heightInMeters = h / 100;
      return w / (heightInMeters * heightInMeters);
    }
    return 0;
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { text: 'Underweight', color: 'text-blue-600', bg: 'bg-blue-50' };
    if (bmi < 25) return { text: 'Normal weight', color: 'text-green-600', bg: 'bg-green-50' };
    if (bmi < 30) return { text: 'Overweight', color: 'text-orange-600', bg: 'bg-orange-50' };
    return { text: 'Obese', color: 'text-red-600', bg: 'bg-red-50' };
  };

  const getRecommendations = (bmi: number) => {
    if (bmi < 18.5) {
      return [
        'Consider a muscle-building program with strength training',
        'Increase calorie intake with nutrient-dense foods',
        'Consult with a nutritionist for a weight gain plan',
      ];
    }
    if (bmi < 25) {
      return [
        'Maintain your current weight with balanced nutrition',
        'Focus on strength training and cardiovascular fitness',
        'Continue healthy eating habits and regular exercise',
      ];
    }
    if (bmi < 30) {
      return [
        'Consider a weight loss program with calorie deficit',
        'Increase physical activity with cardio and strength training',
        'Focus on portion control and nutrient-dense foods',
      ];
    }
    return [
      'Consult with a healthcare provider for a comprehensive plan',
      'Start with low-impact exercises and gradually increase intensity',
      'Consider working with a nutritionist and fitness trainer',
    ];
  };

  const handleSaveData = () => {
    const userData = {
      name: name.toString(),
      age: parseInt(age.toString()) || 0,
      height: parseFloat(height.toString()) || 0,
      weight: parseFloat(weight.toString()) || 0,
      fitnessGoal: fitnessGoal as 'weight-loss' | 'muscle-gain' | 'endurance' | '',
      dailyCalorieLimit: calculateDailyCalories(),
    };

    dispatch({ type: 'SET_USER_DATA', payload: userData });
  };

  const calculateDailyCalories = () => {
    const h = parseFloat(height.toString());
    const w = parseFloat(weight.toString());
    const a = parseInt(age.toString());
    
    if (h > 0 && w > 0 && a > 0) {
      // Basic BMR calculation (simplified)
      let bmr = 10 * w + 6.25 * h - 5 * a + 5; // Male formula as baseline
      
      // Adjust based on fitness goal
      if (fitnessGoal === 'weight-loss') {
        return Math.round(bmr * 1.4); // Slight deficit
      } else if (fitnessGoal === 'muscle-gain') {
        return Math.round(bmr * 1.7); // Surplus for muscle building
      } else {
        return Math.round(bmr * 1.55); // Maintenance
      }
    }
    return 2000; // Default
  };

  const bmi = calculateBMI();
  const bmiCategory = bmi > 0 ? getBMICategory(bmi) : null;
  const recommendations = bmi > 0 ? getRecommendations(bmi) : [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <Calculator className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">BMI Calculator</h1>
        <p className="text-gray-600">Calculate your Body Mass Index and get personalized recommendations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center mb-6">
            <User className="h-5 w-5 text-emerald-500 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Your Information</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Enter your age"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Enter your height in centimeters"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Enter your weight in kilograms"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fitness Goal</label>
              <select
                value={fitnessGoal}
                onChange={(e) => setFitnessGoal(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="">Select your goal</option>
                <option value="weight-loss">Weight Loss</option>
                <option value="muscle-gain">Muscle Gain</option>
                <option value="endurance">Endurance</option>
              </select>
            </div>

            <button
              onClick={handleSaveData}
              className="w-full bg-emerald-500 text-white py-3 px-4 rounded-lg hover:bg-emerald-600 transition-colors duration-200 font-medium"
            >
              Save & Calculate BMI
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {bmi > 0 && (
            <>
              {/* BMI Result */}
              <div className={`rounded-xl p-6 border ${bmiCategory?.bg} ${bmiCategory?.color.replace('text-', 'border-')}`}>
                <h3 className="text-xl font-semibold mb-4">Your BMI Result</h3>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">{bmi.toFixed(1)}</div>
                  <div className={`text-lg font-medium ${bmiCategory?.color}`}>{bmiCategory?.text}</div>
                </div>
              </div>

              {/* Daily Calories */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center mb-4">
                  <Target className="h-5 w-5 text-emerald-500 mr-2" />
                  <h3 className="text-xl font-semibold text-gray-900">Daily Calorie Target</h3>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600 mb-2">{calculateDailyCalories()}</div>
                  <div className="text-gray-600">calories per day</div>
                  <div className="text-sm text-gray-500 mt-2">
                    Based on your goal: {fitnessGoal.replace('-', ' ').toUpperCase() || 'Maintenance'}
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Recommendations</h3>
                <ul className="space-y-3">
                  {recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {bmi === 0 && (
            <div className="bg-gray-50 rounded-xl p-8 text-center border border-gray-200">
              <Calculator className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Calculate</h3>
              <p className="text-gray-600">Enter your height and weight to see your BMI results and personalized recommendations.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;