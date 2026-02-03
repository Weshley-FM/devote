import React, { useState } from 'react';
import NavigationBar from './components/NavigationBar';
import SideMenu from './components/SideMenu';
import BottomNav from './components/BottomNav';
import AddGoalModal from './components/AddGoalModal';
import HomeScreen from './components/HomeScreen';
import GoalsScreen from './components/GoalsScreen';
import ProgressScreen from './components/ProgressScreen';
import AchievementsScreen from './components/AchievementsScreen';
import ProfileScreen from './components/ProfileScreen';

// Initial mock data
const initialGoals = [
  {
    id: 1,
    title: 'Master React Native',
    type: 'short-term',
    progress: 65,
    deadline: '2026-03-15',
    tasks: [
      { id: 1, text: 'Complete basics tutorial', done: true },
      { id: 2, text: 'Build 3 practice apps', done: true },
      { id: 3, text: 'Learn advanced patterns', done: false },
      { id: 4, text: 'Contribute to open source', done: false }
    ]
  },
  {
    id: 2,
    title: 'Build Portfolio Projects',
    type: 'long-term',
    progress: 30,
    deadline: '2026-12-31',
    tasks: [
      { id: 1, text: 'Plan 5 project ideas', done: true },
      { id: 2, text: 'Complete first project', done: false },
      { id: 3, text: 'Deploy to production', done: false }
    ]
  },
  {
    id: 3,
    title: 'Learn System Design',
    type: 'short-term',
    progress: 45,
    deadline: '2026-04-30',
    tasks: [
      { id: 1, text: 'Read system design book', done: true },
      { id: 2, text: 'Practice design problems', done: false },
      { id: 3, text: 'Mock interviews', done: false }
    ]
  }
];

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [showMenu, setShowMenu] = useState(false);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [goals, setGoals] = useState(initialGoals);

  const handleNavigate = (screen) => {
    setCurrentScreen(screen);
    setShowMenu(false);
  };

  const addGoal = (newGoal) => {
    const goal = {
      id: Date.now(),
      ...newGoal,
      progress: 0
    };
    setGoals([...goals, goal]);
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const toggleTask = (goalId, taskId) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const updatedTasks = goal.tasks.map(task =>
          task.id === taskId ? { ...task, done: !task.done } : task
        );
        const completedTasks = updatedTasks.filter(t => t.done).length;
        const progress = Math.round((completedTasks / updatedTasks.length) * 100);
        return { ...goal, tasks: updatedTasks, progress };
      }
      return goal;
    }));
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen goals={goals} />;
      case 'goals':
        return (
          <GoalsScreen 
            goals={goals} 
            onDelete={deleteGoal}
            onToggleTask={toggleTask}
            onShowAddGoal={() => setShowAddGoal(true)}
          />
        );
      case 'progress':
        return <ProgressScreen goals={goals} />;
      case 'achievements':
        return <AchievementsScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen goals={goals} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationBar onMenuToggle={() => setShowMenu(!showMenu)} />
      <SideMenu 
        show={showMenu}
        onClose={() => setShowMenu(false)}
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
      />
      
      <div className="pt-16 px-4 max-w-2xl mx-auto">
        {renderScreen()}
      </div>

      <AddGoalModal 
        show={showAddGoal}
        onClose={() => setShowAddGoal(false)}
        onAdd={addGoal}
      />
      
      <BottomNav 
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
      />
    </div>
  );
}

export default App;