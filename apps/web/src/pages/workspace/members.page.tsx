import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { UserPlus } from 'lucide-react';
import { http } from '../../shared/services/http.client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LoadingState, EmptyState, ErrorState } from '../../shared/components/ui/page-state.component';

interface Member {
  userId: string;
  workspaceId: string;
  role: string;
  createdAt: string;
  user: { id: string; email: string; name: string; avatarUrl: string | null };
}

const ROLE_COLORS: Record<string, 'default' | 'secondary' | 'outline'> = {
  OWNER: 'default',
  ADMIN: 'secondary',
  MEMBER: 'outline',
};

export default function MembersPage() {
  const { workspaceId } = useParams<{ workspaceId: string }>();
  const qc = useQueryClient();
  const key = ['members', workspaceId];
  const [showInviteDialog, setShowInviteDialog] = useState(false);

  const { data: members = [], isLoading, error, refetch } = useQuery({
    queryKey: key,
    queryFn: () => http.get<Member[]>(`/workspaces/${workspaceId}/members`),
    enabled: !!workspaceId,
  });

  const inviteMutation = useMutation({
    mutationFn: ({ email, role }: { email: string; role: string }) =>
      http.post(`/workspaces/${workspaceId}/members`, { email, role }),
    onSuccess: () => {
      toast.success('Convite enviado');
      qc.invalidateQueries({ queryKey: key });
      setEmail('');
      setShowInviteDialog(false);
    },
    onError: () => toast.error('Não consegui convidar esse membro'),
  });

  const updateRoleMutation = useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: string }) =>
      http.patch(`/workspaces/${workspaceId}/members/${userId}`, { role }),
    onSuccess: () => {
      toast.success('Permissão atualizada');
      qc.invalidateQueries({ queryKey: key });
    },
    onError: () => toast.error('Falha ao atualizar a permissão'),
  });

  const removeMutation = useMutation({
    mutationFn: (userId: string) => http.delete(`/workspaces/${workspaceId}/members/${userId}`),
    onSuccess: () => {
      toast.success('Membro removido');
      qc.invalidateQueries({ queryKey: key });
    },
    onError: () => toast.error('Falha ao remover membro'),
  });

  const [email, setEmail] = useState('');
  const [role, setRole] = useState('MEMBER');

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Membros do workspace</h1>
          <p className="text-sm text-muted-foreground">Gerencie convites, papéis e acesso do time.</p>
        </div>
        <Button onClick={() => setShowInviteDialog(true)}>
          <UserPlus className="size-4" />
          Convidar membro
        </Button>
      </div>

      {isLoading ? (
        <LoadingState title="Carregando membros" description="Buscando pessoas deste workspace." />
      ) : error ? (
        <ErrorState description="Não consegui carregar os membros." onAction={() => refetch()} />
      ) : members.length === 0 ? (
        <EmptyState
          title="Nenhum membro adicional"
          description="Convide pessoas para colaborar neste workspace."
          actionLabel="Convidar membro"
          onAction={() => setShowInviteDialog(true)}
        />
      ) : (
        <div className="space-y-3">
          {members.map((member) => (
            <Card key={member.userId}>
              <CardContent className="flex flex-col gap-4 pt-4 sm:flex-row sm:items-center">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {member.user.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{member.user.name}</p>
                  <p className="truncate text-sm text-muted-foreground">{member.user.email}</p>
                </div>
                <Badge variant={ROLE_COLORS[member.role] ?? 'outline'}>{member.role}</Badge>
                <select
                  value={member.role}
                  onChange={(e) => updateRoleMutation.mutate({ userId: member.userId, role: e.target.value })}
                  className="h-8 rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="MEMBER">Member</option>
                  <option value="ADMIN">Admin</option>
                  <option value="OWNER">Owner</option>
                </select>
                <Button variant="ghost" onClick={() => removeMutation.mutate(member.userId)}>
                  Remover
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={showInviteDialog} onOpenChange={setShowInviteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Convidar membro</DialogTitle>
            <DialogDescription>Adicione uma pessoa ao workspace com o papel apropriado.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@exemplo.com" />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="h-8 w-full rounded-lg border border-input bg-background px-3 text-sm"
            >
              <option value="MEMBER">Member</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setShowInviteDialog(false)}>Cancelar</Button>
            <Button
              type="button"
              onClick={() => inviteMutation.mutate({ email, role })}
              disabled={!email.trim() || inviteMutation.isPending}
            >
              {inviteMutation.isPending ? 'Convidando...' : 'Convidar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
