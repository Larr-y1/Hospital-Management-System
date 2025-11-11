import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../services/auth";
import { createPageUrl } from "../utils";
import { 
  ParkingCircle, 
  LayoutDashboard, 
  Users, 
  ScanLine, 
  BarChart3, 
  ArrowRight,
  Building2,
  Shield,
  UserCircle
} from "lucide-react";

const Welcome = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
    setLoading(false);
  };

  const getQuickActions = () => {
    if (!user) return [];
    
    switch (user.user_type) {
      case "admin":
        return [
          {
            title: "Dashboard",
            description: "View real-time parking statistics and insights",
            icon: LayoutDashboard,
            color: "from-blue-500 to-blue-600",
            url: createPageUrl("AdminDashboard")
          },
          {
            title: "Manage Staff",
            description: "Add and manage hospital staff members",
            icon: Users,
            color: "from-purple-500 to-purple-600",
            url: createPageUrl("StaffManagement")
          },
          {
            title: "Parking Lots",
            description: "Configure parking lots and slot allocations",
            icon: Building2,
            color: "from-green-500 to-green-600",
            url: createPageUrl("ParkingManagement")
          },
          {
            title: "Reports",
            description: "Generate comprehensive usage reports",
            icon: BarChart3,
            color: "from-orange-500 to-orange-600",
            url: createPageUrl("Reports")
          }
        ];
      case "security":
        return [
          {
            title: "Guard Panel",
            description: "Scan QR codes and manage entry/exit",
            icon: ScanLine,
            color: "from-blue-500 to-blue-600",
            url: createPageUrl("GuardPanel")
          },
          {
            title: "Active Sessions",
            description: "Monitor currently parked vehicles",
            icon: Shield,
            color: "from-green-500 to-green-600",
            url: createPageUrl("ActiveSessions")
          }
        ];
      case "staff":
        return [
          {
            title: "My Parking",
            description: "View your parking information and QR code",
            icon: ParkingCircle,
            color: "from-blue-500 to-blue-600",
            url: createPageUrl("StaffPortal")
          },
          {
            title: "My Profile",
            description: "Update your information",
            icon: UserCircle,
            color: "from-purple-500 to-purple-600",
            url: createPageUrl("Profile")
          }
        ];
      default:
        return [];
    }
  };

  const getRoleInfo = () => {
    if (!user) return { 
      title: "Welcome", 
      description: "Hospital Parking Management System",
      icon: ParkingCircle
    };
    
    switch (user.user_type) {
      case "admin":
        return {
          title: "Administrator Portal",
          description: "Manage the entire parking system, staff, and generate reports",
          icon: Shield
        };
      case "security":
        return {
          title: "Security Guard Panel",
          description: "Control vehicle entry and exit at the parking gates",
          icon: Shield
        };
      case "staff":
        return {
          title: "Staff Portal",
          description: "Access your parking information and history",
          icon: UserCircle
        };
      default:
        return { 
          title: "Welcome", 
          description: "Hospital Parking Management System",
          icon: ParkingCircle
        };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const roleInfo = getRoleInfo();
  const RoleIcon = roleInfo.icon;
  const quickActions = getQuickActions();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 py-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-2xl mb-4">
            <ParkingCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            Hospital Parking Management
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Streamlined parking management for hospital staff across all facilities
          </p>
        </div>

        {user ? (
          <>
            {/* User Role Section */}
            <div className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-white shadow-xl rounded-lg p-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <RoleIcon className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">{roleInfo.title}</h2>
                  <p className="text-slate-600 mt-1">{roleInfo.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-sm text-slate-500">Logged in as:</span>
                    <span className="text-sm font-medium text-slate-900">{user.full_name || user.username}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            {quickActions.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Quick Actions</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <div
                        key={action.title}
                        className="group bg-white hover:shadow-2xl transition-all duration-300 cursor-pointer  hover:border-blue-300 rounded-lg overflow-hidden relative"
                        onClick={() => navigate(action.url)}
                      >
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${action.color} opacity-10 transform translate-x-8 -translate-y-8 rounded-full group-hover:scale-150 transition-transform duration-300`} />
                        <div className="p-6 relative z-10">
                          <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${action.color} shadow-lg`}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300" />
                          </div>
                          <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {action.title}
                          </h3>
                          <p className="text-slate-600 text-sm">
                            {action.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        ) : (
          /* Login Prompt */
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 shadow-xl rounded-lg p-8">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-2xl font-bold">
                <Shield className="w-6 h-6 text-blue-600" />
                Please Login to Continue
              </div>
              <p className="text-slate-600">You need to be logged in to access the parking system</p>
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                Login Now
              </button>
            </div>
          </div>
        )}

        {/* Features Overview */}
        <div className="grid md:grid-cols-3 gap-6 pt-8">
          <div className="bg-white text-center shadow-lg rounded-lg p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ScanLine className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">QR Code Access</h3>
            <p className="text-sm text-slate-600">
              Automated entry and exit using secure QR code scanning
            </p>
          </div>

          <div className="bg-white text-center shadow-lg rounded-lg p-6">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Multiple Locations</h3>
            <p className="text-sm text-slate-600">
              Manage parking across TRI, Admin Block, IMIC, and more
            </p>
          </div>

          <div className="bg-white text-center shadow-lg rounded-lg p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Real-time Analytics</h3>
            <p className="text-sm text-slate-600">
              Monitor utilization and generate comprehensive reports
            </p>
          </div>
        </div>

                {/* System Stats Footer */}
        {user?.user_type === "admin" && (
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white border-0 shadow-lg rounded-lg p-6 border-2 border-slate-200">
            <h3 className="text-lg font-semibold text-slate-300 mb-4">System Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">--</div>
                <div className="text-sm text-slate-400">Total Staff</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">--</div>
                <div className="text-sm text-slate-400">Active Sessions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">--</div>
                <div className="text-sm text-slate-400">Parking Lots</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">--</div>
                <div className="text-sm text-slate-400">Total Slots</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Welcome;