
import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Search, 
  UserPlus, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  History,
  TrendingUp,
  X,
  Calendar,
  Package,
  ArrowRight,
  User as UserIcon
} from 'lucide-react';
import { Customer, formatCurrency, SaleRecord } from '../types';

interface CustomersProps {
  customers: Customer[];
  salesHistory: SaleRecord[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
}

const Customers: React.FC<CustomersProps> = ({ customers, salesHistory, setCustomers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomerDetails, setSelectedCustomerDetails] = useState<Customer | null>(null);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  
  // Registration Form State
  const [newPatient, setNewPatient] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });

  const filteredCustomers = useMemo(() => {
    return customers.filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [customers, searchTerm]);

  const getCustomerSales = (customerId: string) => {
    return salesHistory.filter(sale => sale.customerId === customerId);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.name || !newPatient.phone) return;

    const patient: Customer = {
      id: `c${Date.now()}`,
      name: newPatient.name,
      phone: newPatient.phone,
      email: newPatient.email,
      address: newPatient.address,
      prescriptionHistory: [],
      totalSpent: 0
    };

    setCustomers(prev => [...prev, patient]);
    setNewPatient({ name: '', phone: '', email: '', address: '' });
    setShowRegisterModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Ezy Pharma Patient Log</h2>
          <p className="text-slate-500">Registered Indian citizens and regular pharmacy patients</p>
        </div>
        <button 
          onClick={() => setShowRegisterModal(true)}
          className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20"
        >
          <UserPlus className="w-5 h-5" /> Register Patient
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name, phone, or email..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map((c) => (
              <div key={c.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-lg">
                    {c.name.charAt(0)}
                  </div>
                  <button 
                    onClick={() => setSelectedCustomerDetails(c)}
                    className="p-2 text-slate-400 hover:text-indigo-600 bg-white rounded-lg shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                
                <h3 className="text-lg font-bold text-slate-800">{c.name}</h3>
                <p className="text-[10px] text-slate-400 mb-4 flex items-center gap-1 uppercase font-bold tracking-widest">
                  <History className="w-3 h-3" /> Registered Patient
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>+91 {c.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{c.email || 'No email provided'}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-emerald-50 rounded-lg"><TrendingUp className="w-3.5 h-3.5 text-emerald-600" /></div>
                      <div>
                        <p className="text-[9px] font-bold text-slate-400 uppercase">Contribution</p>
                        <p className="text-sm font-bold text-slate-800">{formatCurrency(c.totalSpent)}</p>
                      </div>
                  </div>
                  <button 
                    onClick={() => setSelectedCustomerDetails(c)}
                    className="text-[10px] font-bold text-indigo-600 hover:underline"
                  >
                      Detailed File
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-slate-400">
              <Users className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p className="font-bold">No patients found matching your search.</p>
            </div>
          )}
        </div>
      </div>

      {/* Registration Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-indigo-600 text-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <UserPlus className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black">Register New Patient</h3>
              </div>
              <button 
                onClick={() => setShowRegisterModal(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleRegister} className="p-8 space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Full Name *</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. Rajesh Kumar"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Mobile Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      required
                      type="tel" 
                      placeholder="10-digit number"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                      value={newPatient.phone}
                      onChange={(e) => setNewPatient({...newPatient, phone: e.target.value.replace(/\D/g, '').slice(0, 10)})}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Email (Optional)</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="email" 
                      placeholder="email@example.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                      value={newPatient.email}
                      onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Resident Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <textarea 
                    rows={3}
                    placeholder="Enter complete address..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
                    value={newPatient.address}
                    onChange={(e) => setNewPatient({...newPatient, address: e.target.value})}
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all"
                >
                  Discard
                </button>
                <button 
                  type="submit"
                  className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all"
                >
                  Save Patient Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detailed Customer File Modal */}
      {selectedCustomerDetails && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-indigo-600 text-white">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl font-black">
                  {selectedCustomerDetails.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-black tracking-tight">{selectedCustomerDetails.name}</h3>
                  <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">Patient ID: {selectedCustomerDetails.id}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedCustomerDetails(null)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Left Column: Quick Info */}
              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Personal Details</h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Phone</p>
                        <p className="text-sm font-bold text-slate-700">+91 {selectedCustomerDetails.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-slate-400" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Email</p>
                        <p className="text-sm font-bold text-slate-700 truncate">{selectedCustomerDetails.email || 'N/A'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Address</p>
                        <p className="text-sm font-bold text-slate-700 leading-tight">{selectedCustomerDetails.address || 'N/A'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                   <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-2">Total Contribution</h4>
                   <p className="text-3xl font-black text-emerald-700">{formatCurrency(selectedCustomerDetails.totalSpent)}</p>
                   <p className="text-[10px] text-emerald-600/70 font-bold mt-1 uppercase tracking-tight">Total Orders: {getCustomerSales(selectedCustomerDetails.id).length}</p>
                </div>
              </div>

              {/* Right Column (spanning 2 cols): Purchase History */}
              <div className="md:col-span-2 space-y-4">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Complete Purchase History</h4>
                <div className="space-y-4">
                  {getCustomerSales(selectedCustomerDetails.id).length > 0 ? (
                    getCustomerSales(selectedCustomerDetails.id).map((sale) => (
                      <div key={sale.id} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:border-indigo-200 transition-all">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 rounded-lg">
                              <Calendar className="w-4 h-4 text-slate-500" />
                            </div>
                            <div>
                              <p className="text-xs font-black text-slate-800">{new Date(sale.timestamp).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                              <p className="text-[10px] text-slate-400 font-bold">Transaction ID: {sale.id.slice(-8).toUpperCase()}</p>
                            </div>
                          </div>
                          <span className="text-sm font-black text-indigo-600">{formatCurrency(sale.total)}</span>
                        </div>
                        
                        <div className="space-y-2">
                           {sale.items.map((item, idx) => (
                             <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-slate-50 last:border-0">
                               <div className="flex items-center gap-2">
                                 <Package className="w-3 h-3 text-slate-300" />
                                 <span className="font-bold text-slate-600">{item.name}</span>
                                 <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded font-black text-slate-400">x{item.quantity}</span>
                               </div>
                               <span className="font-bold text-slate-400">{formatCurrency(item.price * item.quantity)}</span>
                             </div>
                           ))}
                        </div>
                        
                        <div className="mt-4 flex justify-end">
                           <button className="text-[10px] font-black text-indigo-600 uppercase flex items-center gap-1 hover:gap-2 transition-all">
                             Download Invoice <ArrowRight className="w-3 h-3" />
                           </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="bg-slate-50 rounded-2xl p-12 text-center">
                      <Package className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                      <p className="text-sm font-bold text-slate-400 tracking-tight">No historical purchases found for this patient.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setSelectedCustomerDetails(null)}
                className="px-8 py-3 bg-slate-900 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all"
              >
                Close File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;
