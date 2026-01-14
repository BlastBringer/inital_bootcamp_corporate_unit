
import React, { useState } from 'react';
import { 
  Search, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight, 
  Filter, 
  UserPlus, 
  MoreVertical,
  Briefcase,
  Ticket as TicketIcon,
  // Added Users icon to fix the missing import error
  Users
} from 'lucide-react';
import { MOCK_USERS, DetailedUser } from '../constants';

const UserDirectoryPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<DetailedUser | null>(null);

  const filteredUsers = MOCK_USERS.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6 animate-in fade-in duration-500 h-full">
      {/* Directory List */}
      <div className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">User Directory</h2>
            <p className="text-slate-500 text-sm">Manage enterprise contacts and employee profiles.</p>
          </div>
          <button className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold shadow-md hover:bg-indigo-700 transition-all">
            <UserPlus className="w-4 h-4" />
            <span>Add User</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-white border border-slate-200 rounded-lg px-3 py-1.5 flex-1">
              <Search className="w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by name, department, or email..." 
                className="border-none outline-none text-sm w-full bg-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:bg-white">
              <Filter className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[11px] uppercase tracking-widest text-slate-400 font-bold border-b border-slate-100">
                  <th className="px-6 py-4">Employee</th>
                  <th className="px-6 py-4">Role & Dept</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredUsers.map((user) => (
                  <tr 
                    key={user.id} 
                    className={`hover:bg-slate-50 transition-colors cursor-pointer ${selectedUser?.id === user.id ? 'bg-indigo-50/30' : ''}`}
                    onClick={() => setSelectedUser(user)}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <img src={user.avatar || `https://picsum.photos/seed/${user.id}/100/100`} className="w-10 h-10 rounded-full border border-slate-200" />
                        <div>
                          <p className="font-bold text-slate-900">{user.name}</p>
                          <p className="text-xs text-slate-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-700">{user.role}</p>
                        <p className="text-xs text-slate-500">{user.department}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1.5 text-xs text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{user.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        user.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <ChevronRight className="w-4 h-4 text-slate-300 ml-auto" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* User Detail Panel (Sub-feature) */}
      <div className={`w-full lg:w-96 shrink-0 space-y-6 ${selectedUser ? 'block' : 'hidden lg:block'}`}>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col items-center text-center">
          {selectedUser ? (
            <div className="w-full space-y-6 animate-in slide-in-from-right-4">
              <div className="relative">
                <img src={selectedUser.avatar} className="w-24 h-24 rounded-2xl mx-auto shadow-lg shadow-slate-200" />
                <div className="absolute bottom-0 right-1/2 translate-x-12 translate-y-2 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-slate-900">{selectedUser.name}</h3>
                <p className="text-sm font-semibold text-indigo-600">{selectedUser.department}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4">
                <button className="flex items-center justify-center space-x-2 py-2 px-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-600 transition-all border border-slate-100">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </button>
                <button className="flex items-center justify-center space-x-2 py-2 px-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-600 transition-all border border-slate-100">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </button>
              </div>

              <div className="space-y-4 pt-6 border-t border-slate-50 text-left">
                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 text-slate-400 mt-1" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Extension</p>
                    <p className="text-sm font-semibold text-slate-700">{selectedUser.phone}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Briefcase className="w-4 h-4 text-slate-400 mt-1" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reporting Manager</p>
                    <p className="text-sm font-semibold text-slate-700">{selectedUser.manager}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-slate-400 mt-1" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Primary Office</p>
                    <p className="text-sm font-semibold text-slate-700">{selectedUser.location}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-50 text-left">
                <h4 className="text-xs font-bold text-slate-900 flex items-center space-x-2 mb-4">
                  <TicketIcon className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Recent Activity</span>
                </h4>
                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-xs font-bold text-slate-900 truncate">INC-10294: London Node Outage</p>
                    <p className="text-[10px] text-slate-500 mt-1">Assigned • 2h ago</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-xs font-bold text-slate-900 truncate">REQ-09412: Laptop Upgrade</p>
                    <p className="text-[10px] text-slate-500 mt-1">Resolved • Yesterday</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 flex flex-col items-center justify-center opacity-40">
              <Users className="w-12 h-12 text-slate-300 mb-4" />
              <p className="text-sm font-medium">Select a user to view profile</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDirectoryPage;
