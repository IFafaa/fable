import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { linkService, TaskLink } from '../services/link.service';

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
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['links', taskId] }); setUrl(''); setLabel(''); },
  });

  const removeLink = useMutation({
    mutationFn: (linkId: string) => linkService.remove(taskId, linkId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['links', taskId] }),
  });

  const [url, setUrl] = useState('');
  const [label, setLabel] = useState('');

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-gray-700">Links</h4>

      <ul className="space-y-1">
        {(links as TaskLink[]).map(link => (
          <li key={link.id} className="flex items-center gap-2 group">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-sm text-blue-600 hover:underline truncate"
            >
              {link.label || link.url}
            </a>
            <button
              onClick={() => removeLink.mutate(link.id)}
              className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 text-xs"
            >
              &times;
            </button>
          </li>
        ))}
      </ul>

      <div className="space-y-1">
        <input
          value={label}
          onChange={e => setLabel(e.target.value)}
          placeholder="Label (optional)"
          className="w-full text-sm px-2 py-1 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-300"
        />
        <div className="flex gap-2">
          <input
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://..."
            className="flex-1 text-sm px-2 py-1 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-300"
          />
          <button
            onClick={() => addLink.mutate({ url, label })}
            disabled={!url.trim() || addLink.isPending}
            className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
