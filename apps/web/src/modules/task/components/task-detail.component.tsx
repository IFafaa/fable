import { useState } from 'react';
import { Task } from '../types';
import { Column } from '../../board/types';
import { TaskChecklist } from './task-checklist.component';
import { TaskLinks } from './task-links.component';
import { TaskTimeLog } from './task-time-log.component';
import { TaskActivity } from './task-activity.component';

const PRIORITY_COLORS: Record<string, string> = {
  LOW: 'bg-gray-100 text-gray-600',
  MEDIUM: 'bg-blue-100 text-blue-600',
  HIGH: 'bg-orange-100 text-orange-600',
  URGENT: 'bg-red-100 text-red-600',
};

type Tab = 'details' | 'checklist' | 'time' | 'activity' | 'links';

interface Props {
  task: Task;
  columns: Column[];
  onClose: () => void;
  onDelete?: (id: string) => void;
}

export function TaskDetail({ task, columns, onClose, onDelete }: Props) {
  const column = columns.find(c => c.id === task.columnId);
  const [activeTab, setActiveTab] = useState<Tab>('details');

  const tabs: { key: Tab; label: string }[] = [
    { key: 'details', label: 'Details' },
    { key: 'checklist', label: 'Checklist' },
    { key: 'time', label: 'Time' },
    { key: 'activity', label: 'Activity' },
    { key: 'links', label: 'Links' },
  ];

  return (
    <div className="fixed inset-y-0 right-0 w-[28rem] bg-white shadow-2xl z-50 flex flex-col">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${PRIORITY_COLORS[task.priority] ?? 'bg-gray-100'}`}>
          {task.priority}
        </span>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
      </div>

      <div className="px-6 pt-4 pb-2">
        <h2 className="text-lg font-semibold text-gray-800">{task.title}</h2>
        {task.description && (
          <p className="text-sm text-gray-500 mt-1 whitespace-pre-wrap">{task.description}</p>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 px-6">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`text-xs py-2 px-3 font-medium border-b-2 -mb-px transition-colors ${
              activeTab === tab.key
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'details' && (
          <dl className="space-y-3 text-sm">
            <div className="flex gap-3">
              <dt className="text-gray-500 w-24 flex-shrink-0">Status</dt>
              <dd className="text-gray-800">{column?.name ?? '—'}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="text-gray-500 w-24 flex-shrink-0">Type</dt>
              <dd className="text-gray-800">{task.type}</dd>
            </div>
            {task.dueDate && (
              <div className="flex gap-3">
                <dt className="text-gray-500 w-24 flex-shrink-0">Due Date</dt>
                <dd className={new Date(task.dueDate) < new Date() ? 'text-red-500' : 'text-gray-800'}>
                  {new Date(task.dueDate).toLocaleDateString()}
                </dd>
              </div>
            )}
            {task.storyPoints !== null && (
              <div className="flex gap-3">
                <dt className="text-gray-500 w-24 flex-shrink-0">Points</dt>
                <dd className="text-gray-800">{task.storyPoints}</dd>
              </div>
            )}
            {task.estimatedHours !== null && (
              <div className="flex gap-3">
                <dt className="text-gray-500 w-24 flex-shrink-0">Est. Hours</dt>
                <dd className="text-gray-800">{task.estimatedHours}h</dd>
              </div>
            )}
            <div className="flex gap-3">
              <dt className="text-gray-500 w-24 flex-shrink-0">Created</dt>
              <dd className="text-gray-800">{new Date(task.createdAt).toLocaleDateString()}</dd>
            </div>
          </dl>
        )}

        {activeTab === 'checklist' && <TaskChecklist taskId={task.id} />}
        {activeTab === 'time' && <TaskTimeLog taskId={task.id} />}
        {activeTab === 'activity' && <TaskActivity taskId={task.id} />}
        {activeTab === 'links' && <TaskLinks taskId={task.id} />}
      </div>

      {onDelete && (
        <div className="px-6 py-4 border-t border-gray-100">
          <button
            onClick={() => { onDelete(task.id); onClose(); }}
            className="w-full px-4 py-2 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
          >
            Delete Task
          </button>
        </div>
      )}
    </div>
  );
}
