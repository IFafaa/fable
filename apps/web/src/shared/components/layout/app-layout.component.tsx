import { Outlet } from 'react-router-dom';
import { Sidebar } from './sidebar.component';
import { ThemeToggle } from '../ui/theme-toggle.component';

export function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-muted/30">
        <div className="flex justify-end p-4">
          <ThemeToggle />
        </div>
        <div className="px-4 pb-6 sm:px-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
