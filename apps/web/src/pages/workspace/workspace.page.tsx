import { useAuthStore } from "../../modules/auth/stores/auth.store";

export default function WorkspacePage() {
  const { user, clearAuth } = useAuthStore();
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Fable</h1>
        <button onClick={clearAuth} className="text-zinc-400 hover:text-white text-sm">
          Sign out
        </button>
      </div>
      <p className="text-zinc-400">Welcome, {user?.name}. Workspaces coming soon.</p>
    </div>
  );
}
