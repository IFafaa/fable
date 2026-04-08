import { useQuery } from '@tanstack/react-query';
import { activityService, ActivityLog } from '../services/activity.service';

interface Props {
  taskId: string;
}

const ACTION_ICONS: Record<string, string> = {
  created: '✦',
  moved: '→',
  assigned: '👤',
  completed: '✓',
};

function formatDiff(action: string, diff: string | null): string {
  if (!diff) return action;
  try {
    const data = JSON.parse(diff);
    if (action === 'moved') return `Moved column`;
    if (action === 'assigned') return `Assigned to user`;
    if (action === 'created') return `Created: ${data.title ?? ''}`;
    if (action === 'completed') return `Marked complete`;
  } catch {
    // ignore
  }
  return action;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function TaskActivity({ taskId }: Props) {
  const { data: logs = [] } = useQuery({
    queryKey: ['activity', taskId],
    queryFn: () => activityService.getByTask(taskId),
  });

  if (logs.length === 0) {
    return (
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-gray-700">Activity</h4>
        <p className="text-xs text-gray-400">No activity yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-gray-700">Activity</h4>
      <ul className="space-y-2">
        {(logs as ActivityLog[]).map(log => (
          <li key={log.id} className="flex items-start gap-2 text-xs">
            <span className="text-gray-400 mt-0.5 w-4 text-center flex-shrink-0">
              {ACTION_ICONS[log.action] ?? '·'}
            </span>
            <div className="flex-1">
              <span className="text-gray-700">{formatDiff(log.action, log.diff)}</span>
              <span className="text-gray-400 ml-2">{timeAgo(log.createdAt)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
