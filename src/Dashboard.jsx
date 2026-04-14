import { ArrowUpRight, ArrowDownRight, Activity, ChevronRight } from 'lucide-react';

export default function Dashboard({ onViewChange, onViewTx }) {
  const recentTransactions = [
    { id: 'TXN-982374A', title: 'Freelance Payment', category: 'Income', date: 'Today, 2:30 PM', amount: '+₹15,000.00', type: 'credit', status: 'Completed', sender: 'Upwork Global Inc.', receiver: 'Abhinav Barthwal' },
    { id: 'TXN-874592B', title: 'Spotify Premium', category: 'Entertainment', date: 'Yesterday, 10:00 AM', amount: '-₹119.00', type: 'debit', status: 'Completed', sender: 'Abhinav Barthwal', receiver: 'Spotify AB' },
    { id: 'TXN-102938C', title: 'Tanishka Saxena', category: 'Peer Transfer', date: 'Mar 12, 8:45 PM', amount: '-₹850.00', type: 'debit', status: 'Completed', sender: 'Abhinav Barthwal', receiver: 'tanishkasaxena13@gmail.com' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 fade-in">
      
      <header className="flex justify-between items-center bg-white/5 backdrop-blur-2xl border border-white/10 p-6 md:p-8 rounded-[32px]">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Overview</h1>
          <p className="text-white/60 mt-2 text-lg">Welcome back, Abhinav</p>
        </div>
        <div className="w-16 h-16 rounded-[20px] bg-white/10 flex items-center justify-center overflow-hidden border border-white/20 shadow-inner">
          <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Abhinav&backgroundColor=transparent" alt="Profile" className="w-full h-full object-cover scale-110" />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="bg-white/10 backdrop-blur-3xl border border-white/20 col-span-1 lg:col-span-2 p-8 md:p-12 rounded-[40px] relative overflow-hidden flex flex-col justify-between min-h-[300px] shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Activity className="w-6 h-6 text-green-300" />
              <p className="text-white/70 font-medium text-lg tracking-wide uppercase">Available Balance</p>
            </div>
            <h2 className="text-6xl md:text-7xl font-bold tracking-tighter">₹42,500<span className="text-4xl text-white/40">.00</span></h2>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-12 relative z-10 w-full md:w-2/3">
            <button onClick={() => onViewChange('addFunds')} className="flex-1 bg-white text-indigo-900 font-bold text-lg py-5 px-6 rounded-2xl hover:bg-white/90 transition-all active:scale-95 flex items-center justify-center gap-2 shadow-xl">
              Add Funds
            </button>
            <button onClick={() => onViewChange('transfer')} className="flex-1 bg-white/10 backdrop-blur-xl border border-white/20 font-bold text-lg py-5 px-6 rounded-2xl hover:bg-white/20 transition-all active:scale-95 flex items-center justify-center gap-2">
              <ArrowUpRight className="w-6 h-6" /> Send
            </button>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-8 md:p-10 rounded-[40px] flex flex-col justify-between">
          <div>
            <h3 className="font-medium text-white/60 text-lg mb-3 tracking-wide uppercase">Monthly Outflow</h3>
            <div className="text-5xl font-bold tracking-tight mb-4">₹12,450</div>
            <div className="flex items-center text-base text-green-300 bg-green-400/10 w-fit px-4 py-2 rounded-xl font-medium">
              <ArrowDownRight className="w-5 h-5 mr-2" /> 14% vs last month
            </div>
          </div>
          <button onClick={() => onViewChange('analytics')} className="mt-10 w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all text-base font-semibold">
            View Analytics
          </button>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-6 md:p-10 rounded-[40px]">
        <div className="flex justify-between items-center mb-8">
          <h3 className="font-semibold text-2xl tracking-tight">Recent Transactions</h3>
          <button onClick={() => onViewChange('history')} className="text-base text-white/50 hover:text-white font-medium flex items-center transition-colors">
            View All <ChevronRight className="w-5 h-5 ml-1" />
          </button>
        </div>
        <div className="space-y-4">
          {recentTransactions.map(tx => (
            <TransactionItem key={tx.id} tx={tx} onClick={() => onViewTx(tx)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TransactionItem({ tx, onClick }) {
  const isCredit = tx.type === 'credit';
  return (
    <div onClick={onClick} className="flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 rounded-[24px] transition-all cursor-pointer group">
      <div className="flex items-center gap-5">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isCredit ? 'bg-green-400/10 text-green-400' : 'bg-white/10 text-white/80'}`}>
           {isCredit ? <ArrowDownRight className="w-7 h-7" /> : <ArrowUpRight className="w-7 h-7" />}
        </div>
        <div>
          <p className="font-semibold text-xl tracking-tight">{tx.title}</p>
          <p className="text-base text-white/50 mt-1">{tx.date}</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className={`font-bold text-xl tracking-tight ${isCredit ? 'text-green-400' : 'text-white'}`}>
          {tx.amount}
        </div>
        <ChevronRight className="w-6 h-6 text-white/20 group-hover:text-white/80 transition-colors hidden md:block" />
      </div>
    </div>
  );
}