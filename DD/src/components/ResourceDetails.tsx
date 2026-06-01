import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchWithAuth } from '../api';
import { Resource } from '../types';
import { FileText, Download, ExternalLink, ArrowLeft, Calendar, User, Tag } from 'lucide-react';

import { pdfjs, Document, Page } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function ResourceDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [resource, setResource] = useState<Resource | null>(null);
  const [loading, setLoading] = useState(true);
  const [numPages, setNumPages] = useState<number | null>(null);

  useEffect(() => {
    fetchWithAuth('/resources').then(data => {
      const found = data.find((r: Resource) => r.id === id);
      setResource(found || null);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  if (loading) return <div className="text-center py-20 text-gray-500">Loading details...</div>;
  if (!resource) return <div className="text-center py-20 text-gray-500">Resource not found.</div>;

  const isPdf = resource.fileType === 'pdf' || resource.fileUrl.toLowerCase().endsWith('.pdf');
  const isImage = resource.fileUrl.match(/\.(jpeg|jpg|gif|png|webp)$/i) != null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-gray-500 hover:text-primary transition-colors mb-8 font-medium">
        <ArrowLeft size={20} /> Go Back
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-100 to-sky-50"></div>
        <div className="px-8 pb-10">
          <div className="relative flex justify-between items-start">
            <div className="-mt-12 bg-white rounded-2xl p-4 shadow-md border border-gray-100 w-fit mb-6">
              <FileText className="w-12 h-12 text-primary" />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-indigo-50 text-primary">
                <Tag size={16} /> {resource.subject}
              </span>
            </div>
          </div>

          <h1 className="text-4xl font-poppins font-bold text-gray-900 mb-6">{resource.title}</h1>
          
          <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-8 border-b border-gray-100 pb-8">
            <div className="flex items-center gap-2">
              <User size={18} />
              <span>Uploaded by <strong>{resource.uploadedBy.name}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{new Date(resource.uploadDate).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
            <div className="lg:col-span-1 prose max-w-none text-gray-700">
              <h3 className="text-lg font-semibold font-poppins text-gray-900 mb-3">Description</h3>
              <p className="whitespace-pre-line leading-relaxed">{resource.description}</p>
              
              <div className="pt-6 mt-6 border-t border-gray-100">
                <a 
                  href={resource.fileUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex w-full justify-center items-center gap-3 py-4 px-6 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold transition-transform transform hover:-translate-y-0.5 shadow-md"
                >
                  {resource.fileType === 'link' ? <><ExternalLink size={24} /> Open External Link</> : <><Download size={24} /> Download File</>}
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              {(isPdf || isImage) ? (
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-gray-50 flex flex-col h-[600px] shadow-sm">
                  <div className="bg-gray-100 px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-600 font-poppins">Document Preview</span>
                    <a href={resource.fileUrl} target="_blank" rel="noreferrer" className="text-primary hover:text-primary-dark text-sm font-medium flex items-center gap-1">
                      <ExternalLink size={16} /> Open Full
                    </a>
                  </div>
                  {isImage ? (
                    <div className="flex-1 p-4 flex items-center justify-center overflow-auto bg-gray-100">
                      <img src={resource.fileUrl} alt={resource.title} className="max-w-full max-h-full object-contain rounded-lg shadow-sm" />
                    </div>
                  ) : (
                    <div className="flex-1 overflow-auto bg-gray-200">
                      <Document 
                        file={resource.fileUrl} 
                        onLoadSuccess={onDocumentLoadSuccess}
                        loading={<div className="text-center py-10 text-gray-500 font-medium">Loading Document Preview...</div>}
                        error={
                          <div className="text-center py-12 px-6 flex flex-col items-center">
                            <FileText className="text-gray-400 w-12 h-12 mb-3" />
                            <p className="text-gray-600 font-medium mb-3">Unable to load the document preview.</p>
                            <p className="text-sm text-gray-500 mb-6">This could be due to a Cross-Origin (CORS) restriction from the external site.</p>
                            <a href={resource.fileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-6 py-2.5 font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                              <Download size={18} /> Download or Open Directly
                            </a>
                          </div>
                        }
                      >
                        {Array.from(new Array(numPages || 0), (el, index) => (
                          <div key={`page_${index + 1}`} className="mb-4 shadow-sm relative w-fit mx-auto first:mt-4">
                            <Page 
                              pageNumber={index + 1} 
                              renderTextLayer={true} 
                              renderAnnotationLayer={true}
                              className="mx-auto border border-gray-200 shadow-md" 
                              width={600}
                            />
                            <p className="text-xs text-gray-400 text-center mt-2 font-medium">Page {index + 1} of {numPages}</p>
                          </div>
                        ))}
                      </Document>
                    </div>
                  )}
                </div>
              ) : (
                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-gray-50 flex flex-col h-[400px] shadow-sm justify-center items-center text-center p-8">
                  <FileText className="w-16 h-16 text-gray-300 mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">No Preview Available</h4>
                  <p className="text-gray-500 max-w-sm mb-6">This file format doesn't support built-in preview. You can read the description or download the file directly.</p>
                  <a href={resource.fileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-6 py-3 font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                    <Download size={20} /> Download to View
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
