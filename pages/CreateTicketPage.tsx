
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  HelpCircle, 
  Upload, 
  X, 
  CheckCircle2, 
  ShieldAlert,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { CATEGORIES } from '../constants';

const CreateTicketPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    category: '',
    subCategory: '',
    title: '',
    description: '',
    priority: 'MEDIUM',
    impact: 'INDIVIDUAL'
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div className="max-w-3xl mx-auto py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Breadcrumb/Back */}
      <button onClick={() => navigate(-1)} className="flex items-center space-x-2 text-slate-500 hover:text-indigo-600 transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="font-semibold text-sm">Cancel and Return</span>
      </button>

      {/* Progress Stepper */}
      <div className="flex items-center justify-center mb-12 relative">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-slate-200 -z-10 translate-y-1/2"></div>
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-col items-center mx-12">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all border-4 border-slate-50 ${
              step >= s ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-slate-200 text-slate-500'
            }`}>
              {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest mt-2 ${step >= s ? 'text-indigo-600' : 'text-slate-400'}`}>
              {s === 1 ? 'Categorize' : s === 2 ? 'Details' : 'Confirm'}
            </span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-8 lg:p-12">
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-slate-900">What do you need help with?</h1>
              <p className="text-slate-500">Select a category to help us route your ticket to the right experts.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CATEGORIES.map((cat) => (
                <button 
                  key={cat.name}
                  onClick={() => setFormData({...formData, category: cat.name})}
                  className={`p-6 text-left rounded-2xl border-2 transition-all group ${
                    formData.category === cat.name ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
                  }`}
                >
                  <h3 className={`font-bold text-lg mb-1 ${formData.category === cat.name ? 'text-indigo-900' : 'text-slate-800'}`}>
                    {cat.name}
                  </h3>
                  <p className="text-sm text-slate-500">Service requests and troubleshooting for {cat.name.toLowerCase()}.</p>
                </button>
              ))}
            </div>

            {formData.category && (
              <div className="space-y-4 animate-in slide-in-from-top-2">
                <label className="block text-sm font-bold text-slate-700">Specific Area</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {CATEGORIES.find(c => c.name === formData.category)?.subs.map((sub) => (
                    <button 
                      key={sub}
                      onClick={() => setFormData({...formData, subCategory: sub})}
                      className={`py-2 px-4 rounded-xl border text-sm font-semibold transition-all ${
                        formData.subCategory === sub ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-600'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end pt-8">
              <button 
                disabled={!formData.subCategory}
                onClick={nextStep}
                className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-100 flex items-center space-x-2 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
              >
                <span>Continue</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
             <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-slate-900">Tell us more</h1>
              <p className="text-slate-500">Provide as much detail as possible to speed up resolution.</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                <input 
                  type="text" 
                  placeholder="Short, descriptive summary..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all outline-none"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                <textarea 
                  rows={5}
                  placeholder="Steps to reproduce, error codes, etc."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all outline-none"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Impact Level</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all outline-none appearance-none"
                    value={formData.impact}
                    onChange={(e) => setFormData({...formData, impact: e.target.value})}
                  >
                    <option value="INDIVIDUAL">Just me</option>
                    <option value="TEAM">My entire team</option>
                    <option value="DEPARTMENT">Department-wide</option>
                    <option value="GLOBAL">Global / Critical Outage</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center space-x-1">
                    <span>Priority</span>
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                  </label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all outline-none appearance-none"
                    value={formData.priority}
                    onChange={(e) => setFormData({...formData, priority: e.target.value})}
                  >
                    <option value="LOW">Low - No impact on work</option>
                    <option value="MEDIUM">Medium - Work is partially blocked</option>
                    <option value="HIGH">High - Work is severely impacted</option>
                    <option value="CRITICAL">Critical - Immediate business failure</option>
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <label className="block text-sm font-bold text-slate-700 mb-2">Attachments</label>
                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-indigo-400 hover:bg-indigo-50/30 transition-all cursor-pointer group">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-100 transition-colors">
                    <Upload className="w-6 h-6 text-slate-400 group-hover:text-indigo-600" />
                  </div>
                  <p className="text-sm font-semibold text-slate-900">Drop files here or click to upload</p>
                  <p className="text-xs text-slate-400 mt-1">PNG, JPG, LOG, TXT up to 10MB each</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-8">
              <button 
                onClick={prevStep}
                className="flex items-center space-x-2 px-6 py-3 text-slate-600 font-bold hover:bg-slate-50 rounded-xl transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Back</span>
              </button>
              <button 
                disabled={!formData.title || !formData.description}
                onClick={nextStep}
                className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-100 flex items-center space-x-2 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
              >
                <span>Preview Request</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in zoom-in-95 duration-300">
             <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-slate-900">Review & Submit</h1>
              <p className="text-slate-500">Double check everything before creating the ticket.</p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 space-y-6 border border-slate-100">
               <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Category</p>
                  <p className="font-bold text-slate-900">{formData.category} / {formData.subCategory}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Priority</p>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                    formData.priority === 'CRITICAL' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  }`}>
                    {formData.priority}
                  </span>
                </div>
               </div>

               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Subject</p>
                  <p className="text-lg font-bold text-slate-900 leading-tight">{formData.title}</p>
               </div>

               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Description Preview</p>
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">{formData.description}</p>
               </div>
            </div>

            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex items-start space-x-3">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-amber-900">Policy Confirmation</p>
                <p className="text-xs text-amber-700">By submitting this, you confirm that this ticket follows BT's Acceptable Use Policy and is related to business activities.</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-8">
               <button 
                onClick={prevStep}
                className="flex items-center space-x-2 px-6 py-3 text-slate-600 font-bold hover:bg-slate-50 rounded-xl transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Change Details</span>
              </button>
              <button 
                onClick={() => navigate('/tickets')}
                className="bg-indigo-600 text-white px-12 py-3 rounded-xl font-bold shadow-lg shadow-indigo-100 flex items-center space-x-2 hover:bg-indigo-700 transition-all active:scale-95"
              >
                <span>Submit Ticket</span>
                <CheckCircle2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateTicketPage;
