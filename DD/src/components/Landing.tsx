import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { BookOpen, Share2, Download, Search, Upload } from 'lucide-react';

export default function Landing() {
  const { user, loading } = useAuth();
  
  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-8 text-center lg:text-left">
          <h1 className="font-poppins text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Elevate your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-sky">academic</span> journey.
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
            A collaborative community where students share notes, resources, and knowledge. Ace your exams together.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Link to="/auth" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-lg shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] transition-all transform hover:-translate-y-0.5">
              Get Started
            </Link>
            <Link to="/browse" className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 rounded-full font-bold text-lg transition-all">
              Browse Resources
            </Link>
          </div>
        </div>
        
        <div className="flex-1 w-full max-w-lg relative">
          <div className="absolute top-0 -left-4 w-72 h-72 bg-secondary opacity-20 rounded-full mix-blend-multiply filter blur-2xl animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-accent-amber opacity-20 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-accent-sky opacity-20 rounded-full mix-blend-multiply filter blur-2xl animate-blob animation-delay-4000"></div>
          
          <div className="relative bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <BookOpen className="text-primary" />
              </div>
              <div>
                <h3 className="font-poppins font-semibold text-gray-900">Calculus II Notes</h3>
                <p className="text-sm text-gray-500">Uploaded by Sarah J.</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-100 rounded-full w-3/4"></div>
              <div className="h-4 bg-gray-100 rounded-full w-full"></div>
              <div className="h-4 bg-gray-100 rounded-full w-5/6"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="w-full bg-white border-y border-gray-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins text-3xl font-bold text-gray-900">Everything you need to succeed</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Upload, title: 'Upload & Store', desc: 'Securely upload your well-structured notes and PDFs.' },
              { icon: Search, title: 'Search & Discover', desc: 'Find exactly what you need with robust category filtering.' },
              { icon: Download, title: 'Download Instantly', desc: 'Access course materials seamlessly, entirely for free.' }
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-primary">
                  <f.icon size={32} />
                </div>
                <h4 className="font-poppins font-bold text-xl text-gray-900 mb-2">{f.title}</h4>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
