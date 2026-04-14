import { useState } from 'react';
import { Send, Users, ShieldCheck } from 'lucide-react';

export default function Transfer({ onViewChange }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleTransfer = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      setTimeout(() => onViewChange('dashboard'), 2000);
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 fade-in h-full flex flex-col justify-center pt-10 md:pt-20">
      <div className="bg-white/10 backdrop-blur-3xl border border-white/20 p-8 md:p-14 rounded-[40px] shadow-2xl relative overflow-hidden">
        
        {showSuccess ? (
          <div className="text-center py-16 fade-in">
            <div className="w-24 h-24 bg-green-400/20 text-green-400 rounded-[28px] flex items-center justify-center mx-auto mb-8 shadow-inner">
              <ShieldCheck className="w-12 h-12" />
            </div>
            <h2 className="text-4xl font-bold mb-4 tracking-tight">Transfer Sent</h2>
            <p className="text-white/60 text-lg">Your funds have been securely transferred.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-4 mb-12">
              <div className="bg-white text-indigo-900 p-4 rounded-[20px] shadow-lg">
                <Send className="w-8 h-8" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Send Money</h2>
            </div>

            <form onSubmit={handleTransfer} className="space-y-8">
              <div>
                <label className="block text-base font-medium text-white/60 mb-3 tracking-wide uppercase">Recipient</label>
                <div className="relative">
                  <Users className="absolute left-5 top-5 w-6 h-6 text-white/40" />
                  <input type="text" required placeholder="kanishkabansal@gmail.com" className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-16 pr-6 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all text-lg" />
                </div>
              </div>

              <div>
                <label className="block text-base font-medium text-white/60 mb-3 tracking-wide uppercase">Amount</label>
                <div className="relative">
                  <span className="absolute left-5 top-5 text-white/40 font-bold text-2xl">₹</span>
                  <input type="number" required placeholder="0.00" className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-12 pr-6 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all text-4xl md:text-5xl font-bold tracking-tighter" />
                </div>
                <p className="text-sm text-white/50 mt-3 text-right font-medium">Available: ₹42,500.00</p>
              </div>

              <div>
                <label className="block text-base font-medium text-white/60 mb-3 tracking-wide uppercase">Note (Optional)</label>
                <input type="text" placeholder="What's this for?" className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all text-lg" />
              </div>

              <button type="submit" disabled={isProcessing} className="w-full bg-white text-indigo-900 font-bold text-xl py-5 rounded-2xl hover:bg-white/90 transition-all active:scale-95 flex justify-center items-center h-20 shadow-xl mt-8">
                {isProcessing ? <div className="loader mx-auto"></div> : 'Confirm Transfer'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}