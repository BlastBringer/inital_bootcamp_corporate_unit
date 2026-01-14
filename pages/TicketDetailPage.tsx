
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Share2, 
  MoreVertical, 
  Clock, 
  Paperclip, 
  Send,
  User,
  History,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Lock,
  Zap,
  Check
} from 'lucide-react';
import { MOCK_TICKETS, CURRENT_USER } from '../constants';
import { TicketComment } from '../types';

const TicketDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const ticket = MOCK_TICKETS.find(t => t.id === id) || MOCK_TICKETS[0];
  
  const [comments, setComments] = useState<TicketComment[]>(ticket.comments);
  const [commentText, setCommentText] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [isResolving, setIsResolving] = useState(false);

  const handlePostComment = () => {
    if (!commentText.trim()) return;

    const newComment: TicketComment = {
      id: Date.now().toString(),
      authorId: CURRENT_USER.id,
      text: commentText,
      timestamp: new Date().toISOString(),
      isInternal: isInternal
    };

    setComments([newComment, ...comments]);
    setCommentText('');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/tickets" className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <div className="flex items-center space-x-3">
            <h2 className="text-2xl font-bold text-slate-900">{ticket.id}</h2>
            <div className="h-6 w-[1px] bg-slate-300"></div>
            <p className="text-slate-500 font-medium">{ticket.category} / {ticket.subCategory}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
            <MoreVertical className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setIsResolving(!isResolving)}
            className={`px-4 py-2 rounded-lg font-bold transition-all shadow-md ${
              isResolving ? 'bg-green-600 text-white shadow-green-100' : 'bg-indigo-600 text-white shadow-indigo-100 hover:bg-indigo-700'
            }`}
          >
            {isResolving ? 'Ticket Resolved' : 'Resolve Ticket'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content (Left) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Ticket Body */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-4">{ticket.title}</h1>
              <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                {ticket.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-50">
              <div className="flex items-center space-x-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 group cursor-pointer hover:bg-slate-100 transition-colors">
                <Paperclip className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
                <span className="text-sm font-bold text-slate-600 group-hover:text-indigo-600">network_diag_log.txt</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">14 KB</span>
              </div>
            </div>
          </div>

          {/* Conversation/Timeline */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h3 className="font-bold text-slate-900 flex items-center space-x-2">
                <MessageSquare className="w-5 h-5 text-indigo-600" />
                <span>Conversation History ({comments.length})</span>
              </h3>
            </div>

            {/* Comment Input */}
            <div className="bg-white rounded-2xl border-2 border-slate-100 p-4 focus-within:border-indigo-600 transition-all shadow-lg shadow-indigo-50/50">
              <div className="flex items-center space-x-4 mb-4">
                <button 
                  onClick={() => setIsInternal(false)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${!isInternal ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' : 'text-slate-500 hover:bg-slate-100'}`}
                >
                  Public Response
                </button>
                <button 
                  onClick={() => setIsInternal(true)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${isInternal ? 'bg-amber-600 text-white shadow-md shadow-amber-100' : 'text-slate-500 hover:bg-slate-100'}`}
                >
                  <Lock className="w-3 h-3" />
                  <span>Internal Note</span>
                </button>
              </div>
              <textarea 
                className="w-full bg-transparent border-none outline-none resize-none text-slate-800 placeholder:text-slate-400 min-h-[100px]" 
                rows={3}
                placeholder={isInternal ? "Add a private internal note for agents..." : "Type your response to the employee..."}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              ></textarea>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                    <Paperclip className="w-5 h-5" />
                  </button>
                </div>
                <button 
                  onClick={handlePostComment}
                  disabled={!commentText.trim()}
                  className={`flex items-center space-x-2 px-6 py-2 rounded-xl text-white font-bold transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isInternal ? 'bg-amber-600 shadow-amber-100' : 'bg-indigo-600 shadow-indigo-100'
                  }`}
                >
                  <span>Post {isInternal ? 'Note' : 'Response'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Comment Thread */}
            <div className="space-y-6">
              {comments.map((c) => (
                <div key={c.id} className={`flex space-x-4 animate-in fade-in slide-in-from-bottom-2`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border font-bold text-xs ${
                    c.authorId === CURRENT_USER.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {c.authorId === CURRENT_USER.id ? 'YOU' : 'AG'}
                  </div>
                  <div className={`flex-1 p-5 rounded-2xl border shadow-sm ${c.isInternal ? 'bg-amber-50/50 border-amber-100' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900">{c.authorId === CURRENT_USER.id ? 'Sarah Jenkins' : 'Agent Support'}</span>
                        {c.isInternal && (
                          <span className="flex items-center space-x-1 bg-amber-600 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase">
                            <Lock className="w-2.5 h-2.5" />
                            <span>Internal</span>
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-medium text-slate-400">{new Date(c.timestamp).toLocaleString()}</span>
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
                      {c.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar (Right) */}
        <div className="space-y-6">
          {/* SLA Counter Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
              <Clock className="w-12 h-12 text-slate-50 -mr-4 -mt-4 group-hover:text-indigo-50 transition-colors" />
            </div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">SLA Deadline</h4>
            <div className="flex items-end space-x-2 mb-4">
              <span className={`text-4xl font-bold ${isResolving ? 'text-green-500' : 'text-red-600'}`}>
                {isResolving ? 'SUCCESS' : '01:12:45'}
              </span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className={`${isResolving ? 'bg-green-500 w-full' : 'bg-red-500 w-[85%]'} h-full transition-all duration-1000`}></div>
            </div>
            <p className="text-[10px] text-slate-500 font-bold mt-2 flex items-center space-x-1">
              <CheckCircle2 className={`w-3 h-3 ${isResolving ? 'text-green-500' : 'text-slate-400'}`} />
              <span>{isResolving ? 'SLA requirements met.' : 'Warning: Priority re-assessment suggested.'}</span>
            </p>
          </div>

          {/* Ticket Metadata */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-100">
              <h4 className="text-sm font-bold text-slate-900">Lifecycle Details</h4>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">Impact Level</p>
                <span className="font-bold text-slate-800 text-sm">Site-Wide Outage</span>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">Source</p>
                <span className="font-bold text-slate-800 text-sm">Automated Monitoring</span>
              </div>
              <div className="pt-2 border-t border-slate-50">
                <p className="text-xs text-slate-400 font-bold uppercase mb-2">Technical Assignee</p>
                <Link to="/users" className="flex items-center space-x-3 p-2 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600 text-[10px]">JW</div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600">James Wilson</p>
                    <p className="text-[10px] text-slate-500">Infrastructure Tier 3</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* AI Smart Actions */}
          <div className="bg-indigo-900 rounded-2xl p-5 shadow-lg shadow-indigo-100 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
            <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-4 flex items-center space-x-2">
              <Zap className="w-3.5 h-3.5" />
              <span>NEXUS AI Co-pilot</span>
            </h4>
            <div className="space-y-3 relative z-10">
              <button className="w-full flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all group text-left">
                <span className="text-xs font-semibold">Generate Resolution Draft</span>
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all group text-left">
                <span className="text-xs font-semibold">Suggest Knowledge Base Link</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetailPage;
