import { Task } from '../../task/types';
import { Column } from '../types';

const PRIORITY_COLORS: Record<string, string> = {
  LOW: 'text-gray-500',
  MEDIUM: 'text-blue-500',
  HIGH: 'text-orange-500',
  URGENT: 'text-red-500',
};

interface Props {
  tasks: Task[];
  columns: Column[];
  onTaskClick?: (task: Task) => void;
}

export function ListView({ tasks, columns, onTaskClick }: Props) {
  const columnMap = Object.fromEntries(columns.map(c => [c.id, c.name]));

  return (
    <div className="p-6">
      <table className="w-full bg-white rounded-xl shadow-sm overflow-hidden">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">Title</th>
            <th className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">Status</th>
            <th className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">Priority</th>
            <th className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">Type</th>
            <th className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">Due Date</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr
              key={task.id}
              onClick={() => onTaskClick?.(task)}
              className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer"
            >
              <td className="px-4 py-3 text-sm font-medium text-gray-800">{task.title}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{columnMap[task.columnId] ?? '—'}</td>
              <td className={`px-4 py-3 text-sm font-medium ${PRIORITY_COLORS[task.priority] ?? ''}`}>{task.priority}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{task.type}</td>
              <td className="px-4 py-3 text-sm text-gray-500">
                {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}
              </td>
            </tr>
          ))}
          {tasks.length === 0 && (
            <tr>
              <td colSpan={5} className="px-4 py-8 text-center text-gray-400">No tasks yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
