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
  UserCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  Activity,
  UserPlus
} from "lucide-react";

export default function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingRole, setUpdatingRole] = useState(false);
  const [message, setMessage] = useState(null);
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



  const handleRoleChange = async (newRole) => {
    if (!newRole) return;
    
    setMessage({ type: "info", text: "Logging out to update role..." });
    
    // Log out the user
    auth.logout();
    
    // Redirect to login with the selected role
    setTimeout(() => {
      navigate('/login', { 
        state: { 
          selectedRole: newRole,
          message: "Please log in again to confirm your role change"
        } 
      });
    }, 2000);
  };

  const handleGetStarted = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    // If no role set, prompt them to select
    if (!user.user_type) {
      setMessage({ type: "info", text: "Please select your role below to continue" });
      return;
    }

    // Navigate based on role
    switch (user.user_type) {
      case "admin":
        navigate(createPageUrl("AdminDashboard"));
        break;
      case "security":
        navigate(createPageUrl("GuardPanel"));
        break;
      case "staff":
        navigate(createPageUrl("StaffPortal"));
        break;
      default:
        setMessage({ type: "info", text: "Please select your role first" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const getQuickActions = () => {
    if (!user || !user.user_type) return [];
    
    switch (user.user_type) {
      case "admin":
        return [
          {
            title: "Dashboard",
            description: "View real-time parking statistics",
            icon: LayoutDashboard,
            color: "from-blue-500 to-blue-600",
            url: createPageUrl("AdminDashboard")
          },
          {
            title: "Staff Management",
            description: "Manage hospital staff members",
            icon: Users,
            color: "from-purple-500 to-purple-600",
            url: createPageUrl("StaffManagement")
          },
          {
            title: "Parking Lots",
            description: "Configure parking lots and slots",
            icon: Building2,
            color: "from-green-500 to-green-600",
            url: createPageUrl("ParkingManagement")
          },
          {
            title: "Reports",
            description: "Generate usage reports",
            icon: BarChart3,
            color: "from-orange-500 to-orange-600",
            url: createPageUrl("Reports")
          }
        ];
      case "security":
        return [
          {
            title: "Guard Panel",
            description: "Scan QR codes for entry/exit",
            icon: ScanLine,
            color: "from-blue-500 to-blue-600",
            url: createPageUrl("GuardPanel")
          },
          {
            title: "Active Sessions",
            description: "Monitor parked vehicles",
            icon: Activity,
            color: "from-green-500 to-green-600",
            url: createPageUrl("ActiveSessions")
          }
        ];
      case "staff":
        return [
          {
            title: "My Parking",
            description: "View your parking info",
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
    if (!user || !user.user_type) {
      return { 
        title: "Welcome to Hospital Parking", 
        description: "Please select your role to get started",
        icon: ParkingCircle,
        gradient: "from-slate-600 to-slate-700"
      };
    }
    
    switch (user.user_type) {
      case "admin":
        return {
          title: "Administrator Dashboard",
          description: "Complete system management and oversight",
          icon: Shield,
          gradient: "from-blue-600 to-blue-700"
        };
      case "security":
        return {
          title: "Security Control Panel",
          description: "Gate access control and monitoring",
          icon: Shield,
          gradient: "from-green-600 to-green-700"
        };
      case "staff":
        return {
          title: "Staff Member Portal",
          description: "Your personal parking dashboard",
          icon: UserCircle,
          gradient: "from-purple-600 to-purple-700"
        };
      default:
        return { 
          title: "Welcome", 
          description: "Hospital Parking Management System",
          icon: ParkingCircle,
          gradient: "from-slate-600 to-slate-700"
        };
    }
  };

  const roleInfo = getRoleInfo();
  const RoleIcon = roleInfo.icon;
  const quickActions = getQuickActions();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Hero Section */}
      <div className={`bg-gradient-to-r ${roleInfo.gradient} text-white py-12 px-4 md:px-8`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <RoleIcon className="w-12 h-12" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{roleInfo.title}</h1>
              <p className="text-lg text-white/90">{roleInfo.description}</p>
            </div>
            {user && user.user_type && (
              <button
                onClick={handleGetStarted}
                className="px-6 py-3 bg-white text-blue-700 hover:bg-blue-50 rounded-lg font-medium flex items-center gap-2 transition-colors"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        {/* Login/Role Selection */}
        {!user ? (
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 shadow-xl rounded-lg p-8">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-2xl font-bold">
                <Shield className="w-6 h-6 text-blue-600" />
                Welcome! Please Login
              </div>
              <p className="text-slate-600">You need to be logged in to access the parking system</p>
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                Login to Continue
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Role Selector */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50  border-indigo-200 shadow-lg rounded-lg p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-600" />
                {user.user_type ? "Your Role" : "Select Your Role"}
              </h2>
              
              <div className="space-y-4">
                {message && (
                  <div className={`p-4 rounded-lg ${
                    message.type === "success" ? "bg-green-50 border border-green-200 text-green-800" :
                    message.type === "error" ? "bg-red-50 border border-red-200 text-red-800" :
                    "bg-blue-50 border border-blue-200 text-blue-800"
                  }`}>
                    {message.text}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Select Your Role</label>
                    <select 
                      value={user.user_type || ""}
                      onChange={(e) => handleRoleChange(e.target.value)}
                      disabled={updatingRole}
                      className="bg-white p-4 rounded-lg mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md disabled:opacity-50"
                    >
                      <option value="">Choose a role</option>
                      <option value="admin">Administrator</option>
                      <option value="security">Security Guard</option>
                      <option value="staff">Staff Member</option>
                    </select>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg ">
                     <p className="text-sm text-slate-600">
                    <strong>Current Role:</strong> {user.user_type ? (
                      <span className="text-indigo-700 capitalize ml-1">{user.user_type}</span>
                    ) : (
                      <span className="text-amber-600 ml-1">Not set - please select above</span>
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            {quickActions.length > 0 && (
              <>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Quick Actions</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {quickActions.map((action) => {
                      const Icon = action.icon;
                      return (
                        <div 
                          key={action.title}
                          className="bg-white hover:shadow-xl transition-all duration-300 cursor-pointer group  hover:border-blue-300 rounded-lg p-6"
                          onClick={() => navigate(action.url)}
                        >
                          <div className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                            <Icon className="w-8 h-8 text-white" />
                          </div>
                          <h3 className="text-lg font-semibold text-slate-900 mb-2">{action.title}</h3>
                          <p className="text-sm text-slate-600 mb-4">{action.description}</p>
                          <div className="flex items-center text-blue-600 font-medium text-sm">
                            Open
                            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Features */}
                <div className="bg-white shadow-lg rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-6">System Features</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="flex gap-3">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">QR Code System</h4>
                        <p className="text-sm text-slate-600">Instant staff verification via QR codes</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Clock className="w-6 h-6 text-blue-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">Real-time Tracking</h4>
                        <p className="text-sm text-slate-600">Monitor parking usage live</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <TrendingUp className="w-6 h-6 text-purple-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">Analytics & Reports</h4>
                        <p className="text-sm text-slate-600">Comprehensive usage analytics</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Shield className="w-6 h-6 text-orange-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">Secure Access</h4>
                        <p className="text-sm text-slate-600">Role-based authentication system</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Building2 className="w-6 h-6 text-indigo-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">Multi-Location</h4>
                        <p className="text-sm text-slate-600">Manage multiple parking facilities</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Activity className="w-6 h-6 text-pink-600 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">Live Monitoring</h4>
                        <p className="text-sm text-slate-600">Real-time occupancy tracking</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Statistics */}
                <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-lg shadow-2xl p-8">
                  <h3 className="text-2xl font-bold text-center mb-8">System Overview</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="text-center">
                      <p className="text-4xl font-bold mb-2">3+</p>
                      <p className="text-slate-300">Parking Locations</p>
                    </div>
                    <div className="text-center">
                      <p className="text-4xl font-bold mb-2">75+</p>
                      <p className="text-slate-300">Total Parking Slots</p>
                    </div>
                    <div className="text-center">
                      <p className="text-4xl font-bold mb-2">100%</p>
                      <p className="text-slate-300">Automated Process</p>
                    </div>
                    <div className="text-center">
                      <p className="text-4xl font-bold mb-2">24/7</p>
                      <p className="text-slate-300">System Availability</p>
                    </div>
                  </div>
                </div>

                {/* Getting Started Guide */}
                <div className="bg-white  shadow-lg rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-6">Getting Started</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                        1
                      </div>
                      <h4 className="font-semibold text-slate-900 mb-2">Select Your Role</h4>
                      <p className="text-sm text-slate-600">
                        Choose your role from the dropdown above to access role-specific features
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                        2
                      </div>
                      <h4 className="font-semibold text-slate-900 mb-2">Access Your Dashboard</h4>
                      <p className="text-sm text-slate-600">
                        Click "Get Started" or use quick actions to navigate to your dashboard
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-purple-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                        3
                      </div>
                      <h4 className="font-semibold text-slate-900 mb-2">Start Managing</h4>
                      <p className="text-sm text-slate-600">
                        Begin using the system features tailored to your role
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </>
        )}

        {/* Help Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Need Help?</h3>
          <p className="text-blue-100 mb-6">
            Check out our comprehensive help guide or contact support
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate(createPageUrl("Help"))}
              className="px-6 py-3 bg-white text-blue-700 hover:bg-blue-50 rounded-lg font-medium transition-colors"
            >
              View Help Guide
            </button>
            <button
              onClick={() => navigate(createPageUrl("About"))}
              className="px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-lg font-medium transition-colors"
            >
              About System
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}