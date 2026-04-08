import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { timeLogService, TimeLog } from '../services/time-log.service';

interface Props {
  taskId: string;
}

export function TaskTimeLog({ taskId }: Props) {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ['time-logs', taskId],
    queryFn: () => timeLogService.getByTask(taskId),
  });

  const createLog = useMutation({
    mutationFn: ({ minutes, notes }: { minutes: number; notes: string }) =>
      timeLogService.create(taskId, minutes, notes),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['time-logs', taskId] }); setMinutes(''); setNotes(''); },
  });

  const deleteLog = useMutation({
    mutationFn: (logId: string) => timeLogService.delete(taskId, logId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['time-logs', taskId] }),
  });

  const [minutes, setMinutes] = useState('');
  const [notes, setNotes] = useState('');

  const logs = data?.logs ?? [];
  const totalMinutes = data?.totalMinutes ?? 0;
  const totalHours = (totalMinutes / 60).toFixed(1);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-gray-700">Time Log</h4>
        <span className="text-xs font-medium text-blue-600">{totalHours}h total</span>
      </div>

      <ul className="space-y-1 max-h-32 overflow-y-auto">
        {(logs as TimeLog[]).map(log => (
          <li key={log.id} className="flex items-center justify-between group text-xs">
            <div>
              <span className="font-medium text-gray-700">{log.minutes}m</span>
              {log.notes && <span className="text-gray-500 ml-2">{log.notes}</span>}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">{new Date(log.loggedAt).toLocaleDateString()}</span>
              <button
                onClick={() => deleteLog.mutate(log.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500"
              >
                &times;
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="space-y-1">
        <div className="flex gap-2">
          <input
            type="number"
            value={minutes}
            onChange={e => setMinutes(e.target.value)}
            placeholder="Minutes"
            min="1"
            className="w-24 text-sm px-2 py-1 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-300"
          />
          <input
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Notes (optional)"
            className="flex-1 text-sm px-2 py-1 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-300"
          />
          <button
            onClick={() => createLog.mutate({ minutes: Number(minutes), notes })}
            disabled={!minutes || Number(minutes) < 1 || createLog.isPending}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50"
          >
            Log
          </button>
        </div>
      </div>
    </div>
  );
}
