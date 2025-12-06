import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { TransactionType, TransactionStatus } from '../types';
import { Users, DollarSign, Activity, Check, X, Settings, Save } from 'lucide-react';

const Admin: React.FC = () => {
  const { adminStats, transactions, adminProcessTransaction, gameState30, gameState60, allUsers, settings, updateAdminSettings } = useGame();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'requests' | 'users' | 'settings'>('dashboard');
  
  // Local state for settings form
  const [upiId, setUpiId] = useState(settings.upiId);
  const [img30, setImg30] = useState(settings.gameImage30);
  const [img60, setImg60] = useState(settings.gameImage60);

  const handleSaveSettings = () => {
    updateAdminSettings({
        upiId,
        gameImage30: img30,
        gameImage60: img60
    });
    alert("Settings Saved Successfully!");
  };

  const pendingTransactions = transactions.filter(t => t.status === TransactionStatus.PENDING);

  return (
    <div className="p-6 bg-slate-900 min-h-screen pb-24">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
        <div className="bg-purple-900 text-purple-200 text-xs px-2 py-1 rounded">SUPER USER</div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
        {['dashboard', 'requests', 'users', 'settings'].map(tab => (
           <button 
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-full capitalize whitespace-nowrap text-sm font-bold transition-colors ${activeTab === tab ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400'}`}
           >
              {tab}
           </button>
        ))}
      </div>

      {/* Dashboard */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6 animate-in fade-in">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                    <div className="flex items-center gap-2 text-slate-400 mb-2">
                        <Users size={16} />
                        <span className="text-xs font-bold uppercase">Total Users</span>
                    </div>
                    <p className="text-3xl font-black text-white">{adminStats.totalUsers}</p>
                </div>
                <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                    <div className="flex items-center gap-2 text-slate-400 mb-2">
                        <DollarSign size={16} />
                        <span className="text-xs font-bold uppercase">System Bal</span>
                    </div>
                    <p className="text-3xl font-black text-green-400">₹{adminStats.systemBalance.toLocaleString()}</p>
                </div>
            </div>

            {/* Game Monitor */}
            <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                <h3 className="flex items-center gap-2 font-bold text-white mb-4">
                    <Activity size={18} className="text-blue-400" />
                    Game Engine Status
                </h3>
                <div className="space-y-4">
                    <div className="bg-slate-900 p-4 rounded-xl flex justify-between items-center border border-slate-800">
                        <div>
                            <span className="text-slate-400 text-sm font-bold block mb-1">30s Game</span>
                            <span className="font-mono text-xs text-slate-500">ID: {gameState30.periodId.slice(-6)}</span>
                        </div>
                        <div className="text-right">
                             <div className={`text-2xl font-mono font-bold ${gameState30.status === 'LOCKED' ? 'text-red-500' : 'text-green-500'}`}>
                                {gameState30.timeLeft}s
                             </div>
                             <span className="text-[10px] uppercase text-slate-500">{gameState30.status}</span>
                        </div>
                    </div>
                     <div className="bg-slate-900 p-4 rounded-xl flex justify-between items-center border border-slate-800">
                         <div>
                            <span className="text-slate-400 text-sm font-bold block mb-1">60s Game</span>
                            <span className="font-mono text-xs text-slate-500">ID: {gameState60.periodId.slice(-6)}</span>
                        </div>
                        <div className="text-right">
                             <div className={`text-2xl font-mono font-bold ${gameState60.status === 'LOCKED' ? 'text-red-500' : 'text-green-500'}`}>
                                {gameState60.timeLeft}s
                             </div>
                             <span className="text-[10px] uppercase text-slate-500">{gameState60.status}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Requests */}
      {activeTab === 'requests' && (
        <div className="space-y-4 animate-in fade-in">
            {pendingTransactions.length === 0 && (
                <div className="text-center py-10 opacity-50">
                    <Check size={40} className="mx-auto mb-2 text-slate-500" />
                    <p className="text-slate-500">All caught up! No pending requests.</p>
                </div>
            )}
            {pendingTransactions.map(tx => (
                <div key={tx.id} className="bg-slate-800 p-5 rounded-2xl border border-slate-700 shadow-lg">
                    <div className="flex justify-between mb-3 border-b border-slate-700 pb-2">
                        <span className={`font-black uppercase tracking-wider ${tx.type === TransactionType.DEPOSIT ? 'text-green-400' : 'text-red-400'}`}>{tx.type}</span>
                        <span className="text-white font-mono font-bold text-lg">₹{tx.amount}</span>
                    </div>
                    <div className="text-xs text-slate-400 mb-4 space-y-2 font-mono">
                        <div className="flex justify-between"><span>User:</span> <span className="text-white">{tx.userId}</span></div>
                        {tx.utr && <div className="flex justify-between"><span>UTR:</span> <span className="text-yellow-200">{tx.utr}</span></div>}
                        {tx.upiId && <div className="flex justify-between"><span>UPI:</span> <span className="text-blue-200">{tx.upiId}</span></div>}
                        <div className="flex justify-between"><span>Date:</span> <span>{new Date(tx.date).toLocaleTimeString()}</span></div>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={() => adminProcessTransaction(tx.id, true)} className="flex-1 bg-green-600 hover:bg-green-500 py-3 rounded-xl flex items-center justify-center text-white font-bold transition-colors">
                            <Check size={18} className="mr-2"/> Approve
                        </button>
                         <button onClick={() => adminProcessTransaction(tx.id, false)} className="flex-1 bg-red-600 hover:bg-red-500 py-3 rounded-xl flex items-center justify-center text-white font-bold transition-colors">
                            <X size={18} className="mr-2"/> Reject
                        </button>
                    </div>
                </div>
            ))}
        </div>
      )}

      {/* Users */}
      {activeTab === 'users' && (
          <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 animate-in fade-in shadow-lg">
              <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-400 uppercase bg-slate-900/50">
                      <tr>
                          <th className="px-4 py-4 font-bold">User Details</th>
                          <th className="px-4 py-4 font-bold text-right">Balance</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                      {allUsers.map(u => (
                          <tr key={u.uid} className="hover:bg-slate-700/50 transition-colors">
                              <td className="px-4 py-4">
                                  <div className="text-white font-bold">{u.email.split('@')[0]}</div>
                                  <div className="text-xs text-slate-500 font-mono mt-0.5">{u.uid}</div>
                                  <div className="mt-1">
                                      <span className={`text-[10px] px-2 py-0.5 rounded ${u.role === 'ADMIN' ? 'bg-purple-900 text-purple-200' : 'bg-slate-700 text-slate-300'}`}>{u.role}</span>
                                  </div>
                              </td>
                              <td className="px-4 py-4 text-right">
                                  <span className="text-green-400 font-mono font-bold">₹{u.balance}</span>
                              </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      )}

      {/* Settings */}
      {activeTab === 'settings' && (
        <div className="space-y-6 animate-in fade-in">
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                <h3 className="flex items-center gap-2 font-bold text-white mb-6">
                    <Settings size={20} className="text-slate-400" />
                    Global Configuration
                </h3>
                
                <div className="space-y-5">
                    <div>
                        <label className="text-xs text-slate-400 font-bold uppercase mb-2 block">Admin UPI ID (For Deposits)</label>
                        <input 
                            type="text" 
                            value={upiId} 
                            onChange={e => setUpiId(e.target.value)} 
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:border-purple-500 outline-none transition-colors"
                        />
                    </div>

                    <div>
                        <label className="text-xs text-slate-400 font-bold uppercase mb-2 block">30s Game Image URL</label>
                        <input 
                            type="text" 
                            value={img30} 
                            onChange={e => setImg30(e.target.value)} 
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:border-purple-500 outline-none transition-colors"
                        />
                        <div className="mt-2 h-20 rounded-lg overflow-hidden border border-slate-700 w-full">
                            <img src={img30} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                    </div>

                     <div>
                        <label className="text-xs text-slate-400 font-bold uppercase mb-2 block">60s Game Image URL</label>
                        <input 
                            type="text" 
                            value={img60} 
                            onChange={e => setImg60(e.target.value)} 
                            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:border-purple-500 outline-none transition-colors"
                        />
                         <div className="mt-2 h-20 rounded-lg overflow-hidden border border-slate-700 w-full">
                            <img src={img60} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    <button onClick={handleSaveSettings} className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-purple-900/50 transition-all active:scale-95">
                        <Save size={20} />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
