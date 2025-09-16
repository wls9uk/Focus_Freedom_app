import TaskInput from '../TaskInput';

export default function TaskInputExample() {
  const handleAddTask = (text: string, type: 'signal' | 'noise') => {
    console.log('Task added:', { text, type });
  };

  return <TaskInput onAddTask={handleAddTask} />;
}