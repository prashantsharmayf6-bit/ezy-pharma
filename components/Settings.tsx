
import React, { useState } from 'react';
import { 
  Save, 
  UserPlus, 
  User as UserIcon, 
  Trash2, 
  Shield, 
  Store, 
  Image as ImageIcon,
  CheckCircle2,
  X,
  Mail,
  Lock,
  ChevronRight
} from 'lucide-react';
import { AppSettings, User } from '../types';

interface SettingsProps {
  settings: AppSettings;
  setSettings: (settings: AppSettings) => void;
  users: User[];
  setUsers: (users: User[]) => void;
}

const SettingsView: React.FC<SettingsProps> = ({ settings, setSettings, users, setUsers }) => {
  const [activeTab, setActiveTab] = useState<'general' | 'users'>('general');
  const [formData, setFormData] = useState<AppSettings>(settings);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);

  // New user form state
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'Staff' as User['role'] });

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings(formData);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const user: User = {
      id: `u${Date.now()}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      lastActive: 'Never'
    };
    setUsers([...users, user]);
    setNewUser({ name: '', email: '', role: 'Staff' });
    setShowAddUser(false);
  };

  const removeUser = (id: string) => {
    if (users.length <= 1) return alert("At least one admin user must remain.");
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex gap-2 p-1 bg-slate-200 rounded-2xl w-fit">
        <button 
          onClick={() => setActiveTab('general')}
          className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'general' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          General Configuration
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'users' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          User Management
        </button>
      </div>

      {activeTab === 'general' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">App Settings</h3>
              <p className="text-xs text-slate-500 font-medium">Update your pharmacy identity and branding.</p>
            </div>
            {showSuccess && (
              <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 animate-in fade-in slide-in-from-right-4">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-xs font-bold">Changes saved!</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSaveGeneral} className="p-8 space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Pharmacy Name</label>
                    <div className="relative">
                      <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                      <input 
                        type="text" 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                        value={formData.appName}
                        onChange={e => setFormData({...formData, appName: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Logo URL</label>
                    <div className="relative">
                      <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                      <input 
                        type="text" 
                        placeholder="https://..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                        value={formData.logoUrl}
                        onChange={e => setFormData({...formData, logoUrl: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">GST Number</label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                      <input 
                        type="text" 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                        value={formData.gstNumber}
                        onChange={e => setFormData({...formData, gstNumber: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Store Address (For Invoices)</label>
                    <textarea 
                      rows={6}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                      value={formData.storeAddress}
                      onChange={e => setFormData({...formData, storeAddress: e.target.value})}
                    />
                  </div>
                </div>
             </div>

             <div className="pt-8 border-t border-slate-100">
               <button 
                 type="submit"
                 className="flex items-center gap-3 px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all"
               >
                 <Save className="w-4 h-4" /> Save Configuration
               </button>
             </div>
          </form>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
               <div>
                  <h3 className="text-xl font-black text-slate-800 tracking-tight">Active Users</h3>
                  <p className="text-xs text-slate-500 font-medium">Control who can access the POS and inventory.</p>
               </div>
               <button 
                 onClick={() => setShowAddUser(true)}
                 className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg"
               >
                 <UserPlus className="w-4 h-4" /> Add Member
               </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <tr>
                    <th className="px-8 py-4">User Details</th>
                    <th className="px-8 py-4">Access Level</th>
                    <th className="px-8 py-4">Last Active</th>
                    <th className="px-8 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map(user => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-black">
                             {user.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                             <p className="text-sm font-bold text-slate-800">{user.name}</p>
                             <p className="text-xs text-slate-400">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${user.role === 'Admin' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 'bg-slate-100 text-slate-600 border border-slate-200'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-xs font-bold text-slate-500">{user.lastActive}</span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button 
                          onClick={() => removeUser(user.id)}
                          className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100 flex items-start gap-4">
             <Shield className="w-5 h-5 text-amber-600 shrink-0" />
             <div>
               <h4 className="text-xs font-black text-amber-800 uppercase tracking-widest mb-1">Security Recommendation</h4>
               <p className="text-xs text-amber-700 font-medium">Regularly audit your user list. Ensure that only active pharmacists have 'Admin' level access to prevent unauthorized inventory changes.</p>
             </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddUser && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-200">
             <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-xl font-black text-slate-800 tracking-tight">New Member</h3>
                <button onClick={() => setShowAddUser(false)} className="p-1 hover:bg-slate-100 rounded-lg text-slate-400"><X className="w-5 h-5" /></button>
             </div>
             
             <form onSubmit={handleAddUser} className="p-8 space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Full Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <input 
                      required
                      type="text" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                      value={newUser.name}
                      onChange={e => setNewUser({...newUser, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <input 
                      required
                      type="email" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                      value={newUser.email}
                      onChange={e => setNewUser({...newUser, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Access Role</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
                    value={newUser.role}
                    onChange={e => setNewUser({...newUser, role: e.target.value as any})}
                  >
                    <option value="Staff">Staff (Billing only)</option>
                    <option value="Manager">Manager (Inventory + Billing)</option>
                    <option value="Admin">Admin (Full Access)</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3"
                  >
                    Add Member <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsView;
