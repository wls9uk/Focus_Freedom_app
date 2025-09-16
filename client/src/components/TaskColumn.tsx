import TaskItem, { type Task } from './TaskItem';
import signalBg from '../assets/images/Mountain_peak_clarity_background_09dd4043.png';
import noiseBg from '../assets/images/Blurred_city_lights_noise_background_b4efcf7a.png';

export interface TaskColumnProps {
  title: string;
  subtitle: string;
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  type: 'signal' | 'noise';
}

export default function TaskColumn({ 
  title, 
  subtitle, 
  tasks, 
  onToggleTask, 
  onDeleteTask, 
  type 
}: TaskColumnProps) {
  const backgroundImage = type === 'signal' ? signalBg : noiseBg;
  
  return (
    <div 
      className="flex-1 overflow-hidden relative rounded-lg shadow-sm min-h-96" 
      data-testid={`column-${type}`}
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="p-6 pb-4 relative z-10">
        <h2 className="text-xl font-semibold mb-1 text-white" data-testid={`title-${type}`}>
          {title}
        </h2>
        <p className="text-sm text-gray-200" data-testid={`subtitle-${type}`}>
          {subtitle}
        </p>
      </div>
      <div className="px-6 pb-6 relative z-10">
        <div className="space-y-3 group" data-testid={`tasks-${type}`}>
          {tasks.length === 0 ? (
            <p className="text-gray-300 text-center py-8 italic" data-testid={`empty-${type}`}>
              No tasks yet. Add some above!
            </p>
          ) : (
            tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}