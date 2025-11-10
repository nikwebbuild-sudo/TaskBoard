import React, { useState } from 'react';
import { Task, Priority } from '../types';

interface StickyNoteProps {
  task: Task;
  index: number;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updatedData: Partial<Omit<Task, 'id'>>) => void;
}

const priorityStyles: Record<Priority, { bg: string; border: string; text: string; ring: string }> = {
  [Priority.High]: { bg: 'bg-red-100', border: 'border-red-300', text: 'text-red-800', ring: 'focus:ring-red-500' },
  [Priority.Medium]: { bg: 'bg-yellow-100', border: 'border-yellow-300', text: 'text-yellow-800', ring: 'focus:ring-yellow-500' },
  [Priority.Low]: { bg: 'bg-green-100', border: 'border-green-300', text: 'text-green-800', ring: 'focus:ring-green-500' },
};

const rotations = ['rotate-1', '-rotate-2', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-3'];

const StickyNote: React.FC<StickyNoteProps> = ({ task, index, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentTitle, setCurrentTitle] = useState(task.title);
  const [currentDescription, setCurrentDescription] = useState(task.description);
  const [currentDueDate, setCurrentDueDate] = useState(task.dueDate);
  const [currentPriority, setCurrentPriority] = useState(task.priority);

  const style = priorityStyles[task.priority];
  const editStyle = priorityStyles[currentPriority];
  const rotationClass = rotations[index % rotations.length];
  
  const formattedDate = new Date(task.dueDate + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const handleSave = () => {
    if (!currentTitle.trim()) return;
    onUpdate(task.id, {
      title: currentTitle,
      description: currentDescription,
      dueDate: currentDueDate,
      priority: currentPriority,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setCurrentTitle(task.title);
    setCurrentDescription(task.description);
    setCurrentDueDate(task.dueDate);
    setCurrentPriority(task.priority);
    setIsEditing(false);
  };

  const handleToggleComplete = () => {
    onUpdate(task.id, { completed: !task.completed });
  };

  if (isEditing) {
    return (
        <div
          className={`p-4 rounded-md shadow-xl border-b-4 flex flex-col h-64 ${editStyle.bg} ${editStyle.border} relative`}
          style={{ fontFamily: "'Kalam', cursive" }}
        >
        <div className="flex-grow flex flex-col space-y-2">
            <input
                type="text"
                value={currentTitle}
                onChange={(e) => setCurrentTitle(e.target.value)}
                className={`w-full text-xl font-bold text-slate-800 bg-transparent border-b-2 ${editStyle.border} focus:outline-none ${editStyle.ring} rounded-t-sm px-1`}
                placeholder="Task Title"
            />
            <textarea
                value={currentDescription}
                onChange={(e) => setCurrentDescription(e.target.value)}
                rows={2}
                className={`w-full text-slate-700 text-sm bg-transparent/40 focus:outline-none ${editStyle.ring} flex-grow rounded-sm p-1`}
                placeholder="Description"
            />
        </div>
        <div className="flex-shrink-0 mt-2 pt-2 border-t border-slate-300/50 space-y-2 text-xs font-sans">
             <input
                type="date"
                value={currentDueDate}
                onChange={(e) => setCurrentDueDate(e.target.value)}
                className={`w-full p-1 border ${editStyle.border} rounded bg-transparent/40 ${editStyle.ring}`}
            />
            <div className="flex space-x-1">
                {(Object.values(Priority) as Priority[]).map((p) => (
                    <button
                        type="button"
                        key={p}
                        onClick={() => setCurrentPriority(p)}
                        className={`w-full text-center py-1 text-xs rounded transition-colors ${
                        currentPriority === p ? `${priorityStyles[p].text.replace('text-', 'bg-')} bg-opacity-40 font-bold` : 'hover:bg-black/10'
                        }`}
                    >
                        {p}
                    </button>
                ))}
            </div>
        </div>
         <div className="flex justify-end space-x-2 mt-2">
            <button onClick={handleCancel} className="font-sans text-xs px-2 py-1 rounded text-slate-600 hover:bg-black/10 transition">Cancel</button>
            <button onClick={handleSave} className="font-sans text-xs px-3 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700 transition shadow">Save</button>
        </div>
      </div>
    );
  }
  
  const completedClasses = task.completed
    ? 'opacity-70 bg-slate-200 border-slate-300'
    : `${style.bg} ${style.border}`;

  return (
    <div
      className={`relative p-4 rounded-md shadow-lg border-b-4 flex flex-col h-64 transition-all duration-300 ${completedClasses} ${!task.completed ? `${rotationClass} hover:scale-105 hover:shadow-2xl` : ''}`}
      style={{ fontFamily: "'Kalam', cursive" }}
    >
        <div className="absolute top-3 left-3 z-10">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={handleToggleComplete}
                className="sr-only"
                id={`task-complete-${task.id}`}
            />
            <label
                htmlFor={`task-complete-${task.id}`}
                className={`w-6 h-6 rounded-full border-2 ${task.completed ? 'bg-indigo-600 border-indigo-600' : 'border-slate-400 bg-white/50'} flex items-center justify-center cursor-pointer transition-colors`}
                aria-label="Mark task as complete"
            >
                {task.completed && (
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                )}
            </label>
        </div>

      <div className="absolute top-2 right-2 flex items-center space-x-1">
         <button
            onClick={() => setIsEditing(true)}
            className="p-1 rounded-full text-slate-500 hover:bg-slate-400/20 hover:text-slate-800 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Edit task"
            disabled={task.completed}
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
            </svg>
        </button>
        <button
            onClick={() => onDelete(task.id)}
            className="p-1 rounded-full text-slate-500 hover:bg-slate-400/20 hover:text-slate-800 transition-colors"
            aria-label="Delete task"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>
      </div>

      <div className="flex-grow overflow-auto pr-2 pl-8 pt-1">
        <h3 className={`text-xl font-bold text-slate-800 mb-2 break-words ${task.completed ? 'line-through' : ''}`}>{task.title}</h3>
        <p className={`text-slate-700 text-sm break-words ${task.completed ? 'line-through' : ''}`}>{task.description}</p>
      </div>

      <div className="flex-shrink-0 mt-3 pt-3 border-t border-slate-300/50 flex justify-between items-center text-xs font-sans">
        {task.completed ? (
          <span className="font-bold text-green-700 bg-green-200 px-3 py-1.5 rounded-full w-full text-center">
             ✓ Complete
          </span>
        ) : (
          <>
            <span className={`font-semibold px-2 py-1 rounded ${style.bg} ${style.text}`}>
              {task.priority}
            </span>
            <span className="text-slate-500 font-medium">Due Date: {formattedDate}</span>
          </>
        )}
      </div>
    </div>
  );
};

export default StickyNote;
