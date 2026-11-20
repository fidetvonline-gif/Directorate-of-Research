import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function GlobalSearch({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/publications?search=${encodeURIComponent(query)}`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-24 px-4">
      <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl p-6 relative">
        <button onClick={onClose} className="absolute right-6 top-6 text-gray-400 hover:text-gray-600">
          <X className="h-6 w-6" />
        </button>
        <form onSubmit={handleSearch} className="flex items-center space-x-4 border-b border-gray-100 pb-4">
          <Search className="h-6 w-6 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search research, publications, journals, and books..."
            className="w-full text-lg outline-none bg-transparent"
            autoFocus
          />
        </form>
        <div className="pt-4 text-xs text-gray-400">
          Press Enter to search across Federal Polytechnic Ukana repository.
        </div>
      </div>
    </div>
  );
}
