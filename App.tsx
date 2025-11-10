import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TaskForm from './components/TaskForm';
import useLocalStorage from './hooks/useLocalStorage';
import { Task, Priority } from './types';

export type View = 'dashboard' | 'form';

const App: React.FC = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [view, setView] = useState<View>('dashboard');

  const addTask = (task: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      id: new Date().toISOString() + Math.random().toString(36).substr(2, 9),
      ...task,
      completed: false,
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
    setView('dashboard');
  };

  const deleteTask = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  const updateTask = (id: string, updatedData: Partial<Omit<Task, 'id'>>) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id ? { ...task, ...updatedData } : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <Header currentView={view} setView={setView} />
      <main className="p-4 sm:p-6 md:p-8">
        {view === 'dashboard' ? (
          <Dashboard tasks={tasks} deleteTask={deleteTask} updateTask={updateTask} setView={setView} />
        ) : (
          <TaskForm addTask={addTask} />
        )}
      </main>
    </div>
  );
};

export default App;
