import React, { useState } from 'react';
import { Home, Image as ImageIcon, Users, Briefcase, Settings, Bell, Search, Plus } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-50 transition-colors">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-zinc-200 dark:border-zinc-800">
          <span className="font-bold text-lg tracking-tight text-emerald-600 dark:text-emerald-400">NYAMIRAMBO HUB</span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {[
            { id: 'home', icon: Home, label: 'Dashboard' },
            { id: 'portfolio', icon: ImageIcon, label: 'Portfolios' },
            { id: 'mentors', icon: Users, label: 'Mentors' },
            { id: 'projects', icon: Briefcase, label: 'Projects' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === item.id 
                  ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium' 
                  : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors">
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4 w-96">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search portfolios, mentors..." 
                className="w-full bg-zinc-100 dark:bg-zinc-950 border border-transparent focus:border-emerald-500 dark:focus:border-emerald-500 rounded-lg pl-10 pr-4 py-2 text-sm outline-none transition-colors"
               />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" className="text-sm font-medium text-emerald-600 hover:text-emerald-500 mr-4">Back to main site</a>
            <button className="relative p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
              FM
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-5xl mx-auto space-y-8 pb-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Welcome back, Frontier Mind</h1>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">Here's what's happening in the hub today.</p>
              </div>
              <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-emerald-500/20">
                <Plus className="w-4 h-4" /> New Project
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Active Projects', value: '12', trend: '+2 this week' },
                { label: 'Mentoring Hours', value: '48h', trend: 'Top 10% mentor' },
                { label: 'Portfolio Views', value: '1,240', trend: '+15% from last month' },
              ].map((stat, i) => (
                <div key={i} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm hover:border-emerald-500/30 transition-colors">
                  <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.label}</p>
                  <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mt-2">{stat.value}</p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 font-medium bg-emerald-50 dark:bg-emerald-500/10 inline-block px-2 py-1 rounded-md">{stat.trend}</p>
                </div>
              ))}
            </div>

            {/* Recent Portfolios / Activity */}
            <div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-emerald-500" /> Discover Portfolios
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Mural Architecture", type: "Design", author: "Patrick K.", bg: "bg-emerald-500/10" },
                  { title: "Nyamirambo Soundscapes", type: "Audio", author: "Norren M.", bg: "bg-blue-500/10" },
                  { title: "Sustainable Fashion line", type: "Fashion", author: "Noella R.", bg: "bg-amber-500/10" }
                ].map((item, i) => (
                  <div key={i} className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-colors cursor-pointer shadow-sm">
                    <div className={`h-40 ${item.bg} relative overflow-hidden flex items-center justify-center`}>
                      <ImageIcon className="w-10 h-10 text-zinc-400/50 dark:text-zinc-600/50 group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{item.title}</h3>
                        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-full">{item.type}</span>
                      </div>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-2">Exploring urban textures and systemic documentation inside the local infrastructure.</p>
                      <div className="mt-4 flex items-center gap-2 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                        <div className="w-6 h-6 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-[10px] font-bold text-zinc-500 dark:text-zinc-400">{item.author[0]}</div>
                        <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">{item.author}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
