import { describe, expect, it } from 'vitest';
import { useTaskStore } from './task.store';

describe('task store', () => {
  it('updates task position optimistically', () => {
    useTaskStore.setState({
      tasks: [{ id: '1', columnId: 'todo', position: 0 } as any],
      columns: [],
      setTasks: useTaskStore.getState().setTasks,
      setColumns: useTaskStore.getState().setColumns,
      updateTaskPosition: useTaskStore.getState().updateTaskPosition,
    });

    useTaskStore.getState().updateTaskPosition('1', 'done', 2);

    const task = useTaskStore.getState().tasks[0];
    expect(task.columnId).toBe('done');
    expect(task.position).toBe(2);
  });
});
