import TaskColumn from '../TaskColumn';
import { type Task } from '../TaskItem';

export default function TaskColumnExample() {
  //todo: remove mock functionality
  const mockTasks: Task[] = [
    {
      id: '1',
      text: 'Prepare presentation for board meeting',
      completed: false,
      type: 'signal'
    },
    {
      id: '2', 
      text: 'Review quarterly financial reports',
      completed: true,
      type: 'signal'
    },
    {
      id: '3',
      text: 'Call marketing team about campaign',
      completed: false,
      type: 'signal'
    }
  ];

  const handleToggle = (id: string) => {
    console.log('Toggle task:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete task:', id);
  };

  return (
    <div className="max-w-md">
      <TaskColumn
        title="Signal (Must Do Today)"
        subtitle="80% of your focus belongs here"
        tasks={mockTasks}
        onToggleTask={handleToggle}
        onDeleteTask={handleDelete}
        type="signal"
      />
    </div>
  );
}