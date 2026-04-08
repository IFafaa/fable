import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Column } from '../types';
import { Task } from '../../task/types';
import { TaskCard } from './task-card.component';

interface Props {
  column: Column;
  tasks: Task[];
  onAddTask?: (columnId: string) => void;
  onTaskClick?: (task: Task) => void;
}

export function KanbanColumn({ column, tasks, onAddTask, onTaskClick }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div className={`flex-shrink-0 w-72 bg-gray-100 rounded-xl p-3 flex flex-col ${isOver ? 'ring-2 ring-indigo-400' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {column.color && (
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: column.color }} />
          )}
          <span className="font-semibold text-sm text-gray-700">{column.name}</span>
          <span className="text-xs text-gray-400 bg-gray-200 rounded-full px-2 py-0.5">{tasks.length}</span>
        </div>
        <button
          onClick={() => onAddTask?.(column.id)}
          className="text-gray-400 hover:text-gray-600 text-lg leading-none"
        >
          +
        </button>
      </div>

      <div ref={setNodeRef} className="flex-1 min-h-8">
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} onClick={onTaskClick} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}
