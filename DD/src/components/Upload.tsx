import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchWithAuth } from '../api';
import { UploadCloud, Link as LinkIcon, FileCheck } from 'lucide-react';

export default function Upload() {
  const [formData, setFormData] = useState({ title: '', subject: '', description: '', link: '' });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadType, setUploadType] = useState<'file' | 'link'>('file');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('subject', formData.subject);
      data.append('description', formData.description);
      
      if (uploadType === 'link') {
        data.append('link', formData.link);
      } else if (file) {
        data.append('file', file);
      } else {
        throw new Error('Please select a file or provide a link');
      }

      const token = localStorage.getItem('token');
      const res = await fetch('/api/resources', {
        method: 'POST',
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: data
      });

      if (!res.ok) throw new Error('Upload failed');
      
      navigate('/dashboard');
    } catch (err: any) {
      alert(err.message || 'An error occurred during upload.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-poppins font-bold text-gray-900 mb-2">Upload Resource</h1>
        <p className="text-gray-500 mb-8">Share your notes or useful links with the community.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex bg-gray-50 p-1 rounded-lg border border-gray-200">
            <button type="button" onClick={() => setUploadType('file')} className={`flex-1 py-2 text-sm font-medium rounded-md flex items-center justify-center gap-2 transition-colors ${uploadType === 'file' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
              <UploadCloud size={18} /> File Upload
            </button>
            <button type="button" onClick={() => setUploadType('link')} className={`flex-1 py-2 text-sm font-medium rounded-md flex items-center justify-center gap-2 transition-colors ${uploadType === 'link' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
              <LinkIcon size={18} /> External Link
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input required type="text" className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. Intro to ML Notes" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input required type="text" className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} placeholder="e.g. Computer Science" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea required rows={3} className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Briefly describe what this resource covers..." />
          </div>

          {uploadType === 'link' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">URL / Link</label>
              <input required type="url" className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})} placeholder="https://..." />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">File</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer relative">
                <div className="space-y-1 text-center">
                  {file ? <FileCheck className="mx-auto h-12 w-12 text-secondary" /> : <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />}
                  <div className="flex text-sm text-gray-600 justify-center">
                    <label htmlFor="file-upload" className="relative cursor-pointer bg-transparent rounded-md font-medium text-primary hover:text-primary-dark focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                      <span>{file ? file.name : 'Upload a file'}</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={e => setFile(e.target.files?.[0] || null)} required={uploadType === 'file'} />
                    </label>
                  </div>
                  <p className="text-xs text-gray-500">PDF, DOCX, or Images up to 10MB</p>
                </div>
              </div>
            </div>
          )}

          <button disabled={loading} type="submit" className="w-full py-3 px-4 bg-primary text-white rounded-lg font-bold hover:bg-primary-dark transition-all disabled:opacity-70 mt-6 flex justify-center">
            {loading ? 'Uploading...' : 'Share Resource'}
          </button>
        </form>
      </div>
    </div>
  );
}
