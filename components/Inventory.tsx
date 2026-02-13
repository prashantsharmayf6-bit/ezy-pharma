
import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  AlertTriangle,
  X,
  FileSpreadsheet,
  FileText,
  Upload,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Product, Batch, formatCurrency } from '../types';

interface InventoryProps {
  products: Product[];
  onUpdateProduct: (product: Product) => void;
  onAddProduct: (product: Product) => void;
  setProducts: (products: Product[]) => void;
}

const Inventory: React.FC<InventoryProps> = ({ products, onUpdateProduct, onAddProduct, setProducts }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.barcode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBulkImport = (type: 'Excel' | 'PDF') => {
    // Simulated bulk import logic
    alert(`Mocking ${type} processing. In a production app, we would parse the file content here.`);
    setShowBulkModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Ezy Pharma Inventory</h2>
          <p className="text-slate-500">Manage medicine batches, stock levels, and bulk updates</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowBulkModal(true)}
            className="bg-slate-800 text-white px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-700 transition-all"
          >
            <Upload className="w-4 h-4" /> Bulk Update
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20"
          >
            <Plus className="w-5 h-5" /> Add Medicine
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by medicine name or barcode..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                <th className="px-6 py-4 w-10"></th>
                <th className="px-6 py-4">Medicine Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Total Stock</th>
                <th className="px-6 py-4">MRP (INR)</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((p) => {
                const totalStock = p.batches.reduce((sum, b) => sum + b.stock, 0);
                const isExpanded = expandedId === p.id;
                
                return (
                  <React.Fragment key={p.id}>
                    <tr className="hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : p.id)}>
                      <td className="px-6 py-4">
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">{p.name.charAt(0)}</div>
                          <div>
                            <p className="text-sm font-bold text-slate-700">{p.name}</p>
                            <p className="text-[10px] text-slate-400">SKU: {p.barcode}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold uppercase">{p.category}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold ${totalStock <= p.minStock ? 'text-red-500' : 'text-slate-700'}`}>{totalStock} {p.unit}</span>
                          {totalStock <= p.minStock && <AlertTriangle className="w-3 h-3 text-red-500" />}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-700">{formatCurrency(p.price)}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 text-slate-400 hover:text-indigo-600"><Edit2 className="w-4 h-4" /></button>
                        <button className="p-2 text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr className="bg-slate-50/50">
                        <td colSpan={6} className="px-12 py-4">
                          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-inner">
                            <table className="w-full text-left text-xs">
                              <thead>
                                <tr className="bg-slate-50 border-b border-slate-100">
                                  <th className="px-4 py-2 font-bold text-slate-500 uppercase">Batch #</th>
                                  <th className="px-4 py-2 font-bold text-slate-500 uppercase">Expiry</th>
                                  <th className="px-4 py-2 font-bold text-slate-500 uppercase">Stock</th>
                                  <th className="px-4 py-2 font-bold text-slate-500 uppercase">Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-50">
                                {p.batches.map(batch => {
                                  const exp = new Date(batch.expiryDate);
                                  const today = new Date();
                                  const isExpired = exp < today;
                                  return (
                                    <tr key={batch.batchNumber}>
                                      <td className="px-4 py-3 font-medium text-slate-700">{batch.batchNumber}</td>
                                      <td className="px-4 py-3 text-slate-500">{batch.expiryDate}</td>
                                      <td className="px-4 py-3 font-bold">{batch.stock}</td>
                                      <td className="px-4 py-3">
                                        {isExpired ? 
                                          <span className="text-red-600 font-bold">EXPIRED</span> : 
                                          <span className="text-emerald-600 font-bold">HEALTHY</span>
                                        }
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bulk Update Modal */}
      {showBulkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-indigo-600 text-white">
              <h3 className="text-lg font-bold">Bulk Inventory Update</h3>
              <button onClick={() => setShowBulkModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-8">
               <p className="text-sm text-slate-500 mb-6 text-center">Update your entire pharmacy catalog at once. Upload your distributor's Excel or PDF invoice.</p>
               <div className="grid grid-cols-1 gap-4">
                  <button 
                    onClick={() => handleBulkImport('Excel')}
                    className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <FileSpreadsheet className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-800">Upload Excel (.xlsx, .csv)</p>
                      <p className="text-xs text-slate-500 tracking-tight">Support for generic distributor formats</p>
                    </div>
                  </button>
                  <button 
                    onClick={() => handleBulkImport('PDF')}
                    className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-red-500 hover:bg-red-50 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-800">Upload PDF Invoice</p>
                      <p className="text-xs text-slate-500 tracking-tight">Smart extraction for batch and price details</p>
                    </div>
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Medicine Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800">New Medicine Entry</h3>
              <button onClick={() => setShowAddModal(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-8 space-y-4">
               <div className="space-y-1">
                 <label className="text-[10px] font-bold text-slate-500 uppercase">Medicine Name</label>
                 <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Enter medicine name" />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Category</label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 outline-none">
                      <option>Antibiotics</option>
                      <option>Ayurvedic</option>
                      <option>Generics</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">MRP (INR)</label>
                    <input type="number" className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 outline-none" placeholder="0.00" />
                  </div>
               </div>
               <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                  <p className="text-[10px] font-bold text-indigo-500 uppercase mb-3">Initial Batch Details</p>
                  <div className="grid grid-cols-3 gap-3">
                    <input type="text" placeholder="Batch No" className="bg-white border-slate-200 rounded py-1 px-2 text-xs outline-none" />
                    <input type="text" placeholder="YYYY-MM-DD" className="bg-white border-slate-200 rounded py-1 px-2 text-xs outline-none" />
                    <input type="number" placeholder="Qty" className="bg-white border-slate-200 rounded py-1 px-2 text-xs outline-none" />
                  </div>
               </div>
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
               <button onClick={() => setShowAddModal(false)} className="px-6 py-2 text-slate-600 font-bold">Cancel</button>
               <button onClick={() => setShowAddModal(false)} className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl shadow-lg">Save Record</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
