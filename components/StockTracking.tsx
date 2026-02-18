
import React, { useState } from 'react';
import { Material, MaterialCategory, UserRole, PlateMaterial, PipeMaterial } from '../types';

interface StockTrackingProps {
  role: UserRole;
  materials: Material[];
  setMaterials: React.Dispatch<React.SetStateAction<Material[]>>;
}

const StockTracking: React.FC<StockTrackingProps> = ({ role, materials, setMaterials }) => {
  const [showModal, setShowModal] = useState(false);
  const [isDeleteMode, setIsDeleteMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  
  // New Material State
  const [newMat, setNewMat] = useState<Partial<Material>>({
    category: 'Plate',
    raw: 0,
    process: 0,
    finished: 0
  });

  const isStockManager = role === UserRole.STOCK_MANAGER;
  const canAdd = role === UserRole.STOCK_MANAGER || role === UserRole.MANAGER;

  const handleAdd = () => {
    if (!newMat.id || !newMat.name) return alert('Please fill basic info');
    
    const finalMat = { ...newMat } as Material;
    setMaterials(prev => [...prev, finalMat]);
    setShowModal(false);
    setNewMat({ category: 'Plate', raw: 0, process: 0, finished: 0 });
  };

  const toggleDelete = () => {
    if (isDeleteMode) {
      setMaterials(prev => prev.filter(m => !selectedIds.has(m.id)));
      setSelectedIds(new Set());
    }
    setIsDeleteMode(!isDeleteMode);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">Inventory Catalog</h2>
        <div className="flex gap-2">
          {canAdd && (
            <button 
              onClick={() => setShowModal(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Add Material
            </button>
          )}
          {isStockManager && (
            <button 
              onClick={toggleDelete}
              className={`${isDeleteMode ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-200 hover:bg-slate-300 text-slate-700'} px-4 py-2 rounded-lg text-sm font-medium transition-colors text-white`}
            >
              {isDeleteMode ? 'Confirm Delete' : 'Delete Material'}
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200">
              {isDeleteMode && <th className="py-4 px-2">Select</th>}
              <th className="py-4 px-2 text-slate-500 font-semibold uppercase text-xs tracking-wider">ID</th>
              <th className="py-4 px-2 text-slate-500 font-semibold uppercase text-xs tracking-wider">Name</th>
              <th className="py-4 px-2 text-slate-500 font-semibold uppercase text-xs tracking-wider">Type</th>
              <th className="py-4 px-2 text-slate-500 font-semibold uppercase text-xs tracking-wider">Raw</th>
              <th className="py-4 px-2 text-slate-500 font-semibold uppercase text-xs tracking-wider">In Process</th>
              <th className="py-4 px-2 text-slate-500 font-semibold uppercase text-xs tracking-wider">Finished</th>
              <th className="py-4 px-2 text-slate-500 font-semibold uppercase text-xs tracking-wider">Dimensions/Units</th>
            </tr>
          </thead>
          <tbody>
            {materials.map((m) => (
              <tr key={m.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                {isDeleteMode && (
                  <td className="py-4 px-2">
                    <input 
                      type="checkbox" 
                      onChange={(e) => {
                        const newSet = new Set(selectedIds);
                        if (e.target.checked) newSet.add(m.id);
                        else newSet.delete(m.id);
                        setSelectedIds(newSet);
                      }}
                    />
                  </td>
                )}
                <td className="py-4 px-2 font-mono text-sm text-slate-600">{m.id}</td>
                <td className="py-4 px-2 font-medium text-slate-900">{m.name}</td>
                <td className="py-4 px-2">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${m.category === 'Plate' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                    {m.category}
                  </span>
                </td>
                <td className="py-4 px-2 text-slate-700">{m.raw}</td>
                <td className="py-4 px-2 text-slate-700">{m.process}</td>
                <td className="py-4 px-2 text-slate-700 font-semibold">{m.finished}</td>
                <td className="py-4 px-2 text-slate-500 text-sm">
                  {m.category === 'Plate' ? (
                    <span>{m.length}L x {m.width}W x {m.height}H mm</span>
                  ) : (
                    <span>Ø{m.diameter} x {m.length}L mm</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-slate-50 p-6 border-b border-slate-200">
              <h3 className="text-xl font-bold text-slate-800">Add New Material</h3>
            </div>
            <div className="p-8 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">ID</label>
                  <input 
                    className="w-full border rounded-lg p-2" 
                    placeholder="e.g. M-105"
                    value={newMat.id || ''}
                    onChange={(e) => setNewMat({...newMat, id: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Type</label>
                  <select 
                    className="w-full border rounded-lg p-2"
                    value={newMat.category}
                    onChange={(e) => setNewMat({...newMat, category: e.target.value as MaterialCategory})}
                  >
                    <option value="Plate">Plate</option>
                    <option value="Pipe">Pipe</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Name</label>
                <input 
                  className="w-full border rounded-lg p-2" 
                  placeholder="Material Description"
                  value={newMat.name || ''}
                  onChange={(e) => setNewMat({...newMat, name: e.target.value})}
                />
              </div>

              {newMat.category === 'Plate' ? (
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Length</label>
                    <input type="number" className="w-full border rounded-lg p-2" value={(newMat as PlateMaterial).length || 0} onChange={(e) => setNewMat({...newMat, length: +e.target.value} as any)} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Width</label>
                    <input type="number" className="w-full border rounded-lg p-2" value={(newMat as PlateMaterial).width || 0} onChange={(e) => setNewMat({...newMat, width: +e.target.value} as any)} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Height</label>
                    <input type="number" className="w-full border rounded-lg p-2" value={(newMat as PlateMaterial).height || 0} onChange={(e) => setNewMat({...newMat, height: +e.target.value} as any)} />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Diameter</label>
                    <input type="number" className="w-full border rounded-lg p-2" value={(newMat as PipeMaterial).diameter || 0} onChange={(e) => setNewMat({...newMat, diameter: +e.target.value} as any)} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Length</label>
                    <input type="number" className="w-full border rounded-lg p-2" value={(newMat as PipeMaterial).length || 0} onChange={(e) => setNewMat({...newMat, length: +e.target.value} as any)} />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Raw</label>
                  <input type="number" className="w-full border rounded-lg p-2" value={newMat.raw} onChange={(e) => setNewMat({...newMat, raw: +e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Process</label>
                  <input type="number" className="w-full border rounded-lg p-2" value={newMat.process} onChange={(e) => setNewMat({...newMat, process: +e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Finished</label>
                  <input type="number" className="w-full border rounded-lg p-2" value={newMat.finished} onChange={(e) => setNewMat({...newMat, finished: +e.target.value})} />
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button 
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-600 rounded-lg hover:bg-slate-50 font-medium"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleAdd}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium shadow-md"
                >
                  Add Material
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockTracking;
