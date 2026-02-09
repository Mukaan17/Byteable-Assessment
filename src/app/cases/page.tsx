'use client';

import React, { useState } from 'react';
import { LayoutGrid, List, Plus, Clock, DollarSign, Hash } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';

// Strictly following CaseStage and PracticeArea types
const STAGES: { id: string; label: string; color: string }[] = [
  { id: 'intake', label: 'Intake', color: 'bg-slate-500' },
  { id: 'consultation', label: 'Consultation', color: 'bg-indigo-500' },
  { id: 'active', label: 'Active', color: 'bg-emerald-500' },
  { id: 'discovery', label: 'Discovery', color: 'bg-amber-500' },
  { id: 'negotiation', label: 'Negotiation', color: 'bg-blue-500' },
  { id: 'closed_won', label: 'Closed Won', color: 'bg-green-600' },
  { id: 'closed_lost', label: 'Closed Lost', color: 'bg-red-600' }
];

const PRACTICE_AREAS = [
  'family', 'criminal', 'corporate', 'immigration', 'personal_injury', 'real_estate', 'other'
];

const CASES_DATA: any[] = [
  { 
    id: "case1", 
    user_id: "u1", 
    contact_id: "c1", 
    title: "Smith v. Anderson", 
    case_number: "2024-CV-001",
    practice_area: "corporate", 
    stage: "discovery", 
    priority: "high", 
    value: 75000,
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-03-01T10:00:00Z',
    contact: { first_name: "Robert", last_name: "Smith" }
  },
  { 
    id: "case2", 
    user_id: "u1", 
    contact_id: "c2", 
    title: "Garcia Visa Renewal", 
    case_number: "2024-IM-042",
    practice_area: "immigration", 
    stage: "active", 
    priority: "urgent", 
    value: 15000,
    created_at: '2024-02-01T14:30:00Z',
    updated_at: '2024-02-15T14:30:00Z',
    contact: { first_name: "Maria", last_name: "Garcia" }
  }
];

const PriorityDot = ({ priority }: { priority: string }) => {
  const colors = {
    urgent: 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]',
    high: 'bg-orange-500',
    medium: 'bg-blue-500',
    low: 'bg-slate-500'
  };
  return <div className={`w-2 h-2 rounded-full ${colors[priority as keyof typeof colors]}`} />;
};

export default function CasesPage() {
  const [view, setView] = useState<'kanban' | 'list'>('kanban');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-white">Cases</h1>
        <div className="flex items-center gap-3">
          <div className="flex bg-[#262626] p-1 rounded-lg border border-[#2F2F2F]">
            <button
              onClick={() => setView('kanban')}
              className={`p-2 rounded-md transition-all ${view === 'kanban' ? 'bg-primary text-white' : 'text-slate-400 hover:text-white'}`}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setView('list')}
              className={`p-2 rounded-md transition-all ${view === 'list' ? 'bg-primary text-white' : 'text-slate-400 hover:text-white'}`}
            >
              <List size={18} />
            </button>
          </div>
          <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
            <Plus size={18} />
            Add Case
          </Button>
        </div>
      </div>

      {view === 'kanban' ? (
        <div className="flex gap-6 overflow-x-auto pb-6 min-h-[calc(100vh-250px)] custom-scrollbar">
          {STAGES.map((stage) => {
            const stageCases = CASES_DATA.filter(c => c.stage === stage.id);
            return (
              <div key={stage.id} className="flex-shrink-0 w-80 space-y-4">
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${stage.color}`} />
                    <h3 className="font-semibold text-slate-200">{stage.label}</h3>
                  </div>
                  <Badge variant="default" className="bg-white/5 text-slate-400">
                    {stageCases.length}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  {stageCases.map((caseItem) => (
                    <Card key={caseItem.id} className="p-4 hover:border-primary/50 transition-all cursor-grab active:cursor-grabbing group shadow-lg hover:shadow-primary/5">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-white font-medium group-hover:text-primary transition-colors leading-tight">
                            {caseItem.title}
                          </h4>
                          <PriorityDot priority={caseItem.priority} />
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-slate-400">
                          <span className="truncate">{caseItem.contact.first_name} {caseItem.contact.last_name}</span>
                          <span className="text-slate-600">•</span>
                          <span className="text-[10px] font-mono text-slate-500">{caseItem.case_number}</span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <Badge variant="info" className="text-[10px] py-0 px-1.5 uppercase tracking-wider">
                            {caseItem.practice_area.replace('_', ' ')}
                          </Badge>
                        </div>

                        <div className="pt-2 border-t border-[#2F2F2F] flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                            <DollarSign size={14} className="text-emerald-500" />
                            {formatCurrency(caseItem.value)}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            <Clock size={12} />
                            {Math.floor((new Date().getTime() - new Date(caseItem.updated_at).getTime()) / (1000 * 3600 * 24))}d
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                  {stageCases.length === 0 && (
                    <div className="h-24 border-2 border-dashed border-[#2F2F2F] rounded-xl flex items-center justify-center text-slate-600 text-sm italic">
                      No cases
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#2F2F2F] bg-white/5">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Case Title / No.</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Stage</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Practice Area</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Priority</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2F2F2F]">
                {CASES_DATA.map((caseItem) => (
                  <tr key={caseItem.id} className="hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="text-white font-medium">{caseItem.title}</div>
                      <div className="text-xs text-slate-500 font-mono">{caseItem.case_number}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{caseItem.contact.first_name} {caseItem.contact.last_name}</td>
                    <td className="px-6 py-4">
                      <Badge variant="default" className="capitalize">
                        {caseItem.stage.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="info" className="capitalize">
                        {caseItem.practice_area.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <PriorityDot priority={caseItem.priority} />
                        <span className="text-sm text-slate-300 capitalize">{caseItem.priority}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-emerald-500 font-medium">
                      {formatCurrency(caseItem.value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Add New Case"
      >
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Case Title *</label>
            <input required type="text" className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none" placeholder="e.g. Smith v. Anderson" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Case Number</label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                <input type="text" className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg py-2 pl-9 pr-4 text-white focus:ring-1 focus:ring-primary outline-none" placeholder="2024-CV-000" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Practice Area</label>
              <select className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none">
                {PRACTICE_AREAS.map(area => (
                  <option key={area} value={area}>{area.replace('_', ' ').toUpperCase()}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Primary Contact *</label>
            <select required className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none">
              <option value="">Select a contact...</option>
              <option value="c1">Robert Smith</option>
              <option value="c2">Maria Garcia</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Initial Stage</label>
              <select className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none">
                {STAGES.map(s => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Priority</label>
              <select className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Estimated Case Value ($)</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input type="number" className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg py-2 pl-10 pr-4 text-white focus:ring-1 focus:ring-primary outline-none" placeholder="0" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Case Description</label>
            <textarea className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none h-24 resize-none" placeholder="Summary of legal matter..."></textarea>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Case</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
