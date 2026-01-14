
import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, Loader2, ArrowRight, UserCheck } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('s.jenkins@bt-nexus.com');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  const handleQuickLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Branding Side */}
      <div className="hidden md:flex md:w-1/2 bg-indigo-900 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-800 rounded-full -mr-48 -mt-48 opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-700 rounded-full -ml-32 -mb-32 opacity-20"></div>
        
        <div className="relative z-10 max-w-lg">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center mb-8">
            <ShieldCheck className="text-white w-10 h-10" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Secure Service <br /> Management for <span className="text-indigo-300">BT Group</span>.
          </h1>
          <p className="text-indigo-100 text-lg leading-relaxed mb-8">
            Nexus is the next-generation enterprise ticketing platform designed to power global telecommunications infrastructure operations with unmatched reliability.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
              <p className="text-white font-bold text-xl mb-1">99.99%</p>
              <p className="text-indigo-300 text-sm">System Uptime</p>
            </div>
            <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
              <p className="text-white font-bold text-xl mb-1">2M+</p>
              <p className="text-indigo-300 text-sm">Tickets Resolved</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Side */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50 md:bg-white">
        <div className="w-full max-w-md">
          <div className="md:hidden flex items-center space-x-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-indigo-950">NEXUS</span>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
            <p className="text-slate-500">Log in with your enterprise credentials.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all outline-none"
                  placeholder="name@bt-nexus.com"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">Password</label>
                <a href="#" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">Forgot Password?</a>
              </div>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input 
                  type="password" 
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all outline-none"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
              <label htmlFor="remember" className="ml-2 text-sm text-slate-600">Remember me for 30 days</label>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 flex items-center justify-center">
            <div className="h-[1px] bg-slate-200 flex-1"></div>
            <span className="px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">or</span>
            <div className="h-[1px] bg-slate-200 flex-1"></div>
          </div>

          <button 
            onClick={handleQuickLogin}
            disabled={loading}
            className="mt-8 w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold py-3 px-6 rounded-xl flex items-center justify-center space-x-2 transition-all active:scale-95 disabled:opacity-70"
          >
            <UserCheck className="w-5 h-5 text-indigo-600" />
            <span>Quick Demo Access</span>
          </button>

          <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-center space-x-6 grayscale opacity-50">
            <span className="text-sm font-bold tracking-tighter text-slate-400">BT GROUP</span>
            <span className="text-sm font-bold tracking-tighter text-slate-400">OKTA VERIFIED</span>
            <span className="text-sm font-bold tracking-tighter text-slate-400">SSO READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
