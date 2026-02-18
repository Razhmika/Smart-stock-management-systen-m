
import React from 'react';
import { UserRole } from '../types';
import { ICONS } from '../constants';

interface SidebarProps {
  role: UserRole;
  activeTab: string;
  onTabChange: (tab: any) => void;
  onLogout: () => void;
  username: string;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, onTabChange, onLogout, username }) => {
  const isAdmin = role === UserRole.ADMIN;
  const isManagerOrAdmin = role === UserRole.ADMIN || role === UserRole.MANAGER;

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <span className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-sm font-black">SMS</span>
          STOCK SYSTEM
        </h2>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        <button 
          onClick={() => onTabChange('dashboard')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
        >
          {ICONS.Inventory}
          <span>Dashboard</span>
        </button>

        <button 
          onClick={() => onTabChange('stock')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'stock' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          <span>Stock Tracking</span>
        </button>

        {isAdmin && (
          <>
            <button 
              onClick={() => onTabChange('employees')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'employees' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              {ICONS.Users}
              <span>Create Employee</span>
            </button>
            <button 
              onClick={() => onTabChange('vendorAccounts')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'vendorAccounts' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
            >
              {ICONS.Truck}
              <span>Create Vendor</span>
            </button>
          </>
        )}

        {isManagerOrAdmin && (
          <button 
            onClick={() => onTabChange('vendorOrders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'vendorOrders' ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>Vendor Orders</span>
          </button>
        )}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-indigo-400">
            {username.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-white truncate">{username}</p>
            <p className="text-xs text-slate-500 truncate">{role}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-900/20 hover:text-red-400 transition-colors"
        >
          {ICONS.Logout}
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
