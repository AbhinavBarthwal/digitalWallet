import { BarChart3, TrendingUp, ShoppingBag, Coffee, Zap } from 'lucide-react';

export default function Analytics() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 fade-in pt-4 md:pt-8">
      
      <header className="bg-white/5 backdrop-blur-2xl border border-white/10 p-6 md:p-10 rounded-[40px]">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Expense Analytics</h1>
        <p className="text-white/60 mt-2 text-lg">Your spending habits this month</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <div className="bg-white/5 backdrop-blur-3xl border border-white/20 p-8 md:p-12 rounded-[40px] flex flex-col min-h-[400px]">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-semibold text-2xl tracking-tight">Spending by Category</h3>
            <div className="bg-white/10 p-3 rounded-2xl">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
          </div>
          
          <div className="flex-1 space-y-8 justify-center flex flex-col">
            <CategoryBar icon={<ShoppingBag />} label="Shopping" amount="₹5,200" percentage="45%" color="bg-purple-500" />
            <CategoryBar icon={<Coffee />} label="Food & Dining" amount="₹3,150" percentage="30%" color="bg-orange-400" />
            <CategoryBar icon={<Zap />} label="Utilities" amount="₹1,800" percentage="15%" color="bg-blue-400" />
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-3xl border border-white/20 p-8 md:p-12 rounded-[40px] flex flex-col justify-between">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-semibold text-2xl tracking-tight">Monthly Summary</h3>
            <div className="bg-white/10 p-3 rounded-2xl">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white/5 p-6 rounded-[24px] flex flex-col sm:flex-row justify-between sm:items-center border border-white/10 gap-2">
              <span className="text-white/60 font-medium text-lg uppercase tracking-wide">Total Incoming</span>
              <span className="text-green-400 font-bold text-2xl tracking-tight">+₹25,000.00</span>
            </div>
            
            <div className="bg-white/5 p-6 rounded-[24px] flex flex-col sm:flex-row justify-between sm:items-center border border-white/10 gap-2">
              <span className="text-white/60 font-medium text-lg uppercase tracking-wide">Total Outgoing</span>
              <span className="text-white font-bold text-2xl tracking-tight">-₹12,450.00</span>
            </div>
            
            <div className="bg-white/10 p-6 md:p-8 rounded-[24px] flex flex-col sm:flex-row justify-between sm:items-center border border-white/20 mt-8 shadow-xl gap-2">
              <span className="text-white font-semibold text-xl uppercase tracking-widest">Net Savings</span>
              <span className="text-blue-300 font-bold text-4xl tracking-tighter">₹12,550.00</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function CategoryBar({ icon, label, amount, percentage, color }) {
  return (
    <div className="group">
      <div className="flex justify-between items-end mb-3">
        <div className="flex items-center gap-3 font-medium">
          <div className="text-white/60 bg-white/5 p-2 rounded-xl group-hover:text-white transition-colors">
            {icon}
          </div>
          <span className="text-lg">{label}</span>
        </div>
        <span className="font-bold text-xl tracking-tight">{amount}</span>
      </div>
      <div className="w-full bg-white/5 rounded-full h-4 overflow-hidden border border-white/10">
        <div className={`${color} h-4 rounded-full transition-all duration-1000 ease-out`} style={{ width: percentage }}></div>
      </div>
    </div>
  );
}