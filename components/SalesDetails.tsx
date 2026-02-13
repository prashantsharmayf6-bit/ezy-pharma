
import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  Search, 
  Settings, 
  HelpCircle, 
  ChevronDown, 
  Plus, 
  Smartphone, 
  CreditCard, 
  Wallet, 
  Banknote,
  MoreVertical,
  Eye,
  Edit2,
  Printer,
  ChevronLeft,
  ChevronRight,
  User as UserIcon
} from 'lucide-react';
import { SaleRecord, Customer, formatCurrency } from '../types';

interface SalesDetailsProps {
  salesHistory: SaleRecord[];
  customers: Customer[];
  onNewSale: () => void;
}

const SalesDetails: React.FC<SalesDetailsProps> = ({ salesHistory, customers, onNewSale }) => {
  const [timeFilter, setTimeFilter] = useState('This Month');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const filterOptions = ['Today', 'Yesterday', 'This Week', 'This Month'];

  const getCustomerName = (id?: string) => {
    if (!id) return 'Walk-in Patient';
    return customers.find(c => c.id === id)?.name || 'Unknown Patient';
  };

  const getCustomerPhone = (id?: string) => {
    if (!id) return '0000000000';
    return customers.find(c => c.id === id)?.phone || '0000000000';
  };

  // Stats calculation
  const stats = useMemo(() => {
    const total = salesHistory.reduce((sum, s) => sum + s.total, 0);
    const card = salesHistory.filter(s => s.paymentMethod === 'Card').reduce((sum, s) => sum + s.total, 0);
    const upi = salesHistory.filter(s => s.paymentMethod === 'UPI').reduce((sum, s) => sum + s.total, 0);
    const credit = salesHistory.filter(s => s.paymentMethod === 'Credit' || s.paymentMethod === 'Insurance').reduce((sum, s) => sum + s.total, 0);
    const others = salesHistory.filter(s => s.paymentMethod === 'Cash' || s.paymentMethod === 'Others').reduce((sum, s) => sum + s.total, 0);
    
    return { total, card, upi, credit, others, count: salesHistory.length };
  }, [salesHistory]);

  const filteredSales = useMemo(() => {
    return salesHistory.filter(s => {
      const name = getCustomerName(s.customerId).toLowerCase();
      const phone = getCustomerPhone(s.customerId);
      const invId = s.id.toLowerCase();
      const query = searchTerm.toLowerCase();
      return name.includes(query) || phone.includes(query) || invId.includes(query);
    });
  }, [salesHistory, searchTerm, customers]);

  return (
    <div className="space-y-4">
      {/* Header Row */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <button 
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-all"
            >
              {timeFilter} <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
            {showFilterDropdown && (
              <div className="absolute top-full left-0 mt-1 w-32 bg-white border border-slate-200 rounded-lg shadow-xl z-50 overflow-hidden">
                {filterOptions.map(opt => (
                  <button 
                    key={opt}
                    onClick={() => { setTimeFilter(opt); setShowFilterDropdown(false); }}
                    className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 border-b border-slate-100 last:border-0"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="p-2 bg-slate-50 border border-slate-200 rounded-lg text-indigo-600">
            <Calendar className="w-4 h-4" />
          </button>
          
          <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
          
          <div className="flex flex-col">
            <span className="text-lg font-black text-slate-800 tracking-tighter">₹ {stats.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Entries {stats.count}</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
           <SummaryItem label="Card" amount={stats.card} icon={CreditCard} color="bg-rose-500" />
           <SummaryItem label="UPI" amount={stats.upi} icon={Smartphone} color="bg-sky-500" />
           <SummaryItem label="Credit" amount={stats.credit} icon={Wallet} color="bg-amber-500" />
           <SummaryItem label="Others" amount={stats.others} icon={MoreVertical} color="bg-slate-800" />
           
           <div className="flex items-center gap-3">
              <div className="bg-lime-100 px-3 py-1 rounded-lg border border-lime-200">
                 <p className="text-[9px] font-black text-lime-600 uppercase">Avg sales/day</p>
                 <p className="text-xs font-black text-slate-800">₹ {(stats.total / (stats.count || 1)).toFixed(0)}</p>
              </div>
              <div className="bg-lime-100 px-3 py-1 rounded-lg border border-lime-200">
                 <p className="text-[9px] font-black text-lime-600 uppercase">Avg entries/day</p>
                 <p className="text-xs font-black text-slate-800">{Math.ceil(stats.count / 30)}</p>
              </div>
           </div>
        </div>

        <div className="flex items-center gap-4">
           <button className="text-[11px] font-bold text-indigo-600 underline">Module Settings</button>
           <button 
             onClick={onNewSale}
             className="bg-indigo-900 text-white px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest shadow-lg hover:bg-slate-800 transition-all"
           >
             New Sale Entry (N)
           </button>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
           <div className="flex gap-2">
             <button className="px-4 py-1.5 bg-indigo-600 text-white rounded-lg text-[11px] font-bold">Completed entries</button>
             <button className="px-4 py-1.5 bg-sky-50 text-sky-600 rounded-lg text-[11px] font-bold">Pending entries</button>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search Entries Alt+S" 
                  className="w-64 bg-slate-50 border border-slate-200 rounded-lg py-1.5 pl-10 pr-4 text-[11px] font-bold outline-none focus:ring-1 focus:ring-indigo-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400">
                <span>1-50 of {stats.count}</span>
                <div className="flex border border-slate-200 rounded-lg overflow-hidden">
                  <button className="p-1 hover:bg-slate-100 border-r border-slate-200"><ChevronLeft className="w-3 h-3" /></button>
                  <button className="p-1 hover:bg-slate-100"><ChevronRight className="w-3 h-3" /></button>
                </div>
              </div>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
              <tr>
                <th className="px-6 py-3">Inv. No.</th>
                <th className="px-6 py-3">Inv. Date</th>
                <th className="px-6 py-3">Bill Type</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Mobile</th>
                <th className="px-6 py-3">Inv. Amt.</th>
                <th className="px-6 py-3">Added By</th>
                <th className="px-6 py-3">Added on</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-3 font-bold text-slate-700">{sale.id.slice(-8).toUpperCase()}</td>
                  <td className="px-6 py-3 text-slate-600">{new Date(sale.timestamp).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-0.5 rounded font-black text-[9px] uppercase tracking-tighter ${
                      sale.paymentMethod === 'UPI' ? 'bg-sky-50 text-sky-600' : 
                      sale.paymentMethod === 'Card' ? 'bg-rose-50 text-rose-600' : 
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {sale.paymentMethod}
                    </span>
                  </td>
                  <td className="px-6 py-3 font-bold text-slate-700 uppercase">{getCustomerName(sale.customerId)}</td>
                  <td className="px-6 py-3 text-slate-500">{getCustomerPhone(sale.customerId)}</td>
                  <td className="px-6 py-3 font-black text-slate-800">₹ {sale.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-1">
                      <span className="text-slate-500">admin@dhondi</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-slate-400 font-medium">
                    {new Date(sale.timestamp).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })} {new Date(sale.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center justify-center gap-3">
                      <button className="text-emerald-500 hover:scale-110 transition-transform"><Smartphone className="w-4 h-4" /></button>
                      <button className="text-slate-400 hover:text-indigo-600"><Printer className="w-4 h-4" /></button>
                      <button className="text-slate-400 hover:text-indigo-600"><Eye className="w-4 h-4" /></button>
                      <button className="text-slate-400 hover:text-indigo-600"><Edit2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredSales.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-20 text-center text-slate-400 italic">No sale records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const SummaryItem: React.FC<{ label: string, amount: number, icon: any, color: string }> = ({ label, amount, icon: Icon, color }) => (
  <div className="flex items-center gap-3">
    <div className={`p-2 rounded-full ${color} text-white shadow-lg shadow-black/5`}>
      <Icon className="w-3.5 h-3.5" />
    </div>
    <div className="flex flex-col">
       <span className="text-[10px] font-bold text-slate-400 uppercase leading-none">{label}</span>
       <span className="text-xs font-black text-slate-800 leading-tight">₹ {amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
    </div>
  </div>
);

export default SalesDetails;
