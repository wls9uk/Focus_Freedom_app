import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  type: 'signal' | 'noise';
}

export interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const handleToggle = () => {
    console.log(`Toggling task: ${task.id}`);
    onToggle(task.id);
  };

  const handleDelete = () => {
    console.log(`Deleting task: ${task.id}`);
    onDelete(task.id);
  };

  return (
    <div
      className={`flex items-center gap-3 p-4 rounded-md bg-white/90 dark:bg-black/80 backdrop-blur-sm border border-white/20 hover-elevate transition-opacity ${
        task.completed ? 'opacity-60' : ''
      }`}
      data-testid={`task-item-${task.id}`}
    >
      <Checkbox
        checked={task.completed}
        onCheckedChange={handleToggle}
        data-testid={`checkbox-${task.id}`}
      />
      <span
        className={`flex-1 text-base ${
          task.completed ? 'line-through text-muted-foreground' : ''
        }`}
        data-testid={`text-${task.id}`}
      >
        {task.text}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleDelete}
        className="text-destructive hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
        data-testid={`button-delete-${task.id}`}
      >
        <X className="w-4 h-4" />
      </Button>
    </div>
  );
}