import { ArrowLeft, CheckCircle2, Copy, Download, Share } from 'lucide-react';

export default function TransactionDetail({ tx, onViewChange }) {
  if (!tx) {
    onViewChange('dashboard');
    return null;
  }

  const isCredit = tx.type === 'credit';

  return (
    <div className="max-w-3xl mx-auto space-y-8 fade-in h-full flex flex-col justify-center pt-8 md:pt-16">
      
      <button onClick={() => onViewChange('history')} className="flex items-center gap-3 text-white/50 hover:text-white transition-colors w-fit text-lg font-medium bg-white/5 px-4 py-2 rounded-xl">
        <ArrowLeft className="w-6 h-6" /> Back
      </button>

      <div className="bg-white/10 backdrop-blur-3xl border border-white/20 p-8 md:p-14 rounded-[40px] shadow-2xl relative overflow-hidden">
        
        <div className="text-center border-b border-white/10 pb-12 mb-10">
          <div className="w-20 h-20 bg-green-400/20 text-green-400 rounded-[24px] flex items-center justify-center mx-auto mb-6 shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-4">{tx.amount}</h2>
          <p className="text-white/60 font-medium text-xl uppercase tracking-widest">Payment {tx.status}</p>
        </div>

        <div className="space-y-8">
          <DetailRow label="Transaction ID" value={tx.id} copyable />
          <DetailRow label="Date & Time" value={tx.date} />
          <DetailRow label="Category" value={tx.category} />
          
          <div className="h-px w-full bg-white/10 my-8"></div>
          
          <DetailRow label={isCredit ? "From" : "Paid To"} value={isCredit ? tx.sender : tx.receiver} highlight />
          <DetailRow label={isCredit ? "Received By" : "Paid From"} value={isCredit ? tx.receiver : tx.sender} />
          
          <div className="h-px w-full bg-white/10 my-8"></div>
          
          <DetailRow label="Amount" value={tx.amount.replace('+', '').replace('-', '')} />
          <DetailRow label="Network Fee" value="₹0.00" />
          
          <div className="flex justify-between items-center mt-6 pt-6 border-t border-white/20">
            <span className="text-white/60 font-medium text-lg uppercase tracking-wider">Total</span>
            <span className="font-bold text-3xl">{tx.amount.replace('+', '').replace('-', '')}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 mt-16">
          <button className="flex-1 bg-white/10 border border-white/20 py-5 px-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-white/20 transition-all font-semibold text-lg">
            <Download className="w-6 h-6" /> Save Receipt
          </button>
          <button className="flex-1 bg-white/10 border border-white/20 py-5 px-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-white/20 transition-all font-semibold text-lg">
            <Share className="w-6 h-6" /> Share Details
          </button>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value, highlight, copyable }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 sm:gap-0">
      <span className="text-white/50 font-medium text-lg tracking-wide">{label}</span>
      <div className="flex items-center gap-3">
        <span className={`font-semibold text-lg text-right ${highlight ? 'text-white' : 'text-white/80'}`}>{value}</span>
        {copyable && <Copy className="w-5 h-5 text-white/30 cursor-pointer hover:text-white transition-colors" />}
      </div>
    </div>
  );
}