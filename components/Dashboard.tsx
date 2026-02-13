
import React from 'react';
import { 
  TrendingUp, 
  Package, 
  Users, 
  AlertCircle,
  PlusCircle,
  ShoppingCart,
  UserPlus,
  ArrowRight,
  PackageSearch,
  Settings,
  LogOut
} from 'lucide-react';
import { Product, SaleRecord, Customer, formatCurrency, AppSettings, View } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  inventory: Product[];
  salesHistory: SaleRecord[];
  customers: Customer[];
  settings: AppSettings;
  setView: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ inventory, salesHistory, customers, settings, setView }) => {
  const lowStockItems = inventory.filter(p => p.batches.reduce((sum, b) => sum + b.stock, 0) <= p.minStock);
  
  // Calculate today's sales
  const today = new Date().toDateString();
  const todaySales = salesHistory
    .filter(s => new Date(s.timestamp).toDateString() === today)
    .reduce((sum, s) => sum + s.total, 0);

  const chartData = [
    { name: 'Mon', sales: 4200 },
    { name: 'Tue', sales: 3800 },
    { name: 'Wed', sales: 6200 },
    { name: 'Thu', sales: 8400 },
    { name: 'Fri', sales: 5100 },
    { name: 'Sat', sales: 9800 },
    { name: 'Sun', sales: 7500 },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Greeting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Welcome back! 👋</h2>
          <p className="text-slate-500 font-medium">Everything looks healthy in your pharmacy today.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 bg-white px-4 py-2 rounded-full border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          {settings.appName} is Live: {settings.storeAddress.split(',')[0]}
        </div>
      </div>

      {/* Simplified Metric Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          label="Today's Earnings" 
          value={formatCurrency(todaySales)} 
          subtext="vs yesterday +₹2.1k" 
          icon={TrendingUp} 
          color="indigo" 
        />
        <MetricCard 
          label="Medicines Ready" 
          value={inventory.length.toString()} 
          subtext="Unique items in stock" 
          icon={Package} 
          color="blue" 
        />
        <MetricCard 
          label="Patients Served" 
          value={customers.length.toString()} 
          subtext="Registered in database" 
          icon={Users} 
          color="emerald" 
        />
        <MetricCard 
          label="Running Low" 
          value={lowStockItems.length.toString()} 
          subtext="Needs your attention" 
          icon={AlertCircle} 
          color="amber" 
          urgent={lowStockItems.length > 0}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Col: Revenue Performance */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group h-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-black text-slate-800 tracking-tight">Weekly Performance</h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Earnings across the week</p>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-100">
                <button className="px-4 py-1.5 text-xs font-black bg-white rounded-lg shadow-sm text-slate-800">INR</button>
                <button className="px-4 py-1.5 text-xs font-bold text-slate-400">USD</button>
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} dy={15} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '12px'}}
                    itemStyle={{fontSize: '12px', fontWeight: 800, color: '#4f46e5'}}
                    labelStyle={{fontSize: '10px', fontWeight: 700, color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase'}}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#chartGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Col: Quick Actions & Alerts */}
        <div className="space-y-8">
          {/* Quick Actions Card */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
             <h3 className="text-lg font-black text-slate-800 tracking-tight mb-6">Quick Tasks</h3>
             <div className="space-y-3">
               <QuickActionButton label="Start Billing" icon={ShoppingCart} color="bg-indigo-600" onClick={() => setView('pos')} />
               <QuickActionButton label="Restock Items" icon={PlusCircle} color="bg-slate-900" onClick={() => setView('inventory')} />
               <QuickActionButton label="Register Patient" icon={UserPlus} color="bg-emerald-600" onClick={() => setView('customers')} />
               <div className="pt-2 flex flex-col gap-3">
                  <div className="h-[1px] bg-slate-100 my-1"></div>
                  <QuickActionButton label="Manage Settings" icon={Settings} color="bg-slate-500" onClick={() => setView('settings')} />
                  <QuickActionButton label="Sign Out" icon={LogOut} color="bg-rose-500" onClick={() => window.location.reload()} />
               </div>
             </div>
          </div>

          {/* Low Stock List */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black text-slate-800 tracking-tight">Restock Soon</h3>
                <span className="text-[10px] font-black bg-rose-50 text-rose-500 px-2 py-1 rounded-full uppercase tracking-widest">{lowStockItems.length} ITEMS</span>
             </div>
             <div className="space-y-4">
                {lowStockItems.length > 0 ? lowStockItems.slice(0, 4).map((p, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-indigo-200 transition-all">
                    <div className="flex items-center gap-3">
                       <div className="p-2 bg-white rounded-lg shadow-sm">
                         <PackageSearch className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
                       </div>
                       <div>
                         <p className="text-xs font-black text-slate-700 uppercase leading-tight truncate w-32">{p.name}</p>
                         <p className="text-[10px] font-bold text-rose-500">{p.batches.reduce((s, b) => s + b.stock, 0)} {p.unit} left</p>
                       </div>
                    </div>
                    <button onClick={() => setView('inventory')} className="p-2 text-slate-300 hover:text-indigo-600 transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )) : (
                  <div className="py-8 text-center">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
                       <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-bold text-slate-400">All medicines in stock!</p>
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MetricCard: React.FC<{
  label: string;
  value: string;
  subtext: string;
  icon: any;
  color: string;
  urgent?: boolean;
}> = ({ label, value, subtext, icon: Icon, color, urgent }) => {
  const colorMap: Record<string, string> = {
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
  };

  return (
    <div className={`bg-white p-6 rounded-3xl border-2 transition-all duration-300 shadow-sm flex flex-col items-start ${urgent ? 'border-rose-400 ring-4 ring-rose-400/10 animate-pulse' : 'border-slate-50'}`}>
      <div className={`p-3 rounded-2xl mb-4 border ${colorMap[color] || 'bg-slate-50 text-slate-600'}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">{label}</h4>
        <p className="text-2xl font-black text-slate-800 tracking-tighter">{value}</p>
        <p className={`text-[10px] font-bold mt-1 ${urgent ? 'text-rose-500' : 'text-slate-400'}`}>{subtext}</p>
      </div>
    </div>
  );
};

const QuickActionButton: React.FC<{ label: string, icon: any, color: string, onClick?: () => void }> = ({ label, icon: Icon, color, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full group relative flex items-center justify-between p-4 rounded-2xl border border-slate-100 transition-all hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-1 overflow-hidden`}
  >
    <div className="absolute top-0 right-0 w-24 h-full bg-slate-50 -skew-x-12 translate-x-4 opacity-0 group-hover:opacity-100 transition-all"></div>
    <div className="flex items-center gap-4 relative z-10">
      <div className={`w-10 h-10 ${color} text-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-sm font-black text-slate-700 uppercase tracking-tight">{label}</span>
    </div>
    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all relative z-10" />
  </button>
);

const CheckCircle2 = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
);

export default Dashboard;
