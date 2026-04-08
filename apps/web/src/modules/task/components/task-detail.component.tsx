import { useState } from 'react';
import { Task } from '../types';
import { Column } from '../../board/types';
import { TaskChecklist } from './task-checklist.component';
import { TaskLinks } from './task-links.component';
import { TaskTimeLog } from './task-time-log.component';
import { TaskActivity } from './task-activity.component';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet';

const PRIORITY_VARIANTS: Record<string, 'outline' | 'secondary' | 'default' | 'destructive'> = {
  LOW: 'outline',
  MEDIUM: 'secondary',
  HIGH: 'default',
  URGENT: 'destructive',
};

type Tab = 'details' | 'checklist' | 'time' | 'activity' | 'links';

interface Props {
  task: Task;
  columns: Column[];
  onClose: () => void;
  onDelete?: (id: string) => void;
}

export function TaskDetail({ task, columns, onClose, onDelete }: Props) {
  const column = columns.find((c) => c.id === task.columnId);
  const [activeTab, setActiveTab] = useState<Tab>('details');

  const tabs: { key: Tab; label: string }[] = [
    { key: 'details', label: 'Details' },
    { key: 'checklist', label: 'Checklist' },
    { key: 'time', label: 'Time' },
    { key: 'activity', label: 'Activity' },
    { key: 'links', label: 'Links' },
  ];

  return (
    <Sheet open onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <div className="flex items-center gap-2">
            <Badge variant={PRIORITY_VARIANTS[task.priority] ?? 'outline'}>{task.priority}</Badge>
            <Badge variant="outline">{task.type}</Badge>
            {column && <Badge variant="secondary">{column.name}</Badge>}
          </div>
          <SheetTitle>{task.title}</SheetTitle>
          <SheetDescription>{task.description || 'Sem descrição para esta tarefa.'}</SheetDescription>
        </SheetHeader>

        <div className="border-b px-4">
          <div className="flex flex-wrap gap-2 py-2">
            {tabs.map((tab) => (
              <Button
                key={tab.key}
                variant={activeTab === tab.key ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-6 p-4">
          {activeTab === 'details' && (
            <dl className="space-y-3 text-sm">
              <div className="flex gap-3">
                <dt className="w-24 flex-shrink-0 text-muted-foreground">Status</dt>
                <dd>{column?.name ?? '—'}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-24 flex-shrink-0 text-muted-foreground">Type</dt>
                <dd>{task.type}</dd>
              </div>
              {task.dueDate && (
                <div className="flex gap-3">
                  <dt className="w-24 flex-shrink-0 text-muted-foreground">Due Date</dt>
                  <dd className={new Date(task.dueDate) < new Date() ? 'text-destructive' : ''}>
                    {new Date(task.dueDate).toLocaleDateString()}
                  </dd>
                </div>
              )}
              {task.storyPoints !== null && (
                <div className="flex gap-3">
                  <dt className="w-24 flex-shrink-0 text-muted-foreground">Points</dt>
                  <dd>{task.storyPoints}</dd>
                </div>
              )}
              {task.estimatedHours !== null && (
                <div className="flex gap-3">
                  <dt className="w-24 flex-shrink-0 text-muted-foreground">Est. Hours</dt>
                  <dd>{task.estimatedHours}h</dd>
                </div>
              )}
              <div className="flex gap-3">
                <dt className="w-24 flex-shrink-0 text-muted-foreground">Created</dt>
                <dd>{new Date(task.createdAt).toLocaleDateString()}</dd>
              </div>
            </dl>
          )}

          {activeTab === 'checklist' && <TaskChecklist taskId={task.id} />}
          {activeTab === 'time' && <TaskTimeLog taskId={task.id} />}
          {activeTab === 'activity' && <TaskActivity taskId={task.id} />}
          {activeTab === 'links' && <TaskLinks taskId={task.id} />}
        </div>

        {onDelete && (
          <SheetFooter>
            <Button variant="destructive" onClick={() => { onDelete(task.id); onClose(); }}>
              Deletar tarefa
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
