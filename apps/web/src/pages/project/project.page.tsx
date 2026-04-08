import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { FolderPlus, LayoutTemplate } from 'lucide-react';
import { useProjects, useCreateProject } from '../../modules/project/hooks';
import { useBoards, useCreateBoard } from '../../modules/board/hooks';
import { useProjectStore } from '../../modules/project/stores/project.store';
import { useBoardStore } from '../../modules/board/stores/board.store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { LoadingState, EmptyState, ErrorState } from '../../shared/components/ui/page-state.component';
import { Skeleton } from '../../shared/components/ui/skeleton.component';

export default function ProjectPage() {
  const { workspaceId = '' } = useParams<{ workspaceId: string }>();
  const navigate = useNavigate();
  const { setCurrentProjectId } = useProjectStore();
  const { setCurrentBoardId } = useBoardStore();

  const { data: projects = [], isLoading, error, refetch } = useProjects(workspaceId);
  const createProject = useCreateProject();

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const { data: boards = [], isLoading: boardsLoading } = useBoards(selectedProjectId ?? '');
  const createBoard = useCreateBoard();

  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showBoardForm, setShowBoardForm] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [boardName, setBoardName] = useState('');

  function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    if (!projectName.trim()) return;
    createProject.mutate(
      { workspaceId, name: projectName.trim() },
      {
        onSuccess: (proj) => {
          toast.success('Projeto criado');
          setSelectedProjectId(proj.id);
          setCurrentProjectId(proj.id);
          setShowProjectForm(false);
          setProjectName('');
        },
        onError: () => toast.error('Não consegui criar o projeto'),
      },
    );
  }

  function handleCreateBoard(e: React.FormEvent) {
    e.preventDefault();
    if (!boardName.trim() || !selectedProjectId) return;
    createBoard.mutate(
      { projectId: selectedProjectId, name: boardName.trim() },
      {
        onSuccess: (board) => {
          toast.success('Board criado');
          setCurrentBoardId(board.id);
          setShowBoardForm(false);
          setBoardName('');
          navigate(`/workspace/${workspaceId}/board/${board.id}`);
        },
        onError: () => toast.error('Não consegui criar o board'),
      },
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Projetos</h1>
          <p className="text-sm text-muted-foreground">Escolha um projeto e abra seus boards.</p>
        </div>
        <Button onClick={() => setShowProjectForm(true)}>
          <FolderPlus className="size-4" />
          Novo projeto
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-24 w-full" />)}</div>
          <Skeleton className="h-80 w-full" />
        </div>
      ) : error ? (
        <ErrorState description="Falhei ao carregar os projetos." onAction={() => refetch()} />
      ) : projects.length === 0 ? (
        <EmptyState
          title="Nenhum projeto neste workspace"
          description="Crie um projeto para começar a organizar boards e tarefas."
          actionLabel="Criar projeto"
          onAction={() => setShowProjectForm(true)}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            {projects.map((proj) => (
              <Card
                key={proj.id}
                className={`cursor-pointer transition hover:ring-2 hover:ring-primary/20 ${selectedProjectId === proj.id ? 'ring-2 ring-primary/30' : ''}`}
                onClick={() => {
                  setSelectedProjectId(proj.id);
                  setCurrentProjectId(proj.id);
                }}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {proj.name}
                    {proj.color && <span className="size-3 rounded-full border" style={{ backgroundColor: proj.color }} />}
                  </CardTitle>
                  <CardDescription>{proj.description || 'Sem descrição'}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between gap-2">
                <span>Boards</span>
                {selectedProjectId && (
                  <Button size="sm" onClick={() => setShowBoardForm(true)}>
                    <LayoutTemplate className="size-4" />
                    Novo board
                  </Button>
                )}
              </CardTitle>
              <CardDescription>
                {selectedProjectId ? 'Boards do projeto selecionado.' : 'Selecione um projeto para ver os boards.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {!selectedProjectId ? (
                <EmptyState title="Nenhum projeto selecionado" description="Escolha um projeto na coluna ao lado." />
              ) : boardsLoading ? (
                <LoadingState title="Carregando boards" description="Buscando boards do projeto." />
              ) : boards.length === 0 ? (
                <EmptyState title="Sem boards ainda" description="Crie o primeiro board deste projeto." actionLabel="Criar board" onAction={() => setShowBoardForm(true)} />
              ) : (
                boards.map((board) => (
                  <Card key={board.id} size="sm" className="cursor-pointer transition hover:ring-2 hover:ring-primary/20" onClick={() => {
                    setCurrentBoardId(board.id);
                    navigate(`/workspace/${workspaceId}/board/${board.id}`);
                  }}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between gap-2">
                        <span>{board.name}</span>
                        <Badge variant="outline">{board.viewType}</Badge>
                      </CardTitle>
                    </CardHeader>
                  </Card>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      )}

      <Dialog open={showProjectForm} onOpenChange={setShowProjectForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Novo projeto</DialogTitle>
            <DialogDescription>Crie um projeto dentro do workspace atual.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateProject} className="space-y-4">
            <Input value={projectName} onChange={(e) => setProjectName(e.target.value)} placeholder="Nome do projeto" autoFocus />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowProjectForm(false)}>Cancelar</Button>
              <Button type="submit" disabled={createProject.isPending}>{createProject.isPending ? 'Criando...' : 'Criar'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={showBoardForm} onOpenChange={setShowBoardForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Novo board</DialogTitle>
            <DialogDescription>Crie um board para o projeto selecionado.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateBoard} className="space-y-4">
            <Input value={boardName} onChange={(e) => setBoardName(e.target.value)} placeholder="Nome do board" autoFocus />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowBoardForm(false)}>Cancelar</Button>
              <Button type="submit" disabled={createBoard.isPending}>{createBoard.isPending ? 'Criando...' : 'Criar'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
