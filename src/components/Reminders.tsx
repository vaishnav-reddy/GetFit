import React, { useState, useEffect } from 'react';
import { Bell, Plus, Trash2, Clock, Droplets, Utensils, Dumbbell } from 'lucide-react';
import { useFitness } from '../contexts/FitnessContext';

const Reminders: React.FC = () => {
  const { state, dispatch } = useFitness();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newReminder, setNewReminder] = useState({
    type: 'water' as 'water' | 'meal' | 'workout',
    time: '',
  });

  // Request notification permission on component mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Set up notification intervals
  useEffect(() => {
    const intervals: NodeJS.Timeout[] = [];

    state.reminders.forEach((reminder) => {
      if (reminder.enabled) {
        const [hours, minutes] = reminder.time.split(':').map(Number);
        const now = new Date();
        const reminderTime = new Date();
        reminderTime.setHours(hours, minutes, 0, 0);

        // If the time has passed today, set for tomorrow
        if (reminderTime < now) {
          reminderTime.setDate(reminderTime.getDate() + 1);
        }

        const msUntilReminder = reminderTime.getTime() - now.getTime();

        const timeoutId = setTimeout(() => {
          showNotification(reminder.type);
          
          // Set up daily recurring reminders
          const intervalId = setInterval(() => {
            showNotification(reminder.type);
          }, 24 * 60 * 60 * 1000); // 24 hours
          
          intervals.push(intervalId);
        }, msUntilReminder);

        intervals.push(timeoutId);
      }
    });

    return () => {
      intervals.forEach(clearInterval);
    };
  }, [state.reminders]);

  const showNotification = (type: 'water' | 'meal' | 'workout') => {
    if ('Notification' in window && Notification.permission === 'granted') {
      const messages = {
        water: {
          title: '💧 Hydration Reminder',
          body: "Time to drink some water! Stay hydrated for better health.",
        },
        meal: {
          title: '🍽️ Meal Reminder',
          body: "Time for your meal! Don't skip meals to maintain your energy.",
        },
        workout: {
          title: '💪 Workout Reminder',
          body: "Time to exercise! Your body will thank you for staying active.",
        },
      };

      new Notification(messages[type].title, {
        body: messages[type].body,
        icon: '/vite.svg',
      });
    } else {
      // Fallback to browser alert if notifications aren't supported/permitted
      const messages = {
        water: "💧 Time to drink some water!",
        meal: "🍽️ Time for your meal!",
        workout: "💪 Time to exercise!",
      };
      alert(messages[type]);
    }
  };

  const addReminder = () => {
    if (newReminder.time) {
      const reminder = {
        id: Date.now().toString(),
        type: newReminder.type,
        time: newReminder.time,
        enabled: true,
      };

      dispatch({
        type: 'SET_REMINDERS',
        payload: [...state.reminders, reminder],
      });

      setNewReminder({ type: 'water', time: '' });
      setShowAddForm(false);
    }
  };

  const toggleReminder = (id: string) => {
    const reminder = state.reminders.find(r => r.id === id);
    if (reminder) {
      dispatch({
        type: 'UPDATE_REMINDER',
        payload: { id, updates: { enabled: !reminder.enabled } },
      });
    }
  };

  const deleteReminder = (id: string) => {
    dispatch({
      type: 'SET_REMINDERS',
      payload: state.reminders.filter(r => r.id !== id),
    });
  };

  const getReminderIcon = (type: string) => {
    switch (type) {
      case 'water': return <Droplets className="h-5 w-5 text-blue-500" />;
      case 'meal': return <Utensils className="h-5 w-5 text-orange-500" />;
      case 'workout': return <Dumbbell className="h-5 w-5 text-green-500" />;
      default: return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  const getReminderColor = (type: string) => {
    switch (type) {
      case 'water': return 'bg-blue-50 border-blue-200';
      case 'meal': return 'bg-orange-50 border-orange-200';
      case 'workout': return 'bg-green-50 border-green-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <Bell className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Smart Reminders</h1>
        <p className="text-gray-600">Stay consistent with your health goals through timely reminders</p>
      </div>

      {/* Notification Permission */}
      {('Notification' in window && Notification.permission === 'default') && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
          <div className="flex items-center">
            <Bell className="h-5 w-5 text-yellow-600 mr-3" />
            <div className="flex-1">
              <p className="text-yellow-800">
                Enable notifications to receive reminders even when the app is closed.
              </p>
            </div>
            <button
              onClick={() => Notification.requestPermission()}
              className="ml-4 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200 transition-colors duration-200 text-sm font-medium"
            >
              Enable
            </button>
          </div>
        </div>
      )}

      {/* Add Reminder Button */}
      <div className="mb-8">
        {!showAddForm ? (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-emerald-300 hover:text-emerald-600 transition-colors duration-200 flex items-center justify-center"
          >
            <Plus className="h-6 w-6 mr-2" />
            Add New Reminder
          </button>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Reminder</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reminder Type</label>
                <select
                  value={newReminder.type}
                  onChange={(e) => setNewReminder({ ...newReminder, type: e.target.value as 'water' | 'meal' | 'workout' })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="water">💧 Water Intake</option>
                  <option value="meal">🍽️ Meal Time</option>
                  <option value="workout">💪 Workout</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                <input
                  type="time"
                  value={newReminder.time}
                  onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={addReminder}
                className="flex-1 bg-emerald-500 text-white py-2 px-4 rounded-lg hover:bg-emerald-600 transition-colors duration-200 font-medium"
              >
                Add Reminder
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewReminder({ type: 'water', time: '' });
                }}
                className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-200 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Reminders List */}
      <div className="space-y-4">
        {state.reminders.length > 0 ? (
          state.reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`rounded-xl p-6 border-2 transition-all duration-200 ${
                reminder.enabled 
                  ? getReminderColor(reminder.type)
                  : 'bg-gray-50 border-gray-200 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {getReminderIcon(reminder.type)}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 capitalize">
                      {reminder.type.replace('-', ' ')} Reminder
                    </h3>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{reminder.time}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        reminder.enabled 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {reminder.enabled ? 'Active' : 'Disabled'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleReminder(reminder.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                      reminder.enabled
                        ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                        : 'bg-green-100 text-green-800 hover:bg-green-200'
                    }`}
                  >
                    {reminder.enabled ? 'Disable' : 'Enable'}
                  </button>
                  <button
                    onClick={() => deleteReminder(reminder.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Reminders Set</h3>
            <p className="text-gray-600 mb-6">
              Create your first reminder to stay consistent with your health goals.
            </p>
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="mt-8 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl p-6 border border-emerald-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 Reminder Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="font-medium text-blue-700 mb-1">💧 Water Reminders</div>
            <p className="text-gray-600">Set multiple reminders throughout the day to reach your 8-glass goal.</p>
          </div>
          <div>
            <div className="font-medium text-orange-700 mb-1">🍽️ Meal Reminders</div>
            <p className="text-gray-600">Regular meal times help maintain stable energy and metabolism.</p>
          </div>
          <div>
            <div className="font-medium text-green-700 mb-1">💪 Workout Reminders</div>
            <p className="text-gray-600">Consistent timing helps build exercise habits that stick.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reminders;