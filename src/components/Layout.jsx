import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { createPageUrl } from "../utils"; 
import { auth } from "../services/auth";
import { 
  LayoutDashboard, 
  Users, 
  ParkingCircle, 
  ScanLine, 
  BarChart3, 
  UserCircle,
  LogOut,
  Menu,
  Building2,
  Car,
  Home,
  HelpCircle,
  Info,
  X
} from "lucide-react";

const Button = ({ children, onClick, className, ...props }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-md transition-colors duration-200 ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await auth.getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      console.error("Not logged in");
    }
  };

  const handleLogout = async () => {
    await auth.logout();
    navigate('/login');
  };

  const commonNavItems = [
    { title: "Home", url: createPageUrl("Home"), icon: Home }
  ];

  const adminNavItems = [
    { title: "Dashboard", url: createPageUrl("AdminDashboard"), icon: LayoutDashboard },
    { title: "Staff Management", url: createPageUrl("StaffManagement"), icon: Users },
    { title: "Parking Lots", url: createPageUrl("ParkingManagement"), icon: Building2 },
    { title: "Reports", url: createPageUrl("Reports"), icon: BarChart3 },
  ];

  const securityNavItems = [
    { title: "Guard Panel", url: createPageUrl("GuardPanel"), icon: ScanLine },
    { title: "Active Sessions", url: createPageUrl("ActiveSessions"), icon: Car },
  ];

  const staffNavItems = [
    { title: "My Parking", url: createPageUrl("StaffPortal"), icon: ParkingCircle },
    { title: "My Profile", url: createPageUrl("Profile"), icon: UserCircle },
  ];

  const supportNavItems = [
    { title: "Help Guide", url: createPageUrl("Help"), icon: HelpCircle },
    { title: "About System", url: createPageUrl("About"), icon: Info },
  ];

  const getMainNavItems = () => {
    if (!user) return [];
    switch (user.user_type) {
      case "admin":
        return adminNavItems;
      case "security":
        return securityNavItems;
      case "staff":
        return staffNavItems;
      default:
        return [];
    }
  };

  const NavLink = ({ item }) => {
    const isActive = location.pathname === item.url;
    const Icon = item.icon;
    
    return (
      <Link
        to={item.url}
        onClick={() => setSidebarOpen(false)}
        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
          isActive 
            ? 'bg-blue-50 text-blue-700 shadow-sm font-medium' 
            : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700'
        }`}
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
        <span>{item.title}</span>
      </Link>
    );
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
              <ParkingCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Hospital Parking</h2>
              <p className="text-xs text-slate-500">Management System</p>
            </div>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Home */}
        <div>
          {commonNavItems.map((item) => (
            <NavLink key={item.title} item={item} />
          ))}
        </div>

        {user && (
          <>
            <div className="border-t border-slate-200 pt-4">
              <div className="px-4 mb-3">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {user.user_type === "admin" && "Admin Menu"}
                  {user.user_type === "security" && "Security Menu"}
                  {user.user_type === "staff" && "Staff Menu"}
                </p>
              </div>
              <div className="space-y-1">
                {getMainNavItems().map((item) => (
                  <NavLink key={item.title} item={item} />
                ))}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <div className="px-4 mb-3">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Support
                </p>
              </div>
              <div className="space-y-1">
                {supportNavItems.map((item) => (
                  <NavLink key={item.title} item={item} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200">
        {user ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3 px-2">
              <div className="w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center">
                <UserCircle className="w-6 h-6 text-slate-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-900 text-sm truncate">{user.full_name}</p>
                <p className="text-xs text-slate-500 capitalize">{user.user_type}</p>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 text-slate-600 hover:text-red-600 hover:bg-red-50 border border-slate-200"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>

            </Button>
          </div>
        ) : (
          <Button
            onClick={() => navigate('/login')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Login
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 border-r border-slate-200 bg-white shadow-sm">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <aside 
            className="w-64 h-full bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 lg:hidden sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="hover:bg-slate-100 p-2 rounded-lg transition-colors duration-200"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <ParkingCircle className="w-5 h-5 text-blue-600" />
              <h1 className="text-lg font-semibold text-slate-900">Hospital Parking</h1>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}