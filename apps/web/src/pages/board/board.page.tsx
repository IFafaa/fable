import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { Columns3, List, Plus } from 'lucide-react';
import { useColumns, useCreateColumn } from '../../modules/board/hooks';
import { useTasks, useCreateTask, useMoveTask, useDeleteTask } from '../../modules/task/hooks';
import { useBoardStore } from '../../modules/board/stores/board.store';
import { KanbanBoard } from '../../modules/board/components/kanban-board.component';
import { ListView } from '../../modules/board/components/list-view.component';
import { TaskForm } from '../../modules/task/components/task-form.component';
import { TaskDetail } from '../../modules/task/components/task-detail.component';
import { Task } from '../../modules/task/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LoadingState, EmptyState, ErrorState } from '../../shared/components/ui/page-state.component';
import { Skeleton } from '../../shared/components/ui/skeleton.component';

export default function BoardPage() {
  const { boardId = '' } = useParams<{ boardId: string }>();
  const { currentView, setCurrentView } = useBoardStore();

  const { data: columns = [], isLoading: columnsLoading, error: columnsError, refetch: refetchColumns } = useColumns(boardId);
  const { data: tasks = [], isLoading: tasksLoading, error: tasksError, refetch: refetchTasks } = useTasks(boardId);

  const createTask = useCreateTask();
  const moveTask = useMoveTask(boardId);
  const deleteTask = useDeleteTask(boardId);
  const createColumn = useCreateColumn();

  const [taskFormColumnId, setTaskFormColumnId] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showColumnForm, setShowColumnForm] = useState(false);
  const [columnName, setColumnName] = useState('');

  function handleAddTask(columnId: string) {
    setTaskFormColumnId(columnId);
  }

  function handleCreateTask(data: Parameters<typeof createTask.mutate>[0]) {
    createTask.mutate(data, {
      onSuccess: () => {
        toast.success('Tarefa criada');
        setTaskFormColumnId(null);
      },
      onError: () => toast.error('Não consegui criar a tarefa'),
    });
  }

  function handleMoveTask(taskId: string, columnId: string, position: number) {
    moveTask.mutate(
      { id: taskId, data: { columnId, position } },
      { onError: () => toast.error('Falha ao mover a tarefa') },
    );
  }

  function handleDeleteTask(id: string) {
    deleteTask.mutate(id, {
      onSuccess: () => {
        toast.success('Tarefa removida');
        setSelectedTask(null);
      },
      onError: () => toast.error('Não consegui remover a tarefa'),
    });
  }

  function handleCreateColumn(e: React.FormEvent) {
    e.preventDefault();
    if (!columnName.trim()) return;
    createColumn.mutate(
      { boardId, name: columnName.trim() },
      {
        onSuccess: () => {
          toast.success('Coluna criada');
          setShowColumnForm(false);
          setColumnName('');
        },
        onError: () => toast.error('Não consegui criar a coluna'),
      },
    );
  }

  const isLoading = columnsLoading || tasksLoading;
  const hasError = columnsError || tasksError;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Board</h1>
          <p className="text-sm text-muted-foreground">Gerencie colunas, arraste tarefas e acompanhe o fluxo.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant={currentView === 'kanban' ? 'default' : 'outline'} onClick={() => setCurrentView('kanban')}>
            <Columns3 className="size-4" />
            Kanban
          </Button>
          <Button variant={currentView === 'list' ? 'default' : 'outline'} onClick={() => setCurrentView('list')}>
            <List className="size-4" />
            Lista
          </Button>
          <Button variant="outline" onClick={() => setShowColumnForm(true)}>
            <Plus className="size-4" />
            Coluna
          </Button>
          {columns.length > 0 && (
            <Button onClick={() => handleAddTask(columns[0].id)}>
              <Plus className="size-4" />
              Tarefa
            </Button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-24 w-full" />
          <div className="grid gap-4 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-72 w-full" />)}
          </div>
        </div>
      ) : hasError ? (
        <ErrorState description="Falhei ao carregar este board." onAction={() => {
          refetchColumns();
          refetchTasks();
        }} />
      ) : columns.length === 0 ? (
        <EmptyState
          title="Nenhuma coluna ainda"
          description="Crie a primeira coluna para começar a organizar as tarefas."
          actionLabel="Criar coluna"
          onAction={() => setShowColumnForm(true)}
        />
      ) : (
        <Card className="min-h-[70vh]">
          <CardHeader>
            <CardTitle>Visão do board</CardTitle>
            <CardDescription>
              {tasks.length} tarefa{tasks.length === 1 ? '' : 's'} distribuída{tasks.length === 1 ? '' : 's'} em {columns.length} coluna{columns.length === 1 ? '' : 's'}.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="min-h-[56vh]">
              {currentView === 'kanban' ? (
                <KanbanBoard
                  columns={columns}
                  tasks={tasks}
                  onAddTask={handleAddTask}
                  onTaskClick={setSelectedTask}
                  onMoveTask={handleMoveTask}
                />
              ) : (
                <ListView tasks={tasks} columns={columns} onTaskClick={setSelectedTask} />
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <Dialog open={showColumnForm} onOpenChange={setShowColumnForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nova coluna</DialogTitle>
            <DialogDescription>Crie uma coluna para organizar o fluxo do board.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateColumn} className="space-y-4">
            <Input
              value={columnName}
              onChange={(e) => setColumnName(e.target.value)}
              placeholder="Nome da coluna"
              autoFocus
            />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowColumnForm(false)}>Cancelar</Button>
              <Button type="submit" disabled={createColumn.isPending}>{createColumn.isPending ? 'Criando...' : 'Criar'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {taskFormColumnId && (
        <TaskForm
          boardId={boardId}
          defaultColumnId={taskFormColumnId}
          columns={columns}
          onSubmit={handleCreateTask}
          onClose={() => setTaskFormColumnId(null)}
        />
      )}

      {selectedTask && (
        <TaskDetail
          task={selectedTask}
          columns={columns}
          onClose={() => setSelectedTask(null)}
          onDelete={handleDeleteTask}
        />
      )}
    </div>
  );
}
