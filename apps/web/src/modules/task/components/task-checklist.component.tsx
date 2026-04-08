import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { checklistService, ChecklistItem } from '../services/checklist.service';

interface Props {
  taskId: string;
}

export function TaskChecklist({ taskId }: Props) {
  const qc = useQueryClient();
  const { data: items = [] } = useQuery({
    queryKey: ['checklist', taskId],
    queryFn: () => checklistService.getByTask(taskId),
  });

  const addItem = useMutation({
    mutationFn: (title: string) => checklistService.create(taskId, title),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['checklist', taskId] }),
  });

  const toggleItem = useMutation({
    mutationFn: (itemId: string) => checklistService.toggle(taskId, itemId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['checklist', taskId] }),
  });

  const deleteItem = useMutation({
    mutationFn: (itemId: string) => checklistService.delete(taskId, itemId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['checklist', taskId] }),
  });

  const [newTitle, setNewTitle] = useState('');
  const completed = items.filter((i: ChecklistItem) => i.completed).length;
  const total = items.length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    addItem.mutate(newTitle.trim(), { onSuccess: () => setNewTitle('') });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-gray-700">Checklist</h4>
        <span className="text-xs text-gray-500">{completed}/{total}</span>
      </div>

      {total > 0 && (
        <div className="w-full bg-gray-100 rounded-full h-1.5">
          <div
            className="bg-green-500 h-1.5 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <ul className="space-y-1">
        {items.map((item: ChecklistItem) => (
          <li key={item.id} className="flex items-center gap-2 group">
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleItem.mutate(item.id)}
              className="rounded"
            />
            <span className={`flex-1 text-sm ${item.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
              {item.title}
            </span>
            <button
              onClick={() => deleteItem.mutate(item.id)}
              className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 text-xs"
            >
              &times;
            </button>
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <input
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="Add item..."
          className="flex-1 text-sm px-2 py-1 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-300"
        />
        <button
          onClick={handleAdd}
          disabled={!newTitle.trim() || addItem.isPending}
          className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50"
        >
          Add
        </button>
      </div>
    </div>
  );
}
