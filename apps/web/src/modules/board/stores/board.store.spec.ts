import { describe, expect, it } from 'vitest';
import { useBoardStore } from './board.store';

describe('board store', () => {
  it('changes current view', () => {
    useBoardStore.getState().setCurrentView('list');
    expect(useBoardStore.getState().currentView).toBe('list');

    useBoardStore.getState().setCurrentView('kanban');
    expect(useBoardStore.getState().currentView).toBe('kanban');
  });
});
