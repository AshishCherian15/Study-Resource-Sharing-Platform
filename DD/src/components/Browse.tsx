import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchWithAuth } from '../api';
import { Resource } from '../types';
import { Search, Download, Book, ExternalLink } from 'lucide-react';

export default function Browse() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWithAuth('/resources').then(data => {
      setResources(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const subjects = Array.from(new Set(resources.map(r => r.subject)));

  const filtered = resources.filter(r => {
    const matchSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || r.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchSubject = selectedSubject ? r.subject === selectedSubject : true;
    return matchSearch && matchSubject;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-poppins font-extrabold text-gray-900 mb-4">Discover Resources</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">Find notes, study guides, and helpful links shared by the community.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input 
            type="text" 
            className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all shadow-sm"
            placeholder="Search by title, keyword, or description..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="px-4 py-3 border border-gray-200 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-primary outline-none min-w-[200px]"
          value={selectedSubject}
          onChange={e => setSelectedSubject(e.target.value)}
        >
          <option value="">All Subjects</option>
          {subjects.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-500">Loading resources...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <Book className="mx-auto h-12 w-12 text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No resources found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your search terms or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(res => (
            <div key={res.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all group flex flex-col h-full">
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-primary">
                    {res.subject}
                  </span>
                  <span className="text-xs text-gray-400">{new Date(res.uploadDate).toLocaleDateString()}</span>
                </div>
                <h3 className="text-xl font-bold font-poppins text-gray-900 mb-2 line-clamp-2">{res.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">{res.description}</p>
                <div className="flex items-center gap-2 mt-auto">
                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                    {res.uploadedBy.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-gray-500">{res.uploadedBy.name}</span>
                </div>
              </div>
              <div className="border-t border-gray-100 p-4 bg-gray-50 group-hover:bg-primary/5 transition-colors">
                <Link 
                  to={`/resource/${res.id}`}
                  className="flex items-center justify-center w-full text-primary font-medium hover:text-primary-dark"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
