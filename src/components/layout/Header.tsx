import React from 'react';
import { Bell, Search, Plus } from 'lucide-react';
import { Button } from '../ui/Button';

export const Header = () => {
  return (
    <header className="h-16 border-b border-[#2F2F2F] bg-[#171717]/80 backdrop-blur-md sticky top-0 z-40 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search cases, clients, or tasks..." 
            className="w-full bg-white/5 border border-[#2F2F2F] rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          New Case
        </Button>
        <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-[#171717]"></span>
        </button>
      </div>
    </header>
  );
};
