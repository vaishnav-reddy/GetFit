// Demo user for testing
export const createDemoUser = () => {
  const demoUsers = [
    {
      id: '1',
      email: 'demo@fitzone.com',
      password: 'demo123',
      name: 'Demo User',
      createdAt: new Date().toISOString(),
    }
  ];

  // Add demo user to localStorage if it doesn't exist
  const existingUsers = JSON.parse(localStorage.getItem('fitzone-users') || '[]');
  const demoExists = existingUsers.find((user: any) => user.email === 'demo@fitzone.com');
  
  if (!demoExists) {
    localStorage.setItem('fitzone-users', JSON.stringify([...existingUsers, ...demoUsers]));
  }
};