import React, { useState } from 'react';
import { 
  FileText, 
  Calculator, 
  BookOpen, 
  TrendingUp, 
  GraduationCap, 
  BarChart3,
  Menu,
  X,
  Building,
  Shield,
  Users
} from 'lucide-react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import LandingPage from './pages/LandingPage';
import Module1 from './pages/Module1';
import Module2 from './pages/Module2';
import Module3 from './pages/Module3';
import Module4 from './pages/Module4';
import Module5 from './pages/Module5';
import Module6 from './pages/Module6';

function App() {
  const [currentModule, setCurrentModule] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const modules = [
    { id: 'home', title: 'Home', icon: Building },
    { id: 'module1', title: 'Contract Initiation & Approval', icon: FileText },
    { id: 'module2', title: 'Lease Calculation Engine', icon: Calculator },
    { id: 'module3', title: 'Disclosures & Journal Entries', icon: BookOpen },
    { id: 'module4', title: 'IFRS 16 Methodology', icon: Shield },
    { id: 'module5', title: '360° Dashboard', icon: BarChart3 },
    { id: 'module6', title: 'Learn IFRS 16', icon: GraduationCap },
  ];

  const renderCurrentModule = () => {
    switch (currentModule) {
      case 'home':
        return <LandingPage onNavigate={setCurrentModule} />;
      case 'module1':
        return <Module1 />;
      case 'module2':
        return <Module2 />;
      case 'module3':
        return <Module3 />;
      case 'module4':
        return <Module4 />;
      case 'module5':
        return <Module5 />;
      case 'module6':
        return <Module6 />;
      default:
        return <LandingPage onNavigate={setCurrentModule} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:pt-16">
          <Navigation 
            modules={modules}
            currentModule={currentModule}
            onNavigate={setCurrentModule}
          />
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden fixed top-4 left-4 z-50">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="bg-blue-600 text-white p-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="fixed left-0 top-0 h-full w-64 bg-white pt-16">
              <Navigation 
                modules={modules}
                currentModule={currentModule}
                onNavigate={(module) => {
                  setCurrentModule(module);
                  setIsMobileMenuOpen(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 lg:pl-64 pt-16">
          <main className="p-6">
            {renderCurrentModule()}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;