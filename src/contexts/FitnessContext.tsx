import React, { createContext, useContext, useReducer, useEffect } from 'react';

interface UserData {
  name: string;
  age: number;
  height: number;
  weight: number;
  fitnessGoal: 'weight-loss' | 'muscle-gain' | 'endurance' | '';
  dailyCalorieLimit: number;
}

interface FoodItem {
  id: string;
  name: string;
  calories: number;
  timestamp: string;
}

interface Reminder {
  id: string;
  type: 'water' | 'meal' | 'workout';
  time: string;
  enabled: boolean;
}

interface FitnessState {
  userData: UserData;
  todayCalories: FoodItem[];
  reminders: Reminder[];
  currentTip: string;
}

type FitnessAction =
  | { type: 'SET_USER_DATA'; payload: Partial<UserData> }
  | { type: 'ADD_FOOD_ITEM'; payload: FoodItem }
  | { type: 'REMOVE_FOOD_ITEM'; payload: string }
  | { type: 'SET_REMINDERS'; payload: Reminder[] }
  | { type: 'UPDATE_REMINDER'; payload: { id: string; updates: Partial<Reminder> } }
  | { type: 'SET_CURRENT_TIP'; payload: string }
  | { type: 'LOAD_DATA'; payload: FitnessState };

const initialState: FitnessState = {
  userData: {
    name: '',
    age: 0,
    height: 0,
    weight: 0,
    fitnessGoal: '',
    dailyCalorieLimit: 2000,
  },
  todayCalories: [],
  reminders: [],
  currentTip: '',
};

const fitnessReducer = (state: FitnessState, action: FitnessAction): FitnessState => {
  switch (action.type) {
    case 'SET_USER_DATA':
      return {
        ...state,
        userData: { ...state.userData, ...action.payload },
      };
    case 'ADD_FOOD_ITEM':
      return {
        ...state,
        todayCalories: [...state.todayCalories, action.payload],
      };
    case 'REMOVE_FOOD_ITEM':
      return {
        ...state,
        todayCalories: state.todayCalories.filter(item => item.id !== action.payload),
      };
    case 'SET_REMINDERS':
      return {
        ...state,
        reminders: action.payload,
      };
    case 'UPDATE_REMINDER':
      return {
        ...state,
        reminders: state.reminders.map(reminder =>
          reminder.id === action.payload.id
            ? { ...reminder, ...action.payload.updates }
            : reminder
        ),
      };
    case 'SET_CURRENT_TIP':
      return {
        ...state,
        currentTip: action.payload,
      };
    case 'LOAD_DATA':
      return action.payload;
    default:
      return state;
  }
};

const FitnessContext = createContext<{
  state: FitnessState;
  dispatch: React.Dispatch<FitnessAction>;
} | null>(null);

export const FitnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(fitnessReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('fitzone-data');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        // Filter today's calories (only keep today's entries)
        const today = new Date().toDateString();
        const todayCalories = parsedData.todayCalories?.filter((item: FoodItem) => 
          new Date(item.timestamp).toDateString() === today
        ) || [];
        
        dispatch({
          type: 'LOAD_DATA',
          payload: {
            ...parsedData,
            todayCalories,
          },
        });
      } catch (error) {
        console.error('Error loading saved data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('fitzone-data', JSON.stringify(state));
  }, [state]);

  return (
    <FitnessContext.Provider value={{ state, dispatch }}>
      {children}
    </FitnessContext.Provider>
  );
};

export const useFitness = () => {
  const context = useContext(FitnessContext);
  if (!context) {
    throw new Error('useFitness must be used within a FitnessProvider');
  }
  return context;
};