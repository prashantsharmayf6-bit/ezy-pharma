
import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  BarChart3,
  Settings,
  LogOut,
  FileText
} from 'lucide-react';
import { View, AppSettings } from '../types';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
  settings: AppSettings;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, settings }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'pos', icon: ShoppingCart, label: 'POS Terminal' },
    { id: 'sales_report', icon: FileText, label: 'Sale Summary' },
    { id: 'inventory', icon: Package, label: 'Inventory' },
    { id: 'customers', icon: Users, label: 'Customers' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  ];

  const appNameParts = settings.appName.split(' ');
  const firstPart = appNameParts[0];
  const rest = appNameParts.slice(1).join(' ');

  return (
    <aside className="w-20 md:w-64 bg-slate-900 text-white flex flex-col border-r border-slate-800 transition-all duration-300 z-40">
      <div className="h-16 flex items-center justify-center md:justify-start md:px-6 border-b border-slate-800">
        <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center mr-0 md:mr-3 overflow-hidden">
          {settings.logoUrl ? (
            <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" />
          ) : (
            <Package className="w-5 h-5 text-white" />
          )}
        </div>
        <span className="hidden md:block font-bold text-lg tracking-tight">
          {firstPart}<span className="text-indigo-400">{rest}</span>
        </span>
      </div>

      <nav className="flex-1 py-6">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setView(item.id as View)}
                className={`w-full flex items-center justify-center md:justify-start gap-4 p-3 rounded-xl transition-all ${
                  currentView === item.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="hidden md:block font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-3 mt-auto space-y-1">
        <button 
          onClick={() => setView('settings')}
          className={`w-full flex items-center justify-center md:justify-start gap-4 p-3 rounded-xl transition-all ${
            currentView === 'settings' 
              ? 'bg-indigo-600 text-white shadow-lg' 
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="hidden md:block font-medium">Settings</span>
        </button>
        <button className="w-full flex items-center justify-center md:justify-start gap-4 p-3 rounded-xl text-slate-400 hover:text-white hover:bg-red-500/20 hover:text-red-400 transition-all">
          <LogOut className="w-5 h-5" />
          <span className="hidden md:block font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
