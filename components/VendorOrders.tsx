
import React, { useState } from 'react';
import { VendorOrder } from '../types';

interface VendorOrdersProps {
  orders: VendorOrder[];
  setOrders: React.Dispatch<React.SetStateAction<VendorOrder[]>>;
}

const VendorOrders: React.FC<VendorOrdersProps> = ({ orders, setOrders }) => {
  const [materialType, setMaterialType] = useState('');
  const [qty, setQty] = useState('');

  const handleBook = () => {
    if (!materialType || !qty) return alert('Fill order details');
    const newOrder: VendorOrder = {
      id: `ORD-${Date.now().toString().slice(-4)}`,
      materialType,
      quantity: +qty,
      status: 'Pending',
      vendorName: 'Global Steel Co.' // Default for demo
    };
    setOrders([newOrder, ...orders]);
    setMaterialType('');
    setQty('');
  };

  const markDelivered = (id: string) => {
    setOrders(prev => prev.map(o => o.id === id ? {...o, status: 'Delivered'} : o));
  };

  return (
    <div className="space-y-8">
      <div className="flex gap-4 p-4 bg-slate-50 rounded-lg border">
        <div className="flex-1">
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Material Type</label>
          <select 
            className="w-full border rounded-lg p-2"
            value={materialType}
            onChange={e => setMaterialType(e.target.value)}
          >
            <option value="">Select Category</option>
            <option>Copper Plate</option>
            <option>Iron Pipe</option>
            <option>Steel Plate</option>
            <option>Aluminum Pipe</option>
          </select>
        </div>
        <div className="w-48">
          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Quantity</label>
          <input 
            type="number"
            className="w-full border rounded-lg p-2"
            value={qty}
            onChange={e => setQty(e.target.value)}
          />
        </div>
        <div className="flex items-end">
          <button 
            onClick={handleBook}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-2 rounded-lg font-bold"
          >
            Place Order
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-4 font-semibold text-slate-500 text-xs uppercase">Order ID</th>
              <th className="py-4 font-semibold text-slate-500 text-xs uppercase">Material</th>
              <th className="py-4 font-semibold text-slate-500 text-xs uppercase">Qty</th>
              <th className="py-4 font-semibold text-slate-500 text-xs uppercase">Status</th>
              <th className="py-4 font-semibold text-slate-500 text-xs uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b last:border-0 hover:bg-slate-50">
                <td className="py-4 font-mono text-sm">{o.id}</td>
                <td className="py-4 font-medium">{o.materialType}</td>
                <td className="py-4">{o.quantity} units</td>
                <td className="py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${o.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {o.status}
                  </span>
                </td>
                <td className="py-4 text-right">
                  {o.status === 'Pending' && (
                    <button 
                      onClick={() => markDelivered(o.id)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
                    >
                      Mark Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="py-12 text-center text-slate-400 italic">No orders found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VendorOrders;
