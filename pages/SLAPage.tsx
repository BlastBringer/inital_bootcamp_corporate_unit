
import React from 'react';
import { Clock, AlertCircle, ShieldCheck, CheckCircle2, Filter, TrendingUp } from 'lucide-react';

const SLACard = ({ title, value, color, icon: Icon }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-24 h-24 rounded-full -mr-8 -mt-8 ${color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
    <div className="flex items-center space-x-4">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 shrink-0`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
      </div>
    </div>
  </div>
);

const SLAPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">SLA Monitoring</h2>
          <p className="text-slate-500">Tracking response and resolution times for all active incidents.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md shadow-indigo-100 hover:bg-indigo-700 transition-all">
            <ShieldCheck className="w-4 h-4" />
            <span>Generate Compliance Report</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SLACard title="Compliance Rate" value="97.4%" color="bg-indigo-600" icon={CheckCircle2} />
        <SLACard title="Near Breach" value="12" color="bg-amber-600" icon={Clock} />
        <SLACard title="Breached Today" value="2" color="bg-red-600" icon={AlertCircle} />
        <SLACard title="Efficiency Index" value="84/100" color="bg-blue-600" icon={TrendingUp} />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Live Service Level Matrix</h3>
          <div className="flex items-center space-x-2">
            <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-500 transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[11px] uppercase tracking-widest text-slate-400 font-bold bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4">Priority Level</th>
                <th className="px-6 py-4">Target Response</th>
                <th className="px-6 py-4">Target Resolution</th>
                <th className="px-6 py-4">Current Average</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { level: 'Critical (P1)', response: '15 mins', resolve: '2 hours', avg: '18 mins', status: 'Near Target', color: 'text-red-600 bg-red-50' },
                { level: 'High (P2)', response: '1 hour', resolve: '8 hours', avg: '42 mins', status: 'Compliant', color: 'text-green-600 bg-green-50' },
                { level: 'Medium (P3)', response: '4 hours', resolve: '3 days', avg: '2.4 hours', status: 'Compliant', color: 'text-green-600 bg-green-50' },
                { level: 'Low (P4)', response: '24 hours', resolve: '7 days', avg: '14.2 hours', status: 'Compliant', color: 'text-green-600 bg-green-50' },
              ].map((row) => (
                <tr key={row.level} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900">{row.level}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{row.response}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{row.resolve}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-indigo-600">{row.avg}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${row.color}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Breach Reason Analytics</h3>
          <div className="space-y-4">
            {[
              { reason: 'Lack of Assignee Availability', percentage: 42 },
              { reason: 'Incorrect Initial Categorization', percentage: 28 },
              { reason: 'Delayed Customer Response', percentage: 15 },
              { reason: 'Infrastructure Complexity', percentage: 10 },
              { reason: 'Third Party Dependencies', percentage: 5 },
            ].map((item) => (
              <div key={item.reason}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-600">{item.reason}</span>
                  <span className="font-bold text-slate-900">{item.percentage}%</span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full">
                  <div className="bg-indigo-600 h-full rounded-full" style={{width: `${item.percentage}%`}}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-indigo-900 p-8 rounded-2xl text-white flex flex-col justify-center">
          <h3 className="text-2xl font-bold mb-4">Improve Performance?</h3>
          <p className="text-indigo-200 mb-6 leading-relaxed">
            NEXUS AI has identified 3 bottlenecks in your team's workflow that are impacting P1 resolution times.
          </p>
          <button className="w-fit bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-xl shadow-indigo-950/20">
            View Optimization Plan
          </button>
        </div>
      </div>
    </div>
  );
};

export default SLAPage;
