import { useState } from "react";
import { useLogin } from "../../modules/auth/hooks";

export default function LoginPage() {
  const login = useLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login.mutate({ email, password });
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-2">Fable</h1>
        <p className="text-zinc-400 mb-6">Sign in to your account</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-zinc-300 block mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-white focus:outline-none focus:border-zinc-500"
              required
            />
          </div>
          <div>
            <label className="text-sm text-zinc-300 block mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-white focus:outline-none focus:border-zinc-500"
              required
            />
          </div>
          {login.error && <p className="text-red-400 text-sm">Invalid credentials</p>}
          <button
            type="submit"
            disabled={login.isPending}
            className="w-full bg-white text-black font-medium py-2 rounded hover:bg-zinc-200 disabled:opacity-50"
          >
            {login.isPending ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="text-zinc-500 text-sm mt-4 text-center">
          No account?{" "}
          <a href="/auth/register" className="text-white hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
