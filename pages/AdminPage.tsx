
import React from 'react';
import { Settings, Shield, Users, Clock, Database, Globe, BellRing } from 'lucide-react';

const AdminSection = ({ icon: Icon, title, desc, action }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between hover:border-indigo-200 transition-colors cursor-pointer group">
    <div className="flex items-start space-x-4">
      <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-indigo-50 transition-colors">
        <Icon className="w-6 h-6 text-slate-400 group-hover:text-indigo-600 transition-colors" />
      </div>
      <div>
        <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
        <p className="text-sm text-slate-500 max-w-sm">{desc}</p>
      </div>
    </div>
    <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity">Configure</button>
  </div>
);

const AdminPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">System Administration</h2>
        <p className="text-slate-500">Global configurations, user permissions, and security settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AdminSection 
          icon={Shield} 
          title="Role Based Access Control" 
          desc="Manage roles, permissions, and department hierarchies."
          action="Manage RBAC"
        />
        <AdminSection 
          icon={Clock} 
          title="SLA Policies" 
          desc="Define response and resolution targets per priority and category."
          action="Edit Rules"
        />
        <AdminSection 
          icon={Database} 
          title="Category Management" 
          desc="Configure ticket types, sub-categories, and field mapping."
          action="Configure Fields"
        />
        <AdminSection 
          icon={Users} 
          title="Agent Workflows" 
          desc="Setup auto-assignment rules, escalation paths, and shifts."
          action="Edit Flows"
        />
        <AdminSection 
          icon={BellRing} 
          title="Notification Engine" 
          desc="Customize email templates and webhook integrations."
          action="Manage Alerts"
        />
        <AdminSection 
          icon={Globe} 
          title="Global Branding" 
          desc="Set system colors, logo, and portal white-labeling."
          action="Appearance"
        />
      </div>

      <div className="bg-indigo-50 rounded-2xl p-8 border border-indigo-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-indigo-900 flex items-center space-x-2">
              <Settings className="w-5 h-5" />
              <span>System Health Check</span>
            </h3>
            <p className="text-sm text-indigo-700">Database optimization and background job auditing recommended.</p>
          </div>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all whitespace-nowrap">
            Run Optimization Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
