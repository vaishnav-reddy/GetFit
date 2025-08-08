import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { FitnessProvider } from './contexts/FitnessContext';
import Header from './components/Header';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import BMICalculator from './components/BMICalculator';
import CalorieTracker from './components/CalorieTracker';
import WorkoutPlans from './components/WorkoutPlans';
import Reminders from './components/Reminders';

const AppContent: React.FC = () => {
  const { state: authState } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  // Show authentication pages if user is not logged in
  if (!authState.isAuthenticated) {
    if (authMode === 'login') {
      return <Login onSwitchToSignup={() => setAuthMode('signup')} />;
    } else {
      return <Signup onSwitchToLogin={() => setAuthMode('login')} />;
    }
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'bmi':
        return <BMICalculator />;
      case 'calories':
        return <CalorieTracker />;
      case 'workouts':
        return <WorkoutPlans />;
      case 'reminders':
        return <Reminders />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      <main className="pb-8">
        {renderCurrentPage()}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <FitnessProvider>
        <AppContent />
      </FitnessProvider>
    </AuthProvider>
  );
}

export default App;