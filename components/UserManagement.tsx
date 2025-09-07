import React from 'react';
import { User } from '../types';

interface UserManagementProps {
  users: User[];
  currentUser: User;
  onToggleBlock: (userId: number) => void;
  onChangeRole: (userId: number, newRole: 'admin' | 'user') => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ users, currentUser, onToggleBlock, onChangeRole }) => {
  return (
    <div className="max-w-4xl mx-auto bg-brand-card p-8 rounded-2xl shadow-lg border border-white/10">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white">Gerenciamento de Usuários</h2>
        <p className="text-brand-subtext mt-2">Adicione, remova e edite os privilégios dos usuários.</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-brand-subtext">
          <thead className="text-xs text-brand-text uppercase bg-white/5">
            <tr>
              <th scope="col" className="px-6 py-3">Nome</th>
              <th scope="col" className="px-6 py-3">Email</th>
              <th scope="col" className="px-6 py-3">Cargo</th>
              <th scope="col" className="px-6 py-3">Status</th>
              <th scope="col" className="px-6 py-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-white/10 hover:bg-white/5">
                <th scope="row" className="px-6 py-4 font-medium text-brand-text whitespace-nowrap">
                  {user.name}
                  {user.id === currentUser.id && <span className="text-xs text-brand-teal ml-2">(Você)</span>}
                </th>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">
                  {user.id === currentUser.id ? (
                    <span className="capitalize">{user.role}</span>
                  ) : (
                    <select
                      value={user.role}
                      onChange={(e) => onChangeRole(user.id, e.target.value as 'admin' | 'user')}
                      className="bg-[#0B0B12] border border-white/20 rounded px-2 py-1 text-xs focus:ring-brand-teal focus:border-brand-teal"
                    >
                      <option value="user">Usuário</option>
                      <option value="admin">Admin</option>
                    </select>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    user.blocked ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                  }`}>
                    {user.blocked ? 'Bloqueado' : 'Ativo'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  {user.id !== currentUser.id && (
                     <button
                        onClick={() => onToggleBlock(user.id)}
                        className={`font-medium text-xs px-3 py-1.5 rounded ${
                          user.blocked 
                          ? 'text-green-400 hover:underline' 
                          : 'text-red-400 hover:underline'
                        }`}
                      >
                        {user.blocked ? 'Desbloquear' : 'Bloquear'}
                      </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
