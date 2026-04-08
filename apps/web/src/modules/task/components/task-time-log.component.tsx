import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { timeLogService, TimeLog } from '../services/time-log.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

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
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['time-logs', taskId] });
      setMinutes('');
      setNotes('');
    },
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
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">Time Log</h4>
        <span className="text-xs font-medium text-primary">{totalHours}h total</span>
      </div>

      <ul className="max-h-40 space-y-2 overflow-y-auto">
        {(logs as TimeLog[]).map((log) => (
          <li key={log.id} className="flex items-center justify-between rounded-lg border p-2 text-xs">
            <div>
              <span className="font-medium">{log.minutes}m</span>
              {log.notes && <span className="ml-2 text-muted-foreground">{log.notes}</span>}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">{new Date(log.loggedAt).toLocaleDateString()}</span>
              <Button variant="ghost" size="sm" onClick={() => deleteLog.mutate(log.id)}>Remover</Button>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <Input type="number" value={minutes} onChange={(e) => setMinutes(e.target.value)} placeholder="Minutos" min="1" />
        <Input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notas" />
        <Button
          onClick={() => createLog.mutate({ minutes: Number(minutes), notes })}
          disabled={!minutes || Number(minutes) < 1 || createLog.isPending}
        >
          Registrar
        </Button>
      </div>
    </div>
  );
}
