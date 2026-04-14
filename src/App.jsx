import { useState } from 'react';
import { Wallet, LayoutDashboard, Send, PieChart, LogOut, PlusCircle, History, Menu, X } from 'lucide-react';
import Login from './Login';
import Dashboard from './Dashboard';
import Transfer from './Transfer';
import Analytics from './Analytics';
import AddFunds from './AddFunds';
import TransactionHistory from './TransactionHistory';
import TransactionDetail from './TransactionDetail';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  
  // New state to control the mobile side drawer
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      setIsLoading(false);
      setCurrentView('dashboard');
    }, 1200);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('dashboard');
    setIsMobileMenuOpen(false);
  };

  const handleViewTransaction = (tx) => {
    setSelectedTransaction(tx);
    setCurrentView('txDetail');
  };

  const navigateTo = (view) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false); // Close drawer on mobile when a link is clicked
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} isLoading={isLoading} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard onViewChange={navigateTo} onViewTx={handleViewTransaction} />;
      case 'transfer': return <Transfer onViewChange={navigateTo} />;
      case 'analytics': return <Analytics />;
      case 'addFunds': return <AddFunds onViewChange={navigateTo} />;
      case 'history': return <TransactionHistory onViewChange={navigateTo} onViewTx={handleViewTransaction} />;
      case 'txDetail': return <TransactionDetail tx={selectedTransaction} onViewChange={navigateTo} />;
      default: return <Dashboard onViewChange={navigateTo} onViewTx={handleViewTransaction} />;
    }
  };

  return (
    <div className="min-h-dvh flex flex-col md:flex-row p-0 md:p-8 gap-8 fade-in relative">
      
      {/* MOBILE HEADER (Only visible on phones) */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-20 backdrop-blur-lg border-b border-white/10 z-40 flex justify-between items-center px-6">
        <div className="flex items-center gap-3">
          <div className="bg-white text-indigo-900 p-2 rounded-xl shadow-lg">
            <Wallet className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">MyWallet</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          className="p-2.5 bg-white/10 border border-white/20 rounded-xl text-white hover:bg-white/20 transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* MOBILE OVERLAY (Darkens background when drawer is open) */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 transition-opacity"
        />
      )}

      {/* NAVIGATION BAR (Sliding Drawer on Mobile / Fixed Sidebar on Desktop) */}
      <nav className={`fixed inset-y-0 left-0 z-50 w-[80vw] sm:w-[60vw] md:w-24 lg:w-72  backdrop-blur-2xl md:bg-white/5  border-r md:border-r-0 md:border border-white/10 md:rounded-3xl flex flex-col justify-start items-start p-8 md:p-6 shadow-2xl transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        
        {/* Desktop Logo */}
        <div className="hidden md:flex items-center gap-4 mb-12 w-full px-2 mt-4">
          <div className="bg-white text-indigo-900 p-2.5 rounded-2xl shadow-lg">
            <Wallet className="w-7 h-7" />
          </div>
          <span className="text-2xl font-bold tracking-tight">PaySpace</span>
        </div>

        <div className="md:hidden flex items-center gap-4 mb-12 w-full mt-4">
          
        </div>
        
        {/* Navigation Links */}
        <div className="flex flex-col w-full gap-4 md:gap-4 justify-start">
          <NavItem icon={<LayoutDashboard />} label="Overview" active={currentView === 'dashboard'} onClick={() => navigateTo('dashboard')} />
          <NavItem icon={<Send />} label="Transfer" active={currentView === 'transfer'} onClick={() => navigateTo('transfer')} />
          <NavItem icon={<PlusCircle />} label="Top Up" active={currentView === 'addFunds'} onClick={() => navigateTo('addFunds')} />
          <NavItem icon={<History />} label="History" active={currentView === 'history'} onClick={() => navigateTo('history')} />
          <NavItem icon={<PieChart />} label="Analytics" active={currentView === 'analytics'} onClick={() => navigateTo('analytics')} />
        </div>
        
        {/* Logout Button */}
        <div className="flex w-full mt-auto pt-8">
          <button onClick={handleLogout} className="flex items-center gap-4 md:p-4 py-4 px-2 w-full rounded-2xl transition-all duration-300 hover:bg-red-500/10 text-red-400 hover:text-red-300">
            <LogOut className="w-8 h-8 md:w-6 md:h-6" />
            <span className="font-bold text-2xl md:font-medium md:text-lg block lg:block">Logout</span>
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto w-full px-4 md:px-0 pt-28 md:pt-0 pb-12 md:pb-0 main-safe-area md:main-safe-area-none">
        {renderView()}
      </main>
    </div>
  );
}

// Updated NavItem to handle the massive mobile fonts
function NavItem({ icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-row items-center gap-4 md:gap-4 py-0 px-2 md:p-4 w-full rounded-2xl transition-all duration-300 ${active ? 'md:bg-white/10 text-white shadow-xl scale-105 md:scale-100' : 'text-white/50 hover:text-white/90 hover:bg-white/5'}`}
    >
      <div className={`p-3 md:p-2 rounded-xl transition-all ${active ? 'bg-white text-indigo-900 shadow-md' : 'bg-transparent'}`}>
        {/* Make icons slightly larger on mobile */}
        <div className="scale-125 md:scale-100">
          {icon}
        </div>
      </div>
      {/* HUGE fonts on mobile, normal fonts on desktop */}
      <span className={`text-xl md:text-base font-medium md:font-medium block md:hidden lg:block ${active ? 'text-white' : 'text-white'}`}>
        {label}
      </span>
    </button>
  );
}