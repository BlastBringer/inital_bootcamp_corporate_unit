
import React from 'react';
import { 
  BarChart as BarChartIcon, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Ticket as TicketIcon,
  Timer
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell
} from 'recharts';

const KPICard = ({ title, value, change, trend, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 group-hover:scale-110 transition-transform`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
    </div>
    <div className="mt-4 flex items-center space-x-2">
      <div className={`flex items-center text-xs font-bold px-1.5 py-0.5 rounded-full ${trend === 'up' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
        {trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
        {change}
      </div>
      <span className="text-xs text-slate-400">vs last period</span>
    </div>
  </div>
);

const MOCK_DATA_BAR = [
  { name: 'Mon', active: 140, resolved: 120 },
  { name: 'Tue', active: 160, resolved: 145 },
  { name: 'Wed', active: 185, resolved: 170 },
  { name: 'Thu', active: 125, resolved: 155 },
  { name: 'Fri', active: 190, resolved: 180 },
  { name: 'Sat', active: 45, resolved: 60 },
  { name: 'Sun', active: 30, resolved: 40 },
];

const MOCK_DATA_PIE = [
  { name: 'Critical', value: 12, color: '#ef4444' },
  { name: 'High', value: 30, color: '#f97316' },
  { name: 'Medium', value: 45, color: '#3b82f6' },
  { name: 'Low', value: 13, color: '#64748b' },
];

const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Operations Overview</h2>
          <p className="text-slate-500">Live operational health of the enterprise service desk.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 font-semibold rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
            <Filter className="w-4 h-4" />
            <span>Advanced Filters</span>
          </button>
          <div className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center space-x-2 shadow-lg shadow-green-100">
            <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
            <span>LIVE: 12 Agents Online</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Total Tickets" 
          value="1,429" 
          change="+8.2%" 
          trend="up" 
          icon={TicketIcon} 
          color="bg-indigo-600" 
        />
        <KPICard 
          title="Resolved" 
          value="982" 
          change="+15.5%" 
          trend="up" 
          icon={CheckCircle2} 
          color="bg-green-600" 
        />
        <KPICard 
          title="Unresolved" 
          value="447" 
          change="-4.2%" 
          trend="up" 
          icon={AlertCircle} 
          color="bg-amber-600" 
        />
        <KPICard 
          title="Avg. Time Taken" 
          value="4h 12m" 
          change="-12.1%" 
          trend="up" 
          icon={Timer} 
          color="bg-blue-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900 flex items-center space-x-2">
              <BarChartIcon className="w-5 h-5 text-indigo-600" />
              <span>Volume vs Resolution Efficiency</span>
            </h3>
            <select className="text-xs border border-slate-200 bg-white rounded-lg p-1.5 font-bold text-slate-600 outline-none">
              <option>This Week</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_DATA_BAR}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="active" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Opened" />
                <Bar dataKey="resolved" fill="#22c55e" radius={[4, 4, 0, 0]} name="Resolved" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-8 flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <span>Ticket Density</span>
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={MOCK_DATA_PIE}
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {MOCK_DATA_PIE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4 mt-6">
            {MOCK_DATA_PIE.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                  <span className="text-slate-600 font-bold">{item.name} Priority</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900">{item.value}%</span>
                  <div className="w-12 bg-slate-100 h-1 rounded-full overflow-hidden">
                    <div className="h-full" style={{width: `${item.value}%`, backgroundColor: item.color}}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900">Recent Service Alerts</h3>
            <button className="text-[10px] font-bold text-indigo-600 hover:bg-indigo-50 px-2 py-1 rounded transition-colors uppercase tracking-widest">Audit Log</button>
          </div>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex space-x-4 relative group">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-slate-100 shadow-sm ${i % 2 === 0 ? 'bg-green-50 text-green-600' : 'bg-indigo-50 text-indigo-600'}`}>
                   {i % 2 === 0 ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-900 truncate">
                    <span className="font-bold">INC-1029{i}</span> {i % 2 === 0 ? 'Resolution confirmed by client' : 'Pending vendor verification'}
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <p className="text-[11px] text-slate-400 font-medium">Ops Team A</p>
                    <span className="text-[10px] text-slate-300">•</span>
                    <p className="text-[11px] text-slate-400 font-medium">{i * 12}m ago</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-indigo-900 p-8 rounded-3xl text-white relative overflow-hidden flex flex-col justify-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-3">Workload Optimization</h3>
            <p className="text-indigo-200 text-sm leading-relaxed mb-6 max-w-sm">
              Current queue volume is 15% above threshold. We recommend re-routing non-critical tickets to the Manchester service hub.
            </p>
            <div className="flex items-center space-x-4">
              <button className="bg-white text-indigo-900 px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-50 transition-all text-sm shadow-xl shadow-indigo-950/40">
                Execute Routing Plan
              </button>
              <button className="text-indigo-300 hover:text-white font-bold text-sm transition-colors">
                Analyze Impact
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
