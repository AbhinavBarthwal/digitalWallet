import { Wallet, Lock, Mail } from 'lucide-react';

export default function Login({ onLogin, isLoading }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 fade-in">
      <div className="bg-white/10 backdrop-blur-3xl border border-white/20 p-10 md:p-14 rounded-[40px] w-full max-w-md shadow-2xl relative overflow-hidden">
        
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-500/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="bg-white text-indigo-900 p-5 rounded-3xl shadow-xl mb-10">
            <Wallet className="w-10 h-10" />
          </div>
          
          <div className="text-center mb-10 w-full">
            <h1 className="text-4xl font-bold tracking-tight mb-3">Welcome</h1>
            <p className="text-white/60 text-lg">Securely access your wallet</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-6 w-full">
            <div className="relative">
              <Mail className="absolute left-5 top-4 w-6 h-6 text-white/40" />
              <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all text-lg" required defaultValue="abhinavbarthwal12345@gmail.com" />
            </div>
            
            <div className="relative">
              <Lock className="absolute left-5 top-4 w-6 h-6 text-white/40" />
              <input type="password" placeholder="Password" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all text-lg" required defaultValue="••••••••" />
            </div>

            <button type="submit" disabled={isLoading} className="w-full bg-white text-indigo-900 font-bold text-lg py-4 rounded-2xl hover:bg-white/90 transition-all active:scale-95 flex justify-center items-center h-16 shadow-xl mt-4">
              {isLoading ? <div className="loader"></div> : 'Sign In'}
            </button>
          </form>
          
          <p className="text-center mt-10 text-white/50">
            New here? <span className="text-white font-semibold cursor-pointer hover:underline">Create an account</span>
          </p>
        </div>
      </div>
    </div>
  );
}