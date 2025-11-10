import React from 'react';
import { Task } from '../types';
import StickyNote from './StickyNote';
import type { View } from '../App';

interface DashboardProps {
  tasks: Task[];
  deleteTask: (id: string) => void;
  updateTask: (id: string, updatedData: Partial<Omit<Task, 'id'>>) => void;
  setView: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ tasks, deleteTask, updateTask, setView }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-20 px-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-slate-700 mb-2">No tasks yet!</h2>
        <p className="text-slate-500 mb-6">Get started by adding your first task.</p>
        <button
          onClick={() => setView('form')}
          className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors duration-300 shadow-md"
        >
          Create a Task
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {tasks
          .sort((a, b) => {
            if (a.completed !== b.completed) {
              return a.completed ? 1 : -1;
            }
            return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          })
          .map((task, index) => (
            <StickyNote key={task.id} task={task} index={index} onDelete={deleteTask} onUpdate={updateTask} />
        ))}
      </div>
      <button
        onClick={() => setView('form')}
        className="fixed bottom-8 right-8 bg-indigo-600 text-white rounded-full p-4 shadow-lg hover:bg-indigo-700 transition-transform duration-200 ease-in-out hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 z-20"
        aria-label="Add new task"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </button>
    </>
  );
};

export default Dashboard;
