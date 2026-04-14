import { ArrowUpRight, ArrowDownRight, Search, Filter, ChevronRight } from 'lucide-react';

export default function TransactionHistory({ onViewChange, onViewTx }) {
  const allTransactions = [
    { id: 'TXN-982374A', title: 'Freelance Payment', category: 'Income', date: 'Today, 2:30 PM', amount: '+₹15,000.00', type: 'credit', status: 'Completed', sender: 'Upwork Global Inc.', receiver: 'Abhinav Barthwal' },
    { id: 'TXN-874592B', title: 'Spotify Premium', category: 'Entertainment', date: 'Yesterday, 10:00 AM', amount: '-₹119.00', type: 'debit', status: 'Completed', sender: 'Abhinav Barthwal', receiver: 'Spotify AB' },
    { id: 'TXN-102938C', title: 'Tanishka Saxena', category: 'Peer Transfer', date: 'Mar 12, 8:45 PM', amount: '-₹850.00', type: 'debit', status: 'Completed', sender: 'Abhinav Barthwal', receiver: 'tanishkasaxena13@gmail.com' },
    { id: 'TXN-456123D', title: 'Amazon Web Services', category: 'Cloud Hosting', date: 'Mar 10, 1:15 PM', amount: '-₹1,200.00', type: 'debit', status: 'Completed', sender: 'Abhinav Barthwal', receiver: 'AWS India' },
    { id: 'TXN-778899E', title: 'Added Funds via UPI', category: 'Top Up', date: 'Mar 08, 9:00 AM', amount: '+₹5,000.00', type: 'credit', status: 'Completed', sender: 'HDFC Bank ****1234', receiver: 'Wallet' },
    { id: 'TXN-334455F', title: 'Starbucks', category: 'Food & Dining', date: 'Mar 07, 4:20 PM', amount: '-₹450.00', type: 'debit', status: 'Completed', sender: 'Abhinav Barthwal', receiver: 'Starbucks CP' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 fade-in pt-4 md:pt-8">
      
      <header className="bg-white/5 backdrop-blur-2xl border border-white/10 p-6 md:p-8 rounded-[40px] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Transaction History</h1>
          <p className="text-white/60 mt-2 text-lg">All your incoming and outgoing funds</p>
        </div>
        
        <div className="flex gap-4">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-4 top-4 w-5 h-5 text-white/40" />
            <input type="text" placeholder="Search..." className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-white/30 transition-all" />
          </div>
          <button className="bg-white/10 border border-white/20 p-3.5 rounded-2xl hover:bg-white/20 transition-all flex items-center justify-center">
            <Filter className="w-5 h-5 text-white" />
          </button>
        </div>
      </header>

      <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-4 md:p-8 rounded-[40px]">
        <div className="space-y-2">
          {allTransactions.map(tx => (
            <div key={tx.id} onClick={() => onViewTx(tx)} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 md:p-6 hover:bg-white/10 border border-transparent hover:border-white/10 rounded-[28px] transition-all cursor-pointer group gap-4 sm:gap-0">
              
              <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center shrink-0 ${tx.type === 'credit' ? 'bg-green-400/10 text-green-400' : 'bg-white/10 text-white/80'}`}>
                   {tx.type === 'credit' ? <ArrowDownRight className="w-7 h-7" /> : <ArrowUpRight className="w-7 h-7" />}
                </div>
                <div>
                  <p className="font-bold text-xl tracking-tight mb-1">{tx.title}</p>
                  <p className="text-sm md:text-base text-white/50 font-medium">
                    {tx.date} <span className="mx-2 text-white/20">•</span> 
                    <span className="bg-white/5 px-2 py-1 rounded-md text-white/70">{tx.category}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto pl-19 sm:pl-0 gap-6">
                <div className={`font-bold text-2xl tracking-tighter ${tx.type === 'credit' ? 'text-green-400' : 'text-white'}`}>
                  {tx.amount}
                </div>
                <ChevronRight className="w-6 h-6 text-white/20 group-hover:text-white/80 transition-colors hidden sm:block" />
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}