import { Link, useNavigate, useParams } from 'react-router-dom';
import { useWorkspaces } from '../../../modules/workspace/hooks';
import { useProjects } from '../../../modules/project/hooks';
import { useBoards } from '../../../modules/board/hooks';
import { useWorkspaceStore } from '../../../modules/workspace/stores/workspace.store';
import { useProjectStore } from '../../../modules/project/stores/project.store';
import { useLogout } from '../../../modules/auth/hooks';

export function Sidebar() {
  const navigate = useNavigate();
  const { workspaceId, boardId } = useParams<{ workspaceId?: string; boardId?: string }>();
  const logout = useLogout();

  const { currentWorkspaceId, setCurrentWorkspaceId } = useWorkspaceStore();
  const { currentProjectId, setCurrentProjectId } = useProjectStore();

  const { data: workspaces = [] } = useWorkspaces();
  const { data: projects = [] } = useProjects(currentWorkspaceId ?? '');
  const { data: boards = [] } = useBoards(currentProjectId ?? '');

  return (
    <aside className="w-64 h-screen bg-gray-900 text-white flex flex-col p-4 overflow-y-auto flex-shrink-0">
      <div className="text-xl font-bold mb-6">Fable</div>

      <section className="mb-4">
        <div className="text-xs text-gray-400 uppercase mb-2 font-semibold">Workspaces</div>
        {workspaces.map(ws => (
          <button
            key={ws.id}
            onClick={() => {
              setCurrentWorkspaceId(ws.id);
              setCurrentProjectId(null);
              navigate(`/workspace/${ws.id}/projects`);
            }}
            className={`w-full text-left px-3 py-2 rounded text-sm mb-1 ${currentWorkspaceId === ws.id ? 'bg-indigo-600' : 'hover:bg-gray-700'}`}
          >
            {ws.name}
          </button>
        ))}
        <Link
          to="/workspace"
          className="block px-3 py-2 rounded text-sm text-indigo-400 hover:bg-gray-700 mt-1"
        >
          + New Workspace
        </Link>
      </section>

      {currentWorkspaceId && (
        <section className="mb-4">
          <div className="text-xs text-gray-400 uppercase mb-2 font-semibold">Projects</div>
          {projects.map(proj => (
            <button
              key={proj.id}
              onClick={() => {
                setCurrentProjectId(proj.id);
                navigate(`/workspace/${currentWorkspaceId}/projects`);
              }}
              className={`w-full text-left px-3 py-2 rounded text-sm mb-1 ${currentProjectId === proj.id ? 'bg-indigo-600' : 'hover:bg-gray-700'}`}
            >
              {proj.name}
            </button>
          ))}
        </section>
      )}

      {currentProjectId && (
        <section className="mb-4">
          <div className="text-xs text-gray-400 uppercase mb-2 font-semibold">Boards</div>
          {boards.map(b => (
            <Link
              key={b.id}
              to={`/workspace/${currentWorkspaceId}/board/${b.id}`}
              className={`block px-3 py-2 rounded text-sm mb-1 ${boardId === b.id ? 'bg-indigo-600' : 'hover:bg-gray-700'}`}
            >
              {b.name}
            </Link>
          ))}
        </section>
      )}

      <div className="mt-auto">
        <button
          onClick={logout}
          className="w-full text-left px-3 py-2 rounded text-sm text-red-400 hover:bg-gray-700"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
