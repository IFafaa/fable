import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { http } from '../../shared/services/http.client';

interface Member {
  userId: string;
  workspaceId: string;
  role: string;
  createdAt: string;
  user: { id: string; email: string; name: string; avatarUrl: string | null };
}

const ROLE_COLORS: Record<string, string> = {
  OWNER: 'bg-purple-100 text-purple-700',
  ADMIN: 'bg-blue-100 text-blue-700',
  MEMBER: 'bg-gray-100 text-gray-700',
};

export default function MembersPage() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const qc = useQueryClient();
  const key = ['members', workspaceId];

  const { data: members = [] } = useQuery({
    queryKey: key,
    queryFn: () => http.get<Member[]>(`/workspaces/${workspaceId}/members`),
    enabled: !!workspaceId,
  });

  const inviteMutation = useMutation({
    mutationFn: ({ email, role }: { email: string; role: string }) =>
      http.post(`/workspaces/${workspaceId}/members`, { email, role }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: key }); setEmail(''); },
  });

  const updateRoleMutation = useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: string }) =>
      http.patch(`/workspaces/${workspaceId}/members/${userId}`, { role }),
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });

  const removeMutation = useMutation({
    mutationFn: (userId: string) => http.delete(`/workspaces/${workspaceId}/members/${userId}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });

  const [email, setEmail] = useState('');
  const [role, setRole] = useState('MEMBER');

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Workspace Members</h1>

      {/* Invite form */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
        <h2 className="text-sm font-semibold text-gray-700 mb-3">Invite Member</h2>
        <div className="flex gap-2">
          <input
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="user@example.com"
            className="flex-1 text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <select
            value={role}
            onChange={e => setRole(e.target.value)}
            className="text-sm px-3 py-2 border border-gray-200 rounded-lg bg-white"
          >
            <option value="MEMBER">Member</option>
            <option value="ADMIN">Admin</option>
          </select>
          <button
            onClick={() => inviteMutation.mutate({ email, role })}
            disabled={!email.trim() || inviteMutation.isPending}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            Invite
          </button>
        </div>
      </div>

      {/* Member list */}
      <ul className="space-y-2">
        {(members as Member[]).map(member => (
          <li key={member.userId} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-sm font-semibold text-blue-700 flex-shrink-0">
              {member.user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">{member.user.name}</p>
              <p className="text-xs text-gray-500 truncate">{member.user.email}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ROLE_COLORS[member.role] ?? 'bg-gray-100 text-gray-700'}`}>
              {member.role}
            </span>
            <select
              value={member.role}
              onChange={e => updateRoleMutation.mutate({ userId: member.userId, role: e.target.value })}
              className="text-xs px-2 py-1 border border-gray-200 rounded bg-white"
            >
              <option value="MEMBER">Member</option>
              <option value="ADMIN">Admin</option>
              <option value="OWNER">Owner</option>
            </select>
            <button
              onClick={() => removeMutation.mutate(member.userId)}
              className="text-xs text-red-500 hover:text-red-700 px-2"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
