
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Ticket as TicketIcon, 
  Users, 
  Settings, 
  PieChart, 
  Bell, 
  Search, 
  Plus, 
  Menu, 
  X,
  ShieldCheck,
  LogOut,
  ChevronDown,
  Clock
} from 'lucide-react';
import DashboardPage from './pages/DashboardPage';
import TicketListPage from './pages/TicketListPage';
import TicketDetailPage from './pages/TicketDetailPage';
import CreateTicketPage from './pages/CreateTicketPage';
import SLAPage from './pages/SLAPage';
import ReportsPage from './pages/ReportsPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';
import UserDirectoryPage from './pages/UserDirectoryPage';
import { CURRENT_USER } from './constants';

const SidebarItem = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active: boolean }) => (
  <Link
    to={to}
    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
        : 'text-slate-500 hover:bg-slate-100 hover:text-indigo-600'
    }`}
  >
    <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'}`} />
    <span className="font-medium">{label}</span>
  </Link>
);

const App: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && location.pathname === '/login') {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, location.pathname, navigate]);

  if (!isAuthenticated && location.pathname !== '/login') {
    return <Navigate to="/login" replace />;
  }

  if (location.pathname === '/login') {
    if (isAuthenticated) return <Navigate to="/" replace />;
    return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transition-transform duration-300 transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center space-x-3 border-b border-slate-100">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-indigo-950">NEXUS</h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Enterprise Portal</p>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" active={location.pathname === '/'} />
            <SidebarItem to="/tickets" icon={TicketIcon} label="Service Tickets" active={location.pathname.startsWith('/tickets')} />
            <SidebarItem to="/users" icon={Users} label="User Directory" active={location.pathname === '/users'} />
            <SidebarItem to="/sla" icon={Clock} label="SLA Monitoring" active={location.pathname === '/sla'} />
            <SidebarItem to="/reports" icon={PieChart} label="Analytics" active={location.pathname === '/reports'} />
            <div className="pt-4 mt-4 border-t border-slate-100">
              <SidebarItem to="/admin" icon={Settings} label="System Admin" active={location.pathname === '/admin'} />
            </div>
          </nav>

          <div className="p-4 border-t border-slate-100">
            <button 
              onClick={() => {
                setIsAuthenticated(false);
                navigate('/login');
              }}
              className="flex items-center space-x-3 w-full px-4 py-3 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 lg:hidden text-slate-500 hover:bg-slate-100 rounded-md"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden md:flex items-center relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3" />
              <input 
                type="text" 
                placeholder="Search Nexus..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm w-80 focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all outline-none"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/tickets/new">
              <button className="hidden sm:flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold shadow-md shadow-indigo-100 transition-all active:scale-95">
                <Plus className="w-4 h-4" />
                <span>Raise Ticket</span>
              </button>
            </Link>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              
              <div className="h-8 w-[1px] bg-slate-200"></div>

              <button className="flex items-center space-x-3 p-1 hover:bg-slate-50 rounded-lg transition-colors group">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-900">{CURRENT_USER.name}</p>
                  <p className="text-[10px] text-slate-500 font-medium">{CURRENT_USER.role}</p>
                </div>
                <img 
                  src={CURRENT_USER.avatar} 
                  alt="User" 
                  className="w-8 h-8 rounded-lg object-cover ring-2 ring-indigo-50/50 group-hover:ring-indigo-100"
                />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/tickets" element={<TicketListPage />} />
            <Route path="/tickets/new" element={<CreateTicketPage />} />
            <Route path="/tickets/:id" element={<TicketDetailPage />} />
            <Route path="/users" element={<UserDirectoryPage />} />
            <Route path="/sla" element={<SLAPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
