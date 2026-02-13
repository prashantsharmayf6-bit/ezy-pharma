
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Plus, 
  Minus, 
  Trash2, 
  Search, 
  Banknote,
  ShieldCheck,
  X,
  Smartphone,
  Calendar,
  Barcode,
  ShoppingCart,
  Printer,
  CheckCircle2,
  CreditCard,
  Wallet,
  Tag,
  Store,
  Truck,
  Download,
  ArrowRight,
  User as UserIcon,
  ChevronDown,
  AlertCircle
} from 'lucide-react';
import { Product, CartItem, Customer, formatCurrency, Batch, AppSettings } from '../types';

interface POSProps {
  inventory: Product[];
  customers: Customer[];
  onCheckout: (cart: CartItem[], total: number, customer?: Customer) => void;
  settings: AppSettings;
}

const POS: React.FC<POSProps> = ({ inventory, customers, onCheckout, settings }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [barcodeInput, setBarcodeInput] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [discountPercent, setDiscountPercent] = useState(0);
  
  const [customerSearch, setCustomerSearch] = useState('');
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'Cash' | 'Card' | 'UPI' | 'Insurance'>('Cash');
  const [couponCode, setCouponCode] = useState('');
  const [deliveryType, setDeliveryType] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [transactionNote, setTransactionNote] = useState('');
  
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastOrderDetails, setLastOrderDetails] = useState<any>(null);

  const barcodeRef = useRef<HTMLInputElement>(null);
  const customerDropdownRef = useRef<HTMLDivElement>(null);

  const invoiceNo = useMemo(() => `INV-${Math.floor(100000 + Math.random() * 900000)}`, []);
  const todayDate = new Date().toLocaleDateString('en-IN');

  const matchedCustomers = useMemo(() => {
    if (!customerSearch) return [];
    return customers.filter(c => 
      c.name.toLowerCase().includes(customerSearch.toLowerCase()) || 
      c.phone.includes(customerSearch)
    );
  }, [customers, customerSearch]);

  const filteredProducts = useMemo(() => {
    return inventory.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.barcode.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [inventory, searchTerm]);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gst = subtotal * 0.12; 
  const discountAmount = subtotal * (discountPercent / 100);
  const total = subtotal + gst - discountAmount;
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product, batch: Batch) => {
    if (batch.stock <= 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedBatch === batch.batchNumber);
      if (existing) {
        if (existing.quantity >= batch.stock) return prev;
        return prev.map(item => (item.id === product.id && item.selectedBatch === batch.batchNumber) ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1, selectedBatch: batch.batchNumber }];
    });
  };

  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const product = inventory.find(p => p.barcode.toLowerCase() === barcodeInput.toLowerCase());
    if (product) {
      const availableBatch = product.batches.find(b => b.stock > 0);
      if (availableBatch) {
        addToCart(product, availableBatch);
        setBarcodeInput('');
      }
    }
  };

  const updateQuantity = (id: string, batchNum: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedBatch === batchNum) {
        const product = inventory.find(p => p.id === id);
        const batch = product?.batches.find(b => b.batchNumber === batchNum);
        const maxStock = batch?.stock || 0;
        const newQty = Math.min(maxStock, Math.max(1, item.quantity + delta));
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleProceedPayment = () => {
    if (!selectedCustomer) return;
    const orderData = {
      invoiceId: invoiceNo,
      items: [...cart],
      total: total,
      method: selectedPaymentMethod,
      customer: selectedCustomer.name,
      date: new Date().toLocaleString('en-IN')
    };
    
    onCheckout(cart, total, selectedCustomer);
    setLastOrderDetails(orderData);
    setShowPaymentModal(false);
    setShowSuccess(true);
  };

  const handleDone = () => {
    setCart([]);
    setCustomerSearch('');
    setSelectedCustomer(null);
    setDiscountPercent(0);
    setShowSuccess(false);
    setLastOrderDetails(null);
    setSelectedPaymentMethod('Cash');
    setTransactionNote('');
  };

  const handlePrint = () => {
    window.print();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (customerDropdownRef.current && !customerDropdownRef.current.contains(event.target as Node)) {
        setShowCustomerDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Header with Barcode and Patient Selection */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        <form onSubmit={handleBarcodeSubmit} className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase">Scan:</span>
          <div className="relative flex-1">
            <Barcode className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              ref={barcodeRef}
              type="text" 
              placeholder="Barcode Input" 
              className="w-full bg-slate-50 border border-slate-200 rounded py-1.5 pl-8 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
            />
          </div>
        </form>

        <div className="flex items-center gap-2 relative" ref={customerDropdownRef}>
          <span className="text-xs font-bold text-slate-500">Patient:</span>
          <div className="relative flex-1">
            <input 
              type="text" 
              className={`w-full border rounded py-1.5 pl-8 pr-8 text-sm outline-none transition-all ${selectedCustomer ? 'bg-indigo-50 border-indigo-200 text-indigo-700 font-bold' : 'bg-white border-slate-200'}`}
              placeholder="Search Name / Mobile"
              value={selectedCustomer ? selectedCustomer.name : customerSearch}
              onChange={(e) => {
                setCustomerSearch(e.target.value);
                setSelectedCustomer(null);
                setShowCustomerDropdown(true);
              }}
              onFocus={() => setShowCustomerDropdown(true)}
            />
            <UserIcon className={`absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 ${selectedCustomer ? 'text-indigo-500' : 'text-slate-400'}`} />
            {selectedCustomer && (
              <button onClick={() => setSelectedCustomer(null)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-indigo-400 hover:text-indigo-600">
                <X className="w-3 h-3" />
              </button>
            )}
            {!selectedCustomer && (
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            )}

            {showCustomerDropdown && matchedCustomers.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-xl z-50 max-h-60 overflow-y-auto">
                {matchedCustomers.map(c => (
                  <button 
                    key={c.id} 
                    onClick={() => {
                      setSelectedCustomer(c);
                      setShowCustomerDropdown(false);
                    }}
                    className="w-full text-left p-3 hover:bg-slate-50 border-b border-slate-100 last:border-0 flex items-center justify-between group"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-800">{c.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{c.phone}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 justify-end col-span-1 md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">ID:</span>
            <span className="text-xs font-black text-slate-800">{invoiceNo}</span>
          </div>
          <div className="w-[1px] h-4 bg-slate-200 mx-2"></div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-slate-400" />
            <span className="text-xs text-slate-600">{todayDate}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-4 overflow-hidden">
        {/* Cart Area */}
        <div className="flex-[3] flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left">
              <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
                <tr className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <th className="px-4 py-3">Medicine Description</th>
                  <th className="px-4 py-3">Batch</th>
                  <th className="px-4 py-3 text-center">Qty</th>
                  <th className="px-4 py-3 text-right">MRP (₹)</th>
                  <th className="px-4 py-3 text-right">Total (₹)</th>
                  <th className="px-4 py-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cart.map((item) => (
                  <tr key={`${item.id}-${item.selectedBatch}`} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="text-sm font-bold text-slate-800">{item.name}</p>
                      <p className="text-[10px] text-slate-400">{item.category}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[10px] font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-600">{item.selectedBatch}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button onClick={() => updateQuantity(item.id, item.selectedBatch, -1)} className="p-1 hover:text-indigo-600 text-slate-400"><Minus className="w-3 h-3" /></button>
                        <span className="w-8 text-center text-xs font-black text-indigo-600">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.selectedBatch, 1)} className="p-1 hover:text-indigo-600 text-slate-400"><Plus className="w-3 h-3" /></button>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right text-sm">{item.price.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right text-sm font-black text-slate-800">{(item.price * item.quantity).toFixed(2)}</td>
                    <td className="px-4 py-3 text-center">
                      <button onClick={() => setCart(c => c.filter(x => !(x.id === item.id && x.selectedBatch === item.selectedBatch)))} className="p-1.5 text-slate-300 hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {cart.length === 0 && (
              <div className="py-24 text-center opacity-10">
                <ShoppingCart className="w-16 h-16 mx-auto mb-4" />
                <p className="text-xl font-black uppercase tracking-tighter">Terminal Waiting for Items</p>
              </div>
            )}
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-200">
             <div className="flex justify-between items-end">
                <div className="space-y-4">
                   <div className="flex gap-4">
                      <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Total Items</p>
                        <p className="text-lg font-black text-slate-800">{cart.length}</p>
                      </div>
                      <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Total Units</p>
                        <p className="text-lg font-black text-slate-800">{totalQty}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black text-slate-400 uppercase">Discount (%)</span>
                      <input 
                        type="number" 
                        className="w-16 border border-slate-200 rounded-lg px-2 py-1.5 text-sm font-black text-center focus:ring-1 focus:ring-indigo-500 outline-none"
                        value={discountPercent}
                        onChange={(e) => setDiscountPercent(Number(e.target.value))}
                      />
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-xs font-bold text-slate-400 uppercase mb-1">Net Payable Amount</p>
                   <p className="text-4xl font-black text-indigo-600 tracking-tighter">₹{total.toFixed(2)}</p>
                </div>
             </div>
          </div>
        </div>

        {/* Product Grid / Sidebar */}
        <div className="flex-[2] flex flex-col bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
          <div className="p-4 bg-white border-b border-slate-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search Medicine..." 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 pl-10 text-sm outline-none focus:ring-1 focus:ring-indigo-500" 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 gap-3 custom-scrollbar">
            {filteredProducts.map(p => (
              <div key={p.id} className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-400 transition-all group">
                <h4 className="text-[10px] font-black uppercase text-slate-800 h-8 mb-2 overflow-hidden leading-tight">{p.name}</h4>
                <div className="space-y-1">
                  {p.batches.map(b => (
                    <button 
                      key={b.batchNumber} 
                      disabled={b.stock <= 0}
                      onClick={() => addToCart(p, b)} 
                      className="w-full flex justify-between items-center text-[9px] hover:bg-indigo-50 p-1.5 rounded-lg border border-transparent hover:border-indigo-100 transition-all disabled:opacity-30 group/batch"
                    >
                       <span className="text-slate-400 font-bold">B: {b.batchNumber}</span>
                       <span className="text-indigo-600 font-black">₹{p.price}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-white border-t border-slate-200">
            {!selectedCustomer && (
              <div className="flex items-center gap-2 mb-3 p-2 bg-amber-50 text-amber-700 rounded-lg border border-amber-100">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span className="text-[10px] font-bold">Please select a patient to continue.</span>
              </div>
            )}
            <button 
              disabled={cart.length === 0 || !selectedCustomer}
              onClick={() => setShowPaymentModal(true)}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black text-xs shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-3 uppercase tracking-widest"
            >
              <ShieldCheck className="w-5 h-5" /> Proceed to Pay
            </button>
          </div>
        </div>
      </div>

      {/* Redesigned Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden animate-in zoom-in duration-200 flex flex-col max-h-[90vh]">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
              <h3 className="text-lg font-black text-slate-800 tracking-tighter">Payment Terminal</h3>
              <button onClick={() => setShowPaymentModal(false)} className="p-1 hover:bg-slate-100 rounded-lg text-slate-400"><X className="w-5 h-5" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col md:flex-row gap-10">
               {/* Left Side: Payment Grid */}
               <div className="flex-1">
                  <div className="mb-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Select Payment Mode</h4>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { id: 'Cash', label: 'Cash', icon: Banknote },
                        { id: 'Card', label: 'Card', icon: CreditCard },
                        { id: 'UPI', label: 'UPI / PhonePe', icon: Smartphone },
                        { id: 'POS', label: 'POS Machine', icon: CreditCard },
                        { id: 'Insurance', label: 'Insurance', icon: ShieldCheck },
                        { id: 'Credit', label: 'Wallet/Credit', icon: Wallet },
                      ].map((method) => (
                        <button 
                          key={method.id}
                          onClick={() => setSelectedPaymentMethod(method.id as any)}
                          className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all ${selectedPaymentMethod === method.id ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-2 ring-indigo-600 ring-opacity-10' : 'border-slate-100 hover:border-indigo-200 bg-white'}`}
                        >
                          <method.icon className={`w-8 h-8 mb-3 ${selectedPaymentMethod === method.id ? 'text-indigo-600' : 'text-slate-400'}`} />
                          <span className={`text-[10px] font-black uppercase tracking-widest ${selectedPaymentMethod === method.id ? 'text-indigo-700' : 'text-slate-500'}`}>{method.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Fulfillment Mode</h4>
                    <div className="flex gap-4">
                      <button onClick={() => setDeliveryType('Pickup')} className={`flex-1 py-4 px-6 rounded-2xl border-2 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${deliveryType === 'Pickup' ? 'bg-slate-900 border-slate-900 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-400'}`}>
                         <Store className="w-5 h-5" /> Store Pickup
                      </button>
                      <button onClick={() => setDeliveryType('Delivery')} className={`flex-1 py-4 px-6 rounded-2xl border-2 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${deliveryType === 'Delivery' ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-400'}`}>
                         <Truck className="w-5 h-5" /> Home Delivery
                      </button>
                    </div>
                  </div>
               </div>

               {/* Right Side: Order Summary */}
               <div className="w-full md:w-80 flex flex-col gap-6">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-6">
                    <div className="flex justify-between items-center">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Net Payable</span>
                       <span className="text-2xl font-black text-slate-800">₹{total.toFixed(2)}</span>
                    </div>

                    <div className="flex gap-2">
                       <input 
                         type="text" 
                         placeholder="Coupon Code" 
                         className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold outline-none focus:ring-1 focus:ring-indigo-500" 
                         value={couponCode} 
                         onChange={(e) => setCouponCode(e.target.value)} 
                       />
                       <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-colors">Apply</button>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-200">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment Summary</p>
                       <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-500">{selectedPaymentMethod}</span>
                          <span className="font-black text-slate-800">₹{total.toFixed(2)}</span>
                       </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 space-y-2">
                       <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-400">Total Amount</span>
                          <span className="font-black text-slate-800">₹{total.toFixed(2)}</span>
                       </div>
                       <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-400">Balance Due</span>
                          <span className="font-black text-emerald-600">₹0.00</span>
                       </div>
                    </div>
                  </div>

                  <button 
                    onClick={handleProceedPayment}
                    className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3"
                  >
                    Confirm & Finish <ArrowRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Success & Print State */}
      {showSuccess && lastOrderDetails && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/80 backdrop-blur-md p-4">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden animate-in zoom-in duration-300 shadow-2xl border-4 border-indigo-600">
            <div className="p-8 text-center bg-indigo-50 border-b border-indigo-100">
               <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full mb-4">
                 <CheckCircle2 className="w-10 h-10" />
               </div>
               <h3 className="text-xl font-black text-slate-800 mb-1 uppercase tracking-tighter">Sale Successful</h3>
               <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{settings.appName}</p>
               <p className="text-slate-400 text-[8px] max-w-[200px] mx-auto truncate font-medium">{settings.storeAddress}</p>
               <p className="text-slate-500 text-[10px] font-bold mt-2">{lastOrderDetails.invoiceId} • {lastOrderDetails.date}</p>
            </div>
            
            <div className="p-8 space-y-6">
               <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                     <span className="text-[10px] font-black text-slate-400 uppercase">Patient</span>
                     <span className="text-sm font-black text-slate-800">{lastOrderDetails.customer}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-50">
                     <span className="text-[10px] font-black text-slate-400 uppercase">Method</span>
                     <span className="text-sm font-black text-indigo-600">{lastOrderDetails.method}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                     <span className="text-sm font-black text-slate-800 uppercase tracking-tighter">Amount Paid</span>
                     <span className="text-2xl font-black text-emerald-600">₹{lastOrderDetails.total.toFixed(2)}</span>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={handlePrint}
                    className="py-4 border-2 border-slate-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-600 hover:border-indigo-200 transition-all flex items-center justify-center gap-2"
                  >
                    <Printer className="w-4 h-4" /> Print Bill
                  </button>
                  <button 
                    onClick={handlePrint} 
                    className="py-4 border-2 border-slate-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-600 hover:border-indigo-200 transition-all flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" /> Download PDF
                  </button>
               </div>

               <button 
                 onClick={handleDone}
                 className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20"
               >
                 Next Patient
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper component for success icon
const CheckCircle2 = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
);

export default POS;