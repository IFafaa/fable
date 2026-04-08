import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { checklistService, ChecklistItem } from '../services/checklist.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';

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
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">Checklist</h4>
        <span className="text-xs text-muted-foreground">{completed}/{total}</span>
      </div>

      {total > 0 && <Progress value={progress} />}

      <ul className="space-y-2">
        {items.map((item: ChecklistItem) => (
          <li key={item.id} className="flex items-center gap-2 rounded-lg border p-2">
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleItem.mutate(item.id)}
              className="rounded"
            />
            <span className={`flex-1 text-sm ${item.completed ? 'text-muted-foreground line-through' : ''}`}>
              {item.title}
            </span>
            <Button variant="ghost" size="sm" onClick={() => deleteItem.mutate(item.id)}>
              Remover
            </Button>
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <Input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Adicionar item"
        />
        <Button onClick={handleAdd} disabled={!newTitle.trim() || addItem.isPending}>Adicionar</Button>
      </div>
    </div>
  );
}
