import { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import { Column } from '../types';
import { Task } from '../../task/types';
import { KanbanColumn } from './kanban-column.component';
import { useTaskStore } from '../../task/stores/task.store';

interface Props {
  columns: Column[];
  tasks: Task[];
  onAddTask?: (columnId: string) => void;
  onTaskClick?: (task: Task) => void;
  onMoveTask?: (taskId: string, columnId: string, position: number) => void;
}

export function KanbanBoard({ columns, tasks, onAddTask, onTaskClick, onMoveTask }: Props) {
  const { updateTaskPosition } = useTaskStore();
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    // Optimistic update handled in handleDragEnd
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id as string;
    const overId = over.id as string;

    // Determine target column
    const targetColumn = columns.find(c => c.id === overId);
    const targetTask = tasks.find(t => t.id === overId);
    const columnId = targetColumn?.id ?? targetTask?.columnId ?? null;

    if (!columnId) return;

    const columnTasks = tasks.filter(t => t.columnId === columnId && t.id !== taskId);
    const position = columnTasks.length;

    // Optimistic update
    updateTaskPosition(taskId, columnId, position);
    onMoveTask?.(taskId, columnId, position);
    setActiveId(null);
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={(e) => setActiveId(e.active.id as string)}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 p-6 overflow-x-auto h-full items-start">
        {columns.map(col => (
          <KanbanColumn
            key={col.id}
            column={col}
            tasks={tasks.filter(t => t.columnId === col.id).sort((a, b) => a.position - b.position)}
            onAddTask={onAddTask}
            onTaskClick={onTaskClick}
          />
        ))}
        {columns.length === 0 && (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            No columns yet. Add a column to get started.
          </div>
        )}
      </div>
    </DndContext>
  );
}
