import React, { useState } from 'react';
import { BookOpen, FileText, Download, Search, Filter, Lock, Eye, Sparkles, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Resource, ResourceCategory } from '../types';

export const Resources: React.FC = () => {
  const { resources, isAdmin, settings } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Notes', 'PDFs', 'Books', 'Articles'];

  // Filter public vs admin visibility + search + category
  const filteredResources = resources.filter((res) => {
    // Visibility filter
    if (res.visibility === 'admin' && !isAdmin) return false;

    // Category filter
    if (selectedCategory !== 'All' && res.category !== selectedCategory) return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = res.title.toLowerCase().includes(q);
      const matchDesc = res.description.toLowerCase().includes(q);
      const matchCat = res.category.toLowerCase().includes(q);
      return matchTitle || matchDesc || matchCat;
    }

    return true;
  });

  if (settings.section_visibility.resources === false) return null;

  return (
    <section id="resources" className="py-20 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Geomatics Library</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Study Resources & Field Guides
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Access curated lecture notes, surveying procedure manuals, GIS books, and research articles.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-slate-900/50 border border-slate-800 p-4 rounded-2xl shadow-lg">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20'
                    : 'bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search notes, manuals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Resource Cards */}
        {filteredResources.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/30 border border-slate-800 rounded-2xl space-y-3">
            <FileText className="w-12 h-12 text-slate-600 mx-auto" />
            <p className="text-slate-300 font-semibold text-base">No resources found</p>
            <p className="text-xs text-slate-500">Try adjusting your search terms or category filter.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-slate-900/40 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-slate-950/20 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-mono font-semibold">
                      {resource.category}
                    </span>

                    {resource.visibility === 'admin' && (
                      <span className="px-2.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-mono flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        <span>Admin Only</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                    {resource.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {resource.description}
                  </p>
                </div>

                {/* Footer Details */}
                <div className="pt-5 mt-5 border-t border-slate-800 flex items-center justify-between">
                  <div className="text-[11px] text-slate-500 font-mono">
                    <span>{resource.file_type?.toUpperCase() || 'PDF'}</span>
                    <span className="mx-1.5">•</span>
                    <span>{resource.file_size || '2.0 MB'}</span>
                  </div>

                  <a
                    href={resource.file_url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-500 text-xs font-semibold shadow-md shadow-blue-900/20 transition-all duration-200"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
