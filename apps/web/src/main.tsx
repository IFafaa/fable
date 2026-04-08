import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import LoginPage from "./pages/auth/login.page";
import RegisterPage from "./pages/auth/register.page";
import WorkspacePage from "./pages/workspace/workspace.page";
import ProjectPage from "./pages/project/project.page";
import BoardPage from "./pages/board/board.page";
import MembersPage from "./pages/workspace/members.page";
import { AppLayout } from "./shared/components/layout/app-layout.component";

const queryClient = new QueryClient();

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("fable:token");
  return token ? <>{children}</> : <Navigate to="/auth/login" />;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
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
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
