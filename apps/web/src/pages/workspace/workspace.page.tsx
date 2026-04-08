import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';
import { useWorkspaces, useCreateWorkspace } from '../../modules/workspace/hooks';
import { useWorkspaceStore } from '../../modules/workspace/stores/workspace.store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LoadingState, EmptyState, ErrorState } from '../../shared/components/ui/page-state.component';
import { Skeleton } from '../../shared/components/ui/skeleton.component';

export default function WorkspacePage() {
  const navigate = useNavigate();
  const { data: workspaces = [], isLoading, error, refetch } = useWorkspaces();
  const createWorkspace = useCreateWorkspace();
  const { setCurrentWorkspaceId } = useWorkspaceStore();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    createWorkspace.mutate(
      { name: name.trim() },
      {
        onSuccess: (ws) => {
          toast.success('Workspace criado');
          setCurrentWorkspaceId(ws.id);
          setShowForm(false);
          setName('');
          navigate(`/workspace/${ws.id}/projects`);
        },
        onError: () => toast.error('Não consegui criar o workspace'),
      },
    );
  }

  function handleSelect(id: string) {
    setCurrentWorkspaceId(id);
    navigate(`/workspace/${id}/projects`);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Workspaces</h1>
          <p className="text-sm text-muted-foreground">Organize seus times, projetos e boards.</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="size-4" />
          Novo workspace
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-24" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : error ? (
        <ErrorState description="Falhei ao carregar os workspaces." onAction={() => refetch()} />
      ) : workspaces.length === 0 ? (
        <EmptyState
          title="Nenhum workspace ainda"
          description="Crie seu primeiro workspace para começar a organizar os projetos."
          actionLabel="Criar workspace"
          onAction={() => setShowForm(true)}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {workspaces.map((ws) => (
            <Card key={ws.id} className="cursor-pointer transition hover:ring-2 hover:ring-primary/20" onClick={() => handleSelect(ws.id)}>
              <CardHeader>
                <CardTitle>{ws.name}</CardTitle>
                <CardDescription>{ws.slug}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Abrir projetos e boards deste workspace.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Novo workspace</DialogTitle>
            <DialogDescription>Crie um espaço para agrupar projetos e boards.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome do workspace"
              autoFocus
            />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={createWorkspace.isPending}>
                {createWorkspace.isPending ? 'Criando...' : 'Criar'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
