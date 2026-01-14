
import React from 'react';
import { FileText, Download, Calendar, BarChart2 } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';

const MOCK_HISTORICAL_DATA = [
  { date: 'Jan', volume: 400, resolved: 380 },
  { date: 'Feb', volume: 600, resolved: 550 },
  { date: 'Mar', volume: 800, resolved: 720 },
  { date: 'Apr', volume: 750, resolved: 740 },
  { date: 'May', volume: 900, resolved: 850 },
  { date: 'Jun', volume: 1100, resolved: 980 },
];

const ReportsPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Enterprise Reporting</h2>
          <p className="text-slate-500">Long-term performance trends and historical data analysis.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 font-bold rounded-lg hover:bg-slate-50 transition-all">
            <Calendar className="w-4 h-4" />
            <span>Select Period</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100">
            <Download className="w-4 h-4" />
            <span>Download Annual Audit</span>
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-bold text-slate-900 flex items-center space-x-2">
            <BarChart2 className="w-5 h-5 text-indigo-600" />
            <span>Volume vs Performance Trend</span>
          </h3>
          <div className="flex space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
              <span className="text-xs font-medium text-slate-500">Incoming</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-xs font-medium text-slate-500">Resolved</span>
            </div>
          </div>
        </div>
        <div className="h-96 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_HISTORICAL_DATA}>
              <defs>
                <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
              />
              <Area type="monotone" dataKey="volume" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorVolume)" />
              <Area type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={3} fillOpacity={0} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Response Efficiency', val: '89.2%', change: '+4.5%' },
          { title: 'Resolution Stability', val: '94.8%', change: '+1.2%' },
          { title: 'Team Utilization', val: '72.5%', change: '-2.1%' },
        ].map((item) => (
          <div key={item.title} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{item.title}</p>
            <h4 className="text-4xl font-bold text-slate-900 mb-2">{item.val}</h4>
            <span className={`text-xs font-bold ${item.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {item.change} from last month
            </span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Standard Reports Library</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-100">
          {[
            'Monthly Service Level Review',
            'Departmental Performance Comparison',
            'P1/P2 Major Incident Post-Mortems',
            'Queue Health & Backlog Forecast',
            'Agent Performance & Satisfaction Score',
            'Resource Utilization & Capacity Planning'
          ].map((report) => (
            <div key={report} className="bg-white p-6 flex items-center justify-between group hover:bg-slate-50 transition-colors cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-indigo-50 rounded-lg group-hover:bg-indigo-100 transition-colors">
                  <FileText className="w-6 h-6 text-indigo-600" />
                </div>
                <span className="font-semibold text-slate-700">{report}</span>
              </div>
              <Download className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
