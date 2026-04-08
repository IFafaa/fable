import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProjects, useCreateProject } from '../../modules/project/hooks';
import { useBoards, useCreateBoard } from '../../modules/board/hooks';
import { useProjectStore } from '../../modules/project/stores/project.store';
import { useBoardStore } from '../../modules/board/stores/board.store';

export default function ProjectPage() {
  const { workspaceId = '' } = useParams<{ workspaceId: string }>();
  const navigate = useNavigate();
  const { setCurrentProjectId } = useProjectStore();
  const { setCurrentBoardId } = useBoardStore();

  const { data: projects = [], isLoading } = useProjects(workspaceId);
  const createProject = useCreateProject();

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const { data: boards = [] } = useBoards(selectedProjectId ?? '');
  const createBoard = useCreateBoard();

  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showBoardForm, setShowBoardForm] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [boardName, setBoardName] = useState('');

  function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    if (!projectName.trim()) return;
    createProject.mutate({ workspaceId, name: projectName.trim() }, {
      onSuccess: (proj) => {
        setSelectedProjectId(proj.id);
        setCurrentProjectId(proj.id);
        setShowProjectForm(false);
        setProjectName('');
      },
    });
  }

  function handleCreateBoard(e: React.FormEvent) {
    e.preventDefault();
    if (!boardName.trim() || !selectedProjectId) return;
    createBoard.mutate({ projectId: selectedProjectId, name: boardName.trim() }, {
      onSuccess: (board) => {
        setCurrentBoardId(board.id);
        navigate(`/workspace/${workspaceId}/board/${board.id}`);
      },
    });
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Projects</h1>
        <button onClick={() => setShowProjectForm(true)} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700">
          New Project
        </button>
      </div>

      {showProjectForm && (
        <form onSubmit={handleCreateProject} className="mb-6 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <input
            value={projectName}
            onChange={e => setProjectName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Project name"
            autoFocus
          />
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700" disabled={createProject.isPending}>
              {createProject.isPending ? 'Creating...' : 'Create'}
            </button>
            <button type="button" onClick={() => setShowProjectForm(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
          </div>
        </form>
      )}

      {isLoading ? (
        <div className="text-gray-400">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map(proj => (
            <div
              key={proj.id}
              className={`bg-white rounded-xl p-4 shadow-sm border-2 cursor-pointer transition-all ${selectedProjectId === proj.id ? 'border-indigo-500' : 'border-transparent hover:shadow-md'}`}
              onClick={() => { setSelectedProjectId(proj.id); setCurrentProjectId(proj.id); }}
            >
              <div className="flex items-center gap-2 mb-2">
                {proj.color && <span className="w-3 h-3 rounded-full" style={{ backgroundColor: proj.color }} />}
                <span className="font-semibold text-gray-800">{proj.name}</span>
              </div>
              {proj.description && <p className="text-sm text-gray-500">{proj.description}</p>}
            </div>
          ))}
        </div>
      )}

      {selectedProjectId && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-700">Boards</h2>
            <button onClick={() => setShowBoardForm(true)} className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700">
              New Board
            </button>
          </div>

          {showBoardForm && (
            <form onSubmit={handleCreateBoard} className="mb-4 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <input
                value={boardName}
                onChange={e => setBoardName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Board name"
                autoFocus
              />
              <div className="flex gap-2">
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700">Create</button>
                <button type="button" onClick={() => setShowBoardForm(false)} className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {boards.map(board => (
              <div
                key={board.id}
                onClick={() => { setCurrentBoardId(board.id); navigate(`/workspace/${workspaceId}/board/${board.id}`); }}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md"
              >
                <div className="font-semibold text-gray-800">{board.name}</div>
                <div className="text-xs text-gray-400 mt-1">{board.viewType}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
