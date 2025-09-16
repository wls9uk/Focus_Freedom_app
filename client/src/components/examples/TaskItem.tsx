import TaskItem, { type Task } from '../TaskItem';

export default function TaskItemExample() {
  const mockTask: Task = {
    id: '1',
    text: 'Complete project proposal for client meeting',
    completed: false,
    type: 'signal'
  };

  const handleToggle = (id: string) => {
    console.log('Toggle task:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete task:', id);
  };

  return (
    <div className="max-w-md">
      <TaskItem 
        task={mockTask} 
        onToggle={handleToggle} 
        onDelete={handleDelete} 
      />
    </div>
  );
}