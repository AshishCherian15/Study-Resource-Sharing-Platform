import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { fetchWithAuth } from '../api';
import { Resource } from '../types';
import { FileText, Download, Users, Layers, UploadCloud } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWithAuth('/resources').then(data => {
      setResources(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const myResources = resources.filter(r => r.uploadedBy.id === user?.id);
  const subjects = new Set(resources.map(r => r.subject)).size;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-poppins font-bold text-gray-900">Welcome back, {user?.name.split(' ')[0]}!</h1>
          <p className="text-gray-600 mt-1">Here is a summary of the platform's activity.</p>
        </div>
        <Link to="/upload" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-lg font-medium transition-colors w-fit">
          <UploadCloud size={20} />
          Upload New Resource
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-4 bg-indigo-50 text-primary rounded-xl"><FileText size={32} /></div>
          <div><p className="text-gray-500 font-medium">Total Resources</p><p className="text-3xl font-bold text-gray-900">{resources.length}</p></div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-4 bg-emerald-50 text-secondary rounded-xl"><Layers size={32} /></div>
          <div><p className="text-gray-500 font-medium">Unique Subjects</p><p className="text-3xl font-bold text-gray-900">{subjects}</p></div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-4 bg-amber-50 text-accent-amber rounded-xl"><UploadCloud size={32} /></div>
          <div><p className="text-gray-500 font-medium">Your Uploads</p><p className="text-3xl font-bold text-gray-900">{myResources.length}</p></div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h3 className="font-poppins font-semibold text-lg text-gray-900">Your Recent Uploads</h3>
          <Link to="/browse" className="text-primary hover:text-primary-dark font-medium text-sm">View All Resources &rarr;</Link>
        </div>
        <div className="divide-y divide-gray-100">
          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading your resources...</div>
          ) : myResources.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                <FileText size={24} />
              </div>
              <p className="text-gray-500 font-medium">You haven't uploaded any resources yet.</p>
            </div>
          ) : (
            myResources.slice(0, 5).map(res => (
              <div key={res.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 text-accent-sky rounded-lg"><FileText size={20} /></div>
                  <div>
                    <h4 className="font-medium text-gray-900">{res.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{res.subject} • {new Date(res.uploadDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <a href={res.fileUrl} target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-primary hover:bg-indigo-50 rounded-full transition-colors hidden sm:flex">
                  <Download size={20} />
                </a>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
