import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Plus } from 'lucide-react';

export interface TaskInputProps {
  onAddTask: (text: string, type: 'signal' | 'noise') => void;
}

export default function TaskInput({ onAddTask }: TaskInputProps) {
  const [taskText, setTaskText] = useState('');
  const [taskType, setTaskType] = useState<'signal' | 'noise'>('signal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    
    console.log(`Adding ${taskType} task: ${taskText}`);
    onAddTask(taskText.trim(), taskType);
    setTaskText('');
  };

  return (
    <Card className="p-6 mb-6" data-testid="task-input-card">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            placeholder="Enter a new task..."
            className="text-base"
            data-testid="input-task"
          />
        </div>
        <div className="sm:w-48">
          <Select value={taskType} onValueChange={(value: 'signal' | 'noise') => setTaskType(value)}>
            <SelectTrigger data-testid="select-task-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="signal">Signal (Must Do)</SelectItem>
              <SelectItem value="noise">Noise (Can Wait)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button type="submit" disabled={!taskText.trim()} data-testid="button-add-task">
          <Plus className="w-4 h-4 mr-2" />
          Add Task
        </Button>
      </form>
    </Card>
  );
}