import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { linkService, TaskLink } from '../services/link.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Props {
  taskId: string;
}

export function TaskLinks({ taskId }: Props) {
  const qc = useQueryClient();
  const { data: links = [] } = useQuery({
    queryKey: ['links', taskId],
    queryFn: () => linkService.getByTask(taskId),
  });

  const addLink = useMutation({
    mutationFn: ({ url, label }: { url: string; label: string }) => linkService.add(taskId, url, label),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['links', taskId] });
      setUrl('');
      setLabel('');
    },
  });

  const removeLink = useMutation({
    mutationFn: (linkId: string) => linkService.remove(taskId, linkId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['links', taskId] }),
  });

  const [url, setUrl] = useState('');
  const [label, setLabel] = useState('');

  return (
    <div className="space-y-4">
      <h4 className="text-sm font-semibold">Links</h4>

      <ul className="space-y-2">
        {(links as TaskLink[]).map((link) => (
          <li key={link.id} className="flex items-center gap-2 rounded-lg border p-2">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 truncate text-sm text-blue-600 hover:underline"
            >
              {link.label || link.url}
            </a>
            <Button variant="ghost" size="sm" onClick={() => removeLink.mutate(link.id)}>Remover</Button>
          </li>
        ))}
      </ul>

      <div className="space-y-2">
        <Input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label opcional" />
        <div className="flex gap-2">
          <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." />
          <Button onClick={() => addLink.mutate({ url, label })} disabled={!url.trim() || addLink.isPending}>Adicionar</Button>
        </div>
      </div>
    </div>
  );
}
