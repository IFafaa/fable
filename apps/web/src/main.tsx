import './index.css';
import React, { Suspense, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { AppLayout } from './shared/components/layout/app-layout.component';
import { LoadingState } from './shared/components/ui/page-state.component';
import { useThemeStore } from './shared/stores/theme.store';
import { ETheme } from './shared/enums/e-theme.enum';
import { ErrorBoundary } from './shared/components/error-boundary.component';

const LoginPage = React.lazy(() => import('./pages/auth/login.page'));
const RegisterPage = React.lazy(() => import('./pages/auth/register.page'));
const WorkspacePage = React.lazy(() => import('./pages/workspace/workspace.page'));
const ProjectPage = React.lazy(() => import('./pages/project/project.page'));
const BoardPage = React.lazy(() => import('./pages/board/board.page'));
const MembersPage = React.lazy(() => import('./pages/workspace/members.page'));

const queryClient = new QueryClient();

function ThemeSync() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === ETheme.DARK);
  }, [theme]);

  return null;
}

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('fable:token');
  return token ? <>{children}</> : <Navigate to="/auth/login" />;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeSync />
        <Toaster richColors position="top-right" />
        <BrowserRouter>
          <Suspense fallback={<div className="p-6"><LoadingState /></div>}>
            <Routes>
              <Route path="/auth/login" element={<LoginPage />} />
              <Route path="/auth/register" element={<RegisterPage />} />

              <Route
                element={
                  <PrivateRoute>
                    <AppLayout />
                  </PrivateRoute>
                }
              >
                <Route path="/workspace" element={<WorkspacePage />} />
                <Route path="/workspace/:workspaceId/projects" element={<ProjectPage />} />
                <Route path="/workspace/:workspaceId/board/:boardId" element={<BoardPage />} />
                <Route path="/workspace/:workspaceId/members" element={<MembersPage />} />
              </Route>

              <Route path="/" element={<Navigate to="/auth/login" />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
