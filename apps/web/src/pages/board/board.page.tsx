import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useColumns, useCreateColumn } from '../../modules/board/hooks';
import { useTasks, useCreateTask, useMoveTask, useDeleteTask } from '../../modules/task/hooks';
import { useBoardStore } from '../../modules/board/stores/board.store';
import { KanbanBoard } from '../../modules/board/components/kanban-board.component';
import { ListView } from '../../modules/board/components/list-view.component';
import { TaskForm } from '../../modules/task/components/task-form.component';
import { TaskDetail } from '../../modules/task/components/task-detail.component';
import { Task } from '../../modules/task/types';

export default function BoardPage() {
  const { boardId = '' } = useParams<{ boardId: string }>();
  const { currentView, setCurrentView } = useBoardStore();

  const { data: columns = [] } = useColumns(boardId);
  const { data: tasks = [] } = useTasks(boardId);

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
    createTask.mutate(data, { onSuccess: () => setTaskFormColumnId(null) });
  }

  function handleMoveTask(taskId: string, columnId: string, position: number) {
    moveTask.mutate({ id: taskId, data: { columnId, position } });
  }

  function handleDeleteTask(id: string) {
    deleteTask.mutate(id);
    setSelectedTask(null);
  }

  function handleCreateColumn(e: React.FormEvent) {
    e.preventDefault();
    if (!columnName.trim()) return;
    createColumn.mutate({ boardId, name: columnName.trim() }, {
      onSuccess: () => { setShowColumnForm(false); setColumnName(''); },
    });
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentView('kanban')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'kanban' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            Kanban
          </button>
          <button
            onClick={() => setCurrentView('list')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'list' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:bg-gray-100'}`}
          >
            List
          </button>
        </div>

        <div className="flex items-center gap-2">
          {!showColumnForm ? (
            <button
              onClick={() => setShowColumnForm(true)}
              className="px-3 py-1.5 text-sm border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50"
            >
              + Column
            </button>
          ) : (
            <form onSubmit={handleCreateColumn} className="flex items-center gap-2">
              <input
                value={columnName}
                onChange={e => setColumnName(e.target.value)}
                className="border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-32"
                placeholder="Column name"
                autoFocus
              />
              <button type="submit" className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Add</button>
              <button type="button" onClick={() => setShowColumnForm(false)} className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            </form>
          )}

          {columns.length > 0 && (
            <button
              onClick={() => handleAddTask(columns[0].id)}
              className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              + Task
            </button>
          )}
        </div>
      </div>

      {/* Board content */}
      <div className="flex-1 overflow-hidden">
        {currentView === 'kanban' ? (
          <KanbanBoard
            columns={columns}
            tasks={tasks}
            onAddTask={handleAddTask}
            onTaskClick={setSelectedTask}
            onMoveTask={handleMoveTask}
          />
        ) : (
          <ListView
            tasks={tasks}
            columns={columns}
            onTaskClick={setSelectedTask}
          />
        )}
      </div>

      {/* Task form modal */}
      {taskFormColumnId && (
        <TaskForm
          boardId={boardId}
          defaultColumnId={taskFormColumnId}
          columns={columns}
          onSubmit={handleCreateTask}
          onClose={() => setTaskFormColumnId(null)}
        />
      )}

      {/* Task detail drawer */}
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
