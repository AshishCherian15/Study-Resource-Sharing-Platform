import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut, Upload, User as UserIcon, LayoutDashboard, Search, ShieldAlert } from 'lucide-react';
import { useAuth } from '../AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-light)] font-roboto text-gray-800 flex flex-col">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent-sky)] text-white p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform">
                  <BookOpen size={24} />
                </div>
                <span className="font-poppins font-bold text-xl text-gray-900 tracking-tight">StudyShare</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-1 sm:space-x-4">
              {user ? (
                <>
                  <Link to="/browse" className="hidden sm:flex text-gray-600 hover:text-[var(--color-primary)] px-3 py-2 rounded-md text-sm font-medium transition-colors items-center gap-2">
                    <Search size={18} /> Browse
                  </Link>
                  <Link to="/upload" className="hidden sm:flex text-gray-600 hover:text-[var(--color-primary)] px-3 py-2 rounded-md text-sm font-medium transition-colors items-center gap-2">
                    <Upload size={18} /> Upload
                  </Link>
                  <Link to="/dashboard" className="text-gray-600 hover:text-[var(--color-primary)] px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2">
                    <LayoutDashboard size={18} /> <span className="hidden sm:inline">Dashboard</span>
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="text-amber-600 hover:text-amber-700 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2">
                      <ShieldAlert size={18} /> <span className="hidden sm:inline">Admin</span>
                    </Link>
                  )}
                  <div className="relative ml-3 group">
                    <button className="flex items-center gap-2 text-sm font-medium text-gray-700 bg-gray-50 px-3 py-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors">
                      <UserIcon size={16} />
                      <span className="hidden sm:inline">{user.name.split(' ')[0]}</span>
                    </button>
                    <div className="absolute right-0 w-48 mt-2 origin-top-right bg-white border border-gray-100 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                      <div className="py-1">
                        <button onClick={handleLogout} className="flex px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full items-center gap-2 text-left">
                          <LogOut size={16} /> Sign out
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <Link to="/auth" className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent-sky)] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:shadow-md transition-all">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow w-full">
        <Outlet />
      </main>
      
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 font-poppins">
            &copy; {new Date().getFullYear()} StudyShare Platform. Empowering students universally.
          </p>
        </div>
      </footer>
    </div>
  );
}
