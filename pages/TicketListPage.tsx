
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Filter, 
  Download, 
  MoreHorizontal, 
  Search, 
  ChevronRight, 
  ChevronLeft,
  ArrowUpDown,
  History,
  CheckCircle2,
  Clock,
  AlertTriangle,
  X
} from 'lucide-react';
import { MOCK_TICKETS } from '../constants';
import { TicketPriority, TicketStatus } from '../types';

const StatusBadge = ({ status }: { status: TicketStatus }) => {
  const styles: Record<TicketStatus, string> = {
    [TicketStatus.OPEN]: 'bg-blue-50 text-blue-700 border-blue-200',
    [TicketStatus.IN_PROGRESS]: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    [TicketStatus.PENDING]: 'bg-amber-50 text-amber-700 border-amber-200',
    [TicketStatus.RESOLVED]: 'bg-green-50 text-green-700 border-green-200',
    [TicketStatus.CLOSED]: 'bg-slate-50 text-slate-700 border-slate-200',
  };
  return (
    <span className={`px-2 py-1 rounded-md text-[11px] font-bold border ${styles[status]}`}>
      {status.replace('_', ' ')}
    </span>
  );
};

const PriorityBadge = ({ priority }: { priority: TicketPriority }) => {
  const styles: Record<TicketPriority, string> = {
    [TicketPriority.CRITICAL]: 'bg-red-50 text-red-700 border-red-200',
    [TicketPriority.HIGH]: 'bg-orange-50 text-orange-700 border-orange-200',
    [TicketPriority.MEDIUM]: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    [TicketPriority.LOW]: 'bg-slate-50 text-slate-700 border-slate-200',
  };
  return (
    <span className={`px-2 py-1 rounded-md text-[11px] font-bold border ${styles[priority]}`}>
      {priority}
    </span>
  );
};

const TicketListPage: React.FC = () => {
  const [selectedTickets, setSelectedTickets] = useState<string[]>([]);

  const toggleSelectAll = () => {
    if (selectedTickets.length === MOCK_TICKETS.length) {
      setSelectedTickets([]);
    } else {
      setSelectedTickets(MOCK_TICKETS.map(t => t.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedTickets(prev => 
      prev.includes(id) ? prev.filter(tid => tid !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Service Tickets</h2>
          <p className="text-slate-500 text-sm">Manage and track all incident reports and service requests.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-3 py-2 bg-white border border-slate-200 text-slate-600 font-semibold rounded-lg hover:bg-slate-50 text-sm">
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 bg-white border border-slate-200 text-slate-600 font-semibold rounded-lg hover:bg-slate-50 text-sm">
            <History className="w-4 h-4" />
            <span>Audit Logs</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        {/* Filters Header */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center space-x-2 bg-white border border-slate-200 rounded-lg px-3 py-1.5 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Filter by ID, Title, or Assignee..." 
              className="border-none outline-none text-sm w-full bg-transparent"
            />
          </div>
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 lg:pb-0">
            <button className="flex items-center space-x-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
              <Filter className="w-3.5 h-3.5" />
              <span>Priority</span>
            </button>
            <button className="flex items-center space-x-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
              <span>Status</span>
            </button>
            <button className="flex items-center space-x-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 text-nowrap">
              <span>Date Range</span>
            </button>
            <div className="h-6 w-[1px] bg-slate-200 mx-1"></div>
            <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 px-2">Clear Filters</button>
          </div>
        </div>

        {/* Bulk Actions (visible when items selected) */}
        {selectedTickets.length > 0 && (
          <div className="px-6 py-3 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between animate-in slide-in-from-top-2">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-bold text-indigo-700">{selectedTickets.length} items selected</span>
              <div className="h-4 w-[1px] bg-indigo-200"></div>
              <button className="text-sm font-semibold text-indigo-600 hover:underline">Mark as Resolved</button>
              <button className="text-sm font-semibold text-indigo-600 hover:underline">Reassign</button>
              <button className="text-sm font-semibold text-red-600 hover:underline">Delete</button>
            </div>
            <button onClick={() => setSelectedTickets([])} className="text-indigo-400 hover:text-indigo-600">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-[11px] uppercase tracking-wider text-slate-400 font-bold border-b border-slate-100">
                <th className="px-6 py-4 w-10">
                  <input 
                    type="checkbox" 
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" 
                    checked={selectedTickets.length === MOCK_TICKETS.length}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-6 py-4">
                  <div className="flex items-center space-x-1 cursor-pointer hover:text-indigo-600">
                    <span>Ticket ID</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-4 min-w-[250px]">Title & Description</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Priority</th>
                <th className="px-6 py-4">SLA Timer</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_TICKETS.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer" onClick={() => {}}>
                  <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                    <input 
                      type="checkbox" 
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      checked={selectedTickets.includes(ticket.id)}
                      onChange={() => toggleSelect(ticket.id)}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <Link to={`/tickets/${ticket.id}`} className="font-bold text-indigo-600 hover:underline">
                      {ticket.id}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{ticket.title}</span>
                      <span className="text-xs text-slate-500 truncate max-w-xs">{ticket.description}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={ticket.status} />
                  </td>
                  <td className="px-6 py-4">
                    <PriorityBadge priority={ticket.priority} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-600">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>1h 12m</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
          <p>Showing <span className="font-bold text-slate-900">1-10</span> of <span className="font-bold text-slate-900">1,294</span> tickets</p>
          <div className="flex items-center space-x-2">
            <button className="p-2 border border-slate-200 rounded-lg hover:bg-white disabled:opacity-50">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center px-2">
              <span className="w-8 h-8 flex items-center justify-center bg-indigo-600 text-white rounded-lg font-bold">1</span>
              <span className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg cursor-pointer">2</span>
              <span className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg cursor-pointer">3</span>
              <span className="px-2">...</span>
              <span className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg cursor-pointer">129</span>
            </div>
            <button className="p-2 border border-slate-200 rounded-lg hover:bg-white">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketListPage;
