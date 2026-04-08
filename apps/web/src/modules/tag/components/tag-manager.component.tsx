import { useState } from 'react';
import { useTags, useCreateTag, useDeleteTag } from '../hooks';

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#64748b'];

interface Props {
  workspaceId: string;
}

export function TagManager({ workspaceId }: Props) {
  const { data: tags = [] } = useTags(workspaceId);
  const createTag = useCreateTag(workspaceId);
  const deleteTag = useDeleteTag(workspaceId);
  const [name, setName] = useState('');
  const [color, setColor] = useState(COLORS[4]);

  const handleCreate = () => {
    if (!name.trim()) return;
    createTag.mutate({ workspaceId, name: name.trim(), color }, { onSuccess: () => setName('') });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-700">Tags</h3>

      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span
            key={tag.id}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-white"
            style={{ backgroundColor: tag.color ?? '#64748b' }}
          >
            {tag.name}
            <button
              onClick={() => deleteTag.mutate(tag.id)}
              className="ml-1 hover:opacity-70 leading-none"
            >
              &times;
            </button>
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleCreate()}
          placeholder="New tag name"
          className="flex-1 text-sm px-2 py-1 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-300"
        />
        <div className="flex gap-1">
          {COLORS.map(c => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className="w-4 h-4 rounded-full border-2"
              style={{ backgroundColor: c, borderColor: color === c ? '#1e3a5f' : 'transparent' }}
            />
          ))}
        </div>
        <button
          onClick={handleCreate}
          disabled={!name.trim() || createTag.isPending}
          className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          Add
        </button>
      </div>
    </div>
  );
}
