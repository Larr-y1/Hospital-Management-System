import { 
  ParkingCircle, 
  Shield, 
  Zap, 
  Users, 
  BarChart3,
  Clock,
  Building2,
  CheckCircle
} from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Shield,
      title: "Secure Access Control",
      description: "QR code-based authentication ensures only authorized personnel can access parking facilities"
    },
    {
      icon: Zap,
      title: "Real-Time Monitoring",
      description: "Live tracking of parking availability, occupancy rates, and active sessions across all locations"
    },
    {
      icon: Users,
      title: "Multi-Role Support",
      description: "Tailored interfaces for administrators, security guards, and staff members"
    },
    {
      icon: BarChart3,
      title: "Comprehensive Analytics",
      description: "Detailed reports on utilization, peak hours, and usage patterns for data-driven decisions"
    },
    {
      icon: Clock,
      title: "Session Tracking",
      description: "Automated logging of entry and exit times with duration calculation"
    },
    {
      icon: Building2,
      title: "Multi-Location Management",
      description: "Manage multiple parking facilities from a single unified platform"
    }
  ];

  const stats = [
    { value: "3+", label: "Parking Locations" },
    { value: "75+", label: "Total Parking Slots" },
    { value: "100%", label: "Automated Process" },
    { value: "24/7", label: "System Availability" }
  ];

  const techStack = [
    { name: "React", description: "Frontend library for building user interfaces" },
    { name: "Vite", description: "Next-generation frontend tooling for fast development" },
    { name: "Tailwind CSS", description: "A utility-first CSS framework for rapid UI development" },
    { name: "React Router", description: "Client-side routing for single-page applications" },
    { name: "JSON Server", description: "Mock REST API for prototyping and development" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16 px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white bg-opacity-20 rounded-2xl backdrop-blur-sm mb-4">
            <ParkingCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">
            Hospital Parking Management System
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            A comprehensive solution designed to streamline parking operations across multiple hospital facilities, 
            improving efficiency and user experience for staff members
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-12">
        {/* Mission Statement */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Mission</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            To provide hospital staff with a seamless, efficient, and secure parking experience through 
            innovative technology. Our system eliminates manual processes, reduces wait times, and provides 
            real-time visibility into parking availability across all hospital facilities including TRI, 
            Administration Block, IMIC, and more.
          </p>
        </div>

        {/* Key Features */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-lg shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-8">System Capabilities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Registration</h3>
              <p className="text-slate-600">
                Hospital administrators register staff members in the system and assign parking slots. 
                Each staff member receives a unique QR code.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Access</h3>
              <p className="text-slate-600">
                Staff present their QR code to security guards at entry/exit points. The guard scans the code to validate access and log the session.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-purple-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Monitor & Report</h3>
              <p className="text-slate-600">
                Administrators can monitor live parking data, view active sessions, and generate detailed reports for analysis and planning.
              </p>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center">Technology Stack</h2>
          <div className="max-w-2xl mx-auto">
            {techStack.map((tech, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-md mb-4">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-800">{tech.name}</h3>
                  <p className="text-slate-600">{tech.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}