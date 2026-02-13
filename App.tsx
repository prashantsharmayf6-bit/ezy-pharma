
import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  AlertTriangle
} from 'lucide-react';
import { INITIAL_PRODUCTS, INITIAL_CUSTOMERS } from './data/mockData';
import { Product, Customer, CartItem, SaleRecord, View, AppSettings, User } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import POS from './components/POS';
import Inventory from './components/Inventory';
import Customers from './components/Customers';
import SalesDetails from './components/SalesDetails';
import SettingsView from './components/Settings';

const INITIAL_SETTINGS: AppSettings = {
  appName: 'Ezy Pharma',
  logoUrl: '',
  storeAddress: 'Sector 14, Gurugram, Haryana - 122001',
  gstNumber: '06AAAAA0000A1Z5'
};

const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Dr. Sharma', email: 'sharma@ezypharma.com', role: 'Admin', lastActive: '2 mins ago' },
  { id: 'u2', name: 'Rahul Dev', email: 'rahul@ezypharma.com', role: 'Staff', lastActive: '1 hour ago' }
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [inventory, setInventory] = useState<Product[]>(INITIAL_PRODUCTS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [salesHistory, setSalesHistory] = useState<SaleRecord[]>([]);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);

  // Monitor stock levels across all batches
  useEffect(() => {
    const alerts: string[] = [];
    inventory.forEach(p => {
      const totalStock = p.batches.reduce((sum, b) => sum + b.stock, 0);
      if (totalStock <= p.minStock) {
        alerts.push(`Low Stock: ${p.name} (Total: ${totalStock})`);
      }
      p.batches.forEach(b => {
        const expDate = new Date(b.expiryDate);
        const today = new Date();
        const threeMonthsFromNow = new Date();
        threeMonthsFromNow.setMonth(today.getMonth() + 3);
        
        if (expDate < today) {
          alerts.push(`EXPIRED: ${p.name} Batch ${b.batchNumber}`);
        } else if (expDate < threeMonthsFromNow) {
          alerts.push(`Expiring Soon: ${p.name} Batch ${b.batchNumber}`);
        }
      });
    });
    setNotifications(alerts.slice(0, 10));
  }, [inventory]);

  const handleCheckout = (cart: CartItem[], total: number, selectedCustomer?: Customer) => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const gst = subtotal * 0.12;
    const discount = Math.max(0, (subtotal + gst) - total);

    const newSale: SaleRecord = {
      id: `INV-${Date.now()}`,
      timestamp: new Date(),
      customerId: selectedCustomer?.id,
      items: cart,
      subtotal,
      gst,
      discount,
      total,
      paymentMethod: 'Cash'
    };

    setInventory(prev => prev.map(p => {
      const cartItemsForProduct = cart.filter(ci => ci.id === p.id);
      if (cartItemsForProduct.length > 0) {
        const updatedBatches = p.batches.map(b => {
          const cartItem = cartItemsForProduct.find(ci => ci.selectedBatch === b.batchNumber);
          if (cartItem) {
            return { ...b, stock: b.stock - cartItem.quantity };
          }
          return b;
        });
        return { ...p, batches: updatedBatches };
      }
      return p;
    }));

    if (selectedCustomer) {
      setCustomers(prev => prev.map(c => 
        c.id === selectedCustomer.id 
          ? { 
              ...c, 
              totalSpent: c.totalSpent + total, 
              prescriptionHistory: [...new Set([...c.prescriptionHistory, ...cart.map(i => i.name)])] 
            }
          : c
      ));
    }

    setSalesHistory(prev => [newSale, ...prev]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setInventory(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const addProduct = (product: Product) => {
    setInventory(prev => [...prev, product]);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentView={currentView} setView={setCurrentView} settings={settings} />
      
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4 flex-1">
            <h1 className="text-xl font-bold text-slate-800 capitalize">
              {currentView === 'pos' ? 'POS Terminal' : 
               currentView === 'sales_report' ? 'Retail Sale Details' : 
               currentView.replace('_', ' ')}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <button className="p-2 rounded-full hover:bg-slate-100 relative group">
                <Bell className="w-5 h-5 text-slate-600" />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                )}
                <div className="hidden group-hover:block absolute right-0 mt-2 w-72 bg-white shadow-xl border border-slate-200 rounded-xl p-3 z-50">
                   <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Pharmacy Alerts</h4>
                   {notifications.length === 0 ? (
                     <p className="text-sm text-slate-400">No new notifications</p>
                   ) : (
                     <ul className="space-y-2 max-h-60 overflow-y-auto">
                       {notifications.map((n, i) => (
                         <li key={i} className={`text-[10px] p-2 rounded-lg flex items-center gap-2 ${n.includes('EXPIRED') ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'}`}>
                           <AlertTriangle className="w-3 h-3 flex-shrink-0" />
                           {n}
                         </li>
                       ))}
                     </ul>
                   )}
                </div>
              </button>
            </div>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <button className="flex items-center gap-2 pl-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-xs">
                {users[0].name.split(' ').map(n => n[0]).join('')}
              </div>
              <span className="text-sm font-medium text-slate-700 hidden sm:inline">{users[0].name}</span>
            </button>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-4 md:p-8">
          {currentView === 'dashboard' && (
            <Dashboard 
              inventory={inventory} 
              salesHistory={salesHistory} 
              customers={customers}
              settings={settings}
              setView={setCurrentView}
            />
          )}
          {currentView === 'pos' && (
            <POS 
              inventory={inventory} 
              customers={customers}
              onCheckout={handleCheckout}
              settings={settings}
            />
          )}
          {currentView === 'inventory' && (
            <Inventory 
              products={inventory} 
              onUpdateProduct={updateProduct} 
              onAddProduct={addProduct}
              setProducts={setInventory}
            />
          )}
          {currentView === 'customers' && (
            <Customers 
              customers={customers} 
              salesHistory={salesHistory} 
              setCustomers={setCustomers} 
            />
          )}
          {currentView === 'sales_report' && (
            <SalesDetails 
              salesHistory={salesHistory} 
              customers={customers}
              onNewSale={() => setCurrentView('pos')}
            />
          )}
          {currentView === 'settings' && (
            <SettingsView 
              settings={settings}
              setSettings={setSettings}
              users={users}
              setUsers={setUsers}
            />
          )}
          {currentView === 'analytics' && (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center h-full text-center">
              <AlertTriangle className="w-16 h-16 text-slate-300 mb-4" />
              <h2 className="text-2xl font-bold text-slate-800">Advanced Analytics</h2>
              <p className="text-slate-500 mt-2 max-w-md">Detailed profit analysis and demographic reports are available in the Pro version.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default App;
