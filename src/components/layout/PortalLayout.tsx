import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User, 
  CreditCard, 
  BookOpen, 
  FileText, 
  Bell, 
  LogOut, 
  Menu, 
  X,
  ChevronRight,
  GraduationCap,
  Users,
  UserCheck,
  Building2,
  Newspaper,
  Calendar,
  FileCheck,
  UserPlus,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuGroup,
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

interface PortalLayoutProps {
  children: React.ReactNode;
  role: 'student' | 'lecturer' | 'admin';
  userName: string;
}

export default function PortalLayout({ children, role, userName }: PortalLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    const saved = localStorage.getItem('sidebar_open');
    return saved !== null ? JSON.parse(saved) : true;
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    const newState = !isSidebarOpen;
    setIsSidebarOpen(newState);
    localStorage.setItem('sidebar_open', JSON.stringify(newState));
  };

  const handleLogout = async () => {
    sessionStorage.removeItem('demo_user');
    await supabase.auth.signOut();
    navigate('/login');
  };

  const menuItems = {
    student: [
      { name: 'Dashboard', href: '/student', icon: LayoutDashboard },
      { name: 'Bio Data', href: '/student/profile', icon: User },
      { name: 'School Fees', href: '/student/fees', icon: CreditCard },
      { name: 'Course Registration', href: '/student/registration', icon: BookOpen },
      { name: 'Results', href: '/student/results', icon: FileText },
    ],
    lecturer: [
      { name: 'Dashboard', href: '/lecturer', icon: LayoutDashboard },
      { name: 'Assigned Courses', href: '/lecturer/courses', icon: BookOpen },
      { name: 'Result Management', href: '/lecturer/results', icon: FileText },
    ],
    admin: [
      { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
      { name: 'Students', href: '/admin/students', icon: Users },
      { name: 'Lecturers', href: '/admin/lecturers', icon: UserCheck },
      { name: 'Courses', href: '/admin/courses', icon: BookOpen },
      { name: 'Admissions', href: '/admin/admissions', icon: UserPlus },
      { name: 'Academic Sessions', href: '/admin/sessions', icon: Calendar },
      { name: 'Fees Schedule', href: '/admin/fees', icon: CreditCard },
      { name: 'Results Approval', href: '/admin/results-approval', icon: FileCheck },
      { name: 'News & Events', href: '/admin/news', icon: Newspaper },
      { name: 'Payments', href: '/admin/payments', icon: CreditCard },
      { name: 'Payment Settings', href: '/admin/payment-settings', icon: Settings },
      { name: 'Bio Data', href: '/admin/profile', icon: User },
    ]
  };

  const currentMenu = menuItems[role] || [];

  return (
    <div className="flex h-screen bg-[#F8F9FA] overflow-hidden font-sans">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 bg-white border-r border-gray-200 transition-all duration-300 ease-in-out z-50 lg:relative",
          isSidebarOpen ? "w-64" : "w-20",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="h-16 flex items-center px-6 border-b border-gray-100">
            <Link to="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-brand-primary shrink-0" />
              {isSidebarOpen && <span className="font-bold text-lg tracking-tight text-brand-text">Ukana Portal</span>}
            </Link>
          </div>

          <ScrollArea className="flex-grow py-4 px-3">
            <nav className="space-y-1">
              {currentMenu.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center px-3 py-2 rounded-lg transition-colors group",
                      isActive 
                        ? "bg-brand-primary/10 text-brand-primary" 
                        : "text-brand-text/70 hover:bg-gray-100 hover:text-brand-text"
                    )}
                  >
                    <item.icon className={cn(
                      "h-5 w-5 shrink-0",
                      isActive ? "text-brand-primary" : "text-brand-text/40 group-hover:text-brand-text/70"
                    )} />
                    {isSidebarOpen && (
                      <span className="ml-3 text-sm font-medium">{item.name}</span>
                    )}
                    {isSidebarOpen && isActive && (
                      <ChevronRight className="ml-auto h-4 w-4" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </ScrollArea>

          <div className="p-4 border-t border-gray-100">
            <button
              onClick={handleLogout}
              className={cn(
                "flex items-center w-full px-3 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors",
                !isSidebarOpen && "justify-center"
              )}
            >
              <LogOut className="h-5 w-5 shrink-0" />
              {isSidebarOpen && <span className="ml-3">Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-grow flex flex-col overflow-hidden min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 shrink-0 z-40">
          <div className="flex items-center space-x-2 md:space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                } else {
                  toggleSidebar();
                }
              }}
              className="text-brand-text/50 hover:bg-gray-100 rounded-xl"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="text-base md:text-lg font-bold text-brand-text tracking-tight capitalize">
              {role} <span className="text-brand-primary">Portal</span>
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-brand-text/50 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" className="flex items-center space-x-2 px-2 focus-visible:ring-0">
                    <span className="h-8 w-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                      {userName.charAt(0).toUpperCase()}
                    </span>
                    <span className="hidden md:block text-left">
                      <span className="text-sm font-medium text-brand-text leading-none block">{userName}</span>
                      <span className="text-xs text-brand-text/50 mt-1 capitalize block">{role}</span>
                    </span>
                  </Button>
                }
              />
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate(`/${role}/profile`)}>
                  <User className="mr-2 h-4 w-4" /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-grow overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
