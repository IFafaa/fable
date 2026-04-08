import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWorkspaces, useCreateWorkspace } from '../../modules/workspace/hooks';
import { useWorkspaceStore } from '../../modules/workspace/stores/workspace.store';

export default function WorkspacePage() {
  const navigate = useNavigate();
  const { data: workspaces = [], isLoading } = useWorkspaces();
  const createWorkspace = useCreateWorkspace();
  const { setCurrentWorkspaceId } = useWorkspaceStore();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    createWorkspace.mutate({ name: name.trim() }, {
      onSuccess: (ws) => {
        setCurrentWorkspaceId(ws.id);
        setShowForm(false);
        setName('');
        navigate(`/workspace/${ws.id}/projects`);
      },
    });
  }

  function handleSelect(id: string) {
    setCurrentWorkspaceId(id);
    navigate(`/workspace/${id}/projects`);
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Workspaces</h1>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700"
        >
          New Workspace
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="mb-6 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Workspace name"
            autoFocus
          />
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700" disabled={createWorkspace.isPending}>
              {createWorkspace.isPending ? 'Creating...' : 'Create'}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
              Cancel
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <div className="text-gray-400">Loading...</div>
      ) : workspaces.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg mb-2">No workspaces yet</p>
          <p className="text-sm">Create your first workspace to get started</p>
        </div>
      ) : (
        <div className="space-y-3">
          {workspaces.map(ws => (
            <div
              key={ws.id}
              onClick={() => handleSelect(ws.id)}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="font-semibold text-gray-800">{ws.name}</div>
              <div className="text-xs text-gray-400 mt-1">{ws.slug}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
