
import React, { useState, useEffect } from 'react';
import { User, UserRole, Material, VendorOrder, VendorAccount } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import StockTracking from './components/StockTracking';
import CreateEmployee from './components/CreateEmployee';
import CreateVendor from './components/CreateVendor';
import VendorOrders from './components/VendorOrders';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'stock' | 'employees' | 'vendorAccounts' | 'vendorOrders'>('dashboard');
  
  // Mock Data Initialization
  const [materials, setMaterials] = useState<Material[]>([
    { id: 'M-101', name: 'Stainless Plate X', category: 'Plate', raw: 150, process: 20, finished: 10, length: 2400, height: 10, width: 1200 },
    { id: 'M-102', name: 'Galvanized Pipe A', category: 'Pipe', raw: 45, process: 30, finished: 85, diameter: 50, length: 6000 },
  ]);
  const [orders, setOrders] = useState<VendorOrder[]>([]);
  const [vendors, setVendors] = useState<VendorAccount[]>([]);
  const [employees, setEmployees] = useState<User[]>([]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (user.role === UserRole.ADMIN) {
      setActiveTab('employees');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        role={currentUser.role} 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onLogout={handleLogout} 
        username={currentUser.username}
      />
      
      <main className="flex-1 p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 capitalize">
            {activeTab.replace(/([A-Z])/g, ' $1').trim()}
          </h1>
          <p className="text-slate-500">Welcome back, {currentUser.username} ({currentUser.role})</p>
        </header>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          {activeTab === 'dashboard' && (
            <Dashboard materials={materials} orders={orders} />
          )}
          {activeTab === 'stock' && (
            <StockTracking 
              role={currentUser.role} 
              materials={materials} 
              setMaterials={setMaterials} 
            />
          )}
          {activeTab === 'employees' && currentUser.role === UserRole.ADMIN && (
            <CreateEmployee employees={employees} setEmployees={setEmployees} />
          )}
          {activeTab === 'vendorAccounts' && currentUser.role === UserRole.ADMIN && (
            <CreateVendor vendors={vendors} setVendors={setVendors} />
          )}
          {activeTab === 'vendorOrders' && (currentUser.role === UserRole.ADMIN || currentUser.role === UserRole.MANAGER) && (
            <VendorOrders orders={orders} setOrders={setOrders} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
