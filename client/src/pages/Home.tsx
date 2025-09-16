import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import QuoteSection from '@/components/QuoteSection';
import TaskInput from '@/components/TaskInput';
import TaskColumn from '@/components/TaskColumn';
import ThemeToggle from '@/components/ThemeToggle';
import { type Task } from '@/components/TaskItem';

const STORAGE_KEY = 'signalNoiseTasks';

function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        setTasks(parsedTasks);
      } catch (error) {
        console.error('Failed to parse saved tasks:', error);
      }
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text: string, type: 'signal' | 'noise') => {
    const newTask: Task = {
      id: generateId(),
      text,
      completed: false,
      type,
    };
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const signalTasks = tasks.filter(task => task.type === 'signal');
  const noiseTasks = tasks.filter(task => task.type === 'noise');

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-10">
        <ThemeToggle />
      </div>
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Header />
        <QuoteSection />
        <TaskInput onAddTask={addTask} />
        
        <div className="grid md:grid-cols-2 gap-6" data-testid="columns-container">
          <TaskColumn
            title="Signal (Must Do Today)"
            subtitle="80% of your focus belongs here"
            tasks={signalTasks}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            type="signal"
          />
          <TaskColumn
            title="Noise (Can Wait)"
            subtitle="Everything else goes here"
            tasks={noiseTasks}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            type="noise"
          />
        </div>
      </div>
    </div>
  );
}