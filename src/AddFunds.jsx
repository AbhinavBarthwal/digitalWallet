import { useState } from 'react';
import { CreditCard, Landmark, CheckCircle2 } from 'lucide-react';

export default function AddFunds({ onViewChange }) {
  const [amount, setAmount] = useState('1000');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleAddFunds = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onViewChange('dashboard');
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 fade-in h-full flex flex-col justify-center pt-8 md:pt-16">
      <div className="bg-white/10 backdrop-blur-3xl border border-white/20 p-8 md:p-14 rounded-[40px] shadow-2xl">
        
        <div className="flex items-center gap-4 mb-12">
          <div className="bg-white text-indigo-900 p-4 rounded-[20px] shadow-lg">
            <Landmark className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Top Up Wallet</h2>
        </div>

        <div className="mb-12">
          <label className="block text-base font-medium text-white/60 mb-4 tracking-wide uppercase">Select Amount</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {['500', '1000', '2000', '5000', '10000'].map(val => (
              <button 
                key={val}
                onClick={() => setAmount(val)}
                className={`py-4 md:py-5 rounded-2xl font-bold text-xl transition-all border ${amount === val ? 'bg-white text-indigo-900 border-white shadow-xl scale-105' : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'}`}
              >
                ₹{val}
              </button>
            ))}
          </div>
          <div className="relative mt-4">
            <span className="absolute left-6 top-5 text-white/40 font-bold text-2xl">₹</span>
            <input 
              type="number" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              placeholder="Custom Amount"
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white focus:outline-none focus:ring-2 focus:ring-white/30 text-2xl font-bold h-full transition-all"
            />
          </div>
        </div>

        <div className="space-y-4 mb-12">
          <label className="block text-base font-medium text-white/60 mb-4 tracking-wide uppercase">Payment Method</label>
          
          <div className="flex items-center justify-between p-6 bg-green-400/10 border border-green-400/30 rounded-[24px] cursor-pointer shadow-inner">
            <div className="flex items-center gap-4">
              <div className="bg-green-400/20 p-3 rounded-xl">
                <Landmark className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <span className="font-bold text-lg block">HDFC Bank</span>
                <span className="text-white/60 text-sm font-medium">**** 1234</span>
              </div>
            </div>
            <CheckCircle2 className="w-7 h-7 text-green-400" />
          </div>
          
          <div className="flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-[24px] hover:bg-white/10 cursor-pointer transition-all">
            <div className="bg-white/10 p-3 rounded-xl">
              <CreditCard className="w-6 h-6 text-white/70" />
            </div>
            <span className="font-semibold text-lg text-white/80">Add New Card or UPI</span>
          </div>
        </div>

        <button onClick={handleAddFunds} disabled={isProcessing} className="w-full bg-white text-indigo-900 font-bold text-xl py-5 rounded-2xl hover:bg-white/90 transition-all active:scale-95 flex justify-center items-center h-20 shadow-xl">
          {isProcessing ? <div className="loader mx-auto"></div> : `Pay ₹${amount || '0'}`}
        </button>
      </div>
    </div>
  );
}