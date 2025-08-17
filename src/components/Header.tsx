import React from 'react';
import { Shield, TrendingUp } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-slate-200 z-30 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">IFRS 16 Leases Solutions</h1>
              <p className="text-sm text-slate-600">Professional Lease Accounting Platform</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-emerald-600">
              <TrendingUp size={20} />
              <span className="font-semibold">Compliant & Accurate</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;