'use client';

import React, { useState } from 'react';
import { Search, Plus, MoreHorizontal, Mail, Phone, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';

// Strictly following the Contact interface
const CONTACTS_DATA: any[] = [
  { 
    id: "c1", 
    user_id: "u1",
    first_name: "Robert", 
    last_name: "Smith", 
    email: "rsmith@email.com", 
    phone: "(555) 123-4567", 
    company: "Smith Industries", 
    type: "corporate", 
    notes: "Primary contact for corporate litigation.",
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z'
  },
  { 
    id: "c2", 
    user_id: "u1",
    first_name: "Maria", 
    last_name: "Garcia", 
    email: "mgarcia@email.com", 
    phone: "(555) 234-5678", 
    company: "", 
    type: "individual", 
    notes: "Immigration case lead.",
    created_at: '2024-02-01T14:30:00Z',
    updated_at: '2024-02-01T14:30:00Z'
  },
  { 
    id: "c3", 
    user_id: "u1",
    first_name: "James", 
    last_name: "Johnson", 
    email: "jjohnson@email.com", 
    phone: "(555) 345-6789", 
    company: "Johnson Family Trust", 
    type: "corporate", 
    notes: "Estate planning client.",
    created_at: '2024-02-10T09:15:00Z',
    updated_at: '2024-02-10T09:15:00Z'
  }
];

export default function ContactsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'individual' | 'corporate'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredContacts = CONTACTS_DATA.filter(contact => {
    const matchesSearch = `${contact.first_name} ${contact.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         contact.company?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || contact.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-white">Contacts</h1>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <Plus size={18} />
          Add Contact
        </Button>
      </div>

      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="text"
              placeholder="Search contacts..."
              className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex bg-[#171717] p-1 rounded-lg border border-[#2F2F2F]">
            {(['all', 'individual', 'corporate'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  filter === f 
                    ? 'bg-primary text-white shadow-lg' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#2F2F2F] bg-white/5">
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Contact Info</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Company</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Created</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2F2F2F]">
              {filteredContacts.map((contact) => (
                <tr 
                  key={contact.id} 
                  className="hover:bg-white/5 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {contact.first_name[0]}{contact.last_name[0]}
                      </div>
                      <div className="text-white font-medium group-hover:text-primary transition-colors">
                        {contact.first_name} {contact.last_name}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      {contact.email && (
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <Mail size={14} className="text-slate-500" />
                          {contact.email}
                        </div>
                      )}
                      {contact.phone && (
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                          <Phone size={14} className="text-slate-500" />
                          {contact.phone}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {contact.company ? (
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <Building2 size={14} className="text-slate-500" />
                        {contact.company}
                      </div>
                    ) : (
                      <span className="text-slate-600 italic text-sm">N/A</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={contact.type === 'corporate' ? 'info' : 'default'}>
                      {contact.type}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {new Date(contact.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-500 hover:text-white transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Add New Contact"
      >
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">First Name *</label>
              <input required type="text" className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none" placeholder="John" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Last Name *</label>
              <input required type="text" className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none" placeholder="Doe" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Email</label>
            <input type="email" className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none" placeholder="john@example.com" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Phone</label>
            <input type="tel" className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none" placeholder="(555) 000-0000" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Company / Organization</label>
            <input type="text" className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none" placeholder="Acme Corp" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Contact Type</label>
            <select className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none">
              <option value="individual">Individual</option>
              <option value="corporate">Corporate</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Internal Notes</label>
            <textarea className="w-full bg-[#171717] border border-[#2F2F2F] rounded-lg p-2 text-white focus:ring-1 focus:ring-primary outline-none h-24 resize-none" placeholder="Background info..."></textarea>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Contact</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
