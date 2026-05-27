import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LogOut, Sun, Moon, LayoutDashboard, FileText, BarChart2, BookOpen } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Layout: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'ADMIN';

  const navItems = isAdmin 
    ? [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Quizzes', path: '/admin/quizzes', icon: FileText },
        { name: 'Analytics', path: '/admin/analytics', icon: BarChart2 },
      ]
    : [
        { name: 'Available Quizzes', path: '/', icon: BookOpen },
        { name: 'My Attempts', path: '/attempts', icon: FileText },
      ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-app-bg dark:bg-app-bg-dark">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <Link to="/" className="text-xl font-bold text-primary-700 dark:text-primary-400 flex items-center gap-2">
            <span className="bg-primary-600 text-white p-1 rounded-md shadow-sm">QG</span>
            QuizGen
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                location.pathname === item.path
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300 flex items-center justify-center font-bold">
              {user?.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate dark:text-slate-200">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.role}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between gap-2">
            <Button variant="ghost" size="sm" onClick={toggleTheme} className="flex-1">
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="flex-1 text-red-500 hover:text-red-600">
              <LogOut size={18} />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
