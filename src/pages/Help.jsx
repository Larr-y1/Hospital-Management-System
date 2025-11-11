
import React from "react";
import { 
  HelpCircle, 
  QrCode, 
  UserPlus, 
  ScanLine, 
  Building2, 
  BarChart3,
  Shield,
  ChevronRight
} from "lucide-react";

export default function Help() {
  const adminGuide = [
    {
      title: "Adding New Staff Members",
      icon: UserPlus,
      steps: [
        "Navigate to 'Staff Management' from the sidebar",
        "Click 'Add New Staff' button",
        "Fill in staff details (ID, name, department, office location)",
        "Optionally add vehicle information",
        "Click 'Add Staff & Generate QR' to create the profile",
        "QR code will be automatically generated for the staff member"
      ]
    },
    {
      title: "Managing Parking Lots",
      icon: Building2,
      steps: [
        "Go to 'Parking Management' page",
        "Click 'Add Parking Lot' to create a new lot",
        "Enter lot name, location, and total slots",
        "Use 'Add Slots' button to generate parking slots",
        "Choose slot prefix and quantity (e.g., A-01 to A-20)",
        "Assign slots to staff members by clicking available slots"
      ]
    },
    {
      title: "Viewing Reports",
      icon: BarChart3,
      steps: [
        "Access the 'Reports' page from sidebar",
        "View real-time utilization charts",
        "Check peak parking hours analysis",
        "Review top users and their parking frequency",
        "Filter data by time range (today, week, month, year)",
        "Export data for further analysis"
      ]
    }
  ];

  const securityGuide = [
    {
      title: "Scanning QR Codes",
      icon: ScanLine,
      steps: [
        "Open the 'Guard Panel' from sidebar",
        "Click 'Start Camera' to activate QR scanner",
        "Position QR code within the frame",
        "System automatically validates staff information",
        "Review displayed staff and vehicle details",
        "Use 'Allow Entry' or 'Mark Exit' buttons as needed"
      ]
    },
    {
      title: "Monitoring Active Sessions",
      icon: Shield,
      steps: [
        "Navigate to 'Active Sessions' page",
        "View list of all currently parked vehicles",
        "Check entry times and duration for each session",
        "Monitor which staff members are currently on-site",
        "Page auto-refreshes every 30 seconds"
      ]
    }
  ];

  const staffGuide = [
    {
      title: "Using Your QR Code",
      icon: QrCode,
      steps: [
        "Go to 'My Parking' from the sidebar",
        "View your personalized QR code on screen",
        "Click 'Download' to save QR code image",
        "Or click 'Print' to print your parking pass",
        "Present QR code to security when entering/exiting",
        "Keep QR code accessible on your phone or as printout"
      ]
    }
  ];

  const faqs = [
    {
      question: "What if I forget my QR code?",
      answer: "You can always access your QR code through the 'My Parking' portal. Alternatively, security guards can manually enter your Staff ID to verify your identity."
    },
    {
      question: "How do I update my vehicle information?",
      answer: "Go to the 'Profile' page and click 'Edit Profile'. Update your vehicle details and click 'Save Changes'."
    },
    {
      question: "What happens if my assigned slot is occupied?",
      answer: "Contact the administrator immediately. They can reassign you to an available slot or investigate the issue."
    },
    {
      question: "Can I park in a different lot than assigned?",
      answer: "Your QR code is valid at all parking lots. However, priority is given to your assigned slot. Contact administration for permanent changes."
    },
    {
      question: "How long can I stay parked?",
      answer: "There are no time limits for hospital staff parking. However, your parking duration is tracked for reporting purposes."
    },
    {
      question: "What if the scanner doesn't work?",
      answer: "Security guards can manually enter your Staff ID or use an alternative device. Contact IT support if issues persist."
    }
  ];

  return (
    <div className="p-4 md:p-8 min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg mb-4">
            <HelpCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900">Help & Documentation</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Comprehensive guides for using the Hospital Parking Management System
          </p>
        </div>

        {/* Admin Guide */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Shield className="w-6 h-6 text-blue-600" />
            Administrator Guide
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adminGuide.map((guide, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <guide.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold">{guide.title}</h3>
                </div>
                <ol className="space-y-2">
                  {guide.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start gap-2 text-sm text-slate-600">
                      <ChevronRight className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        {/* Security Guide */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Shield className="w-6 h-6 text-green-600" />
            Security Guard Guide
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {securityGuide.map((guide, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <guide.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold">{guide.title}</h3>
                </div>
                <ol className="space-y-2">
                  {guide.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start gap-2 text-sm text-slate-600">
                      <ChevronRight className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        {/* Staff Guide */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Shield className="w-6 h-6 text-purple-600" />
            Staff Member Guide
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {staffGuide.map((guide, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <guide.icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold">{guide.title}</h3>
                </div>
                <ol className="space-y-2">
                  {guide.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start gap-2 text-sm text-slate-600">
                      <ChevronRight className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          </div>
          <div className="p-6">
            {faqs.map((faq, index) => (
              <div key={index} className="mb-4 last:mb-0">
                <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
                <p className="text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">Still Need Help?</h3>
          <p className="text-blue-100 mb-6">
            Our support team is available to assist you with any questions or issues
          </p>
          <div className="flex flex-wrap gap-4 justify-center text-sm">
              <div className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-lg px-4 py-2 backdrop-blur-sm">
                <p className="text-blue font-semibold ">Email Support</p>
                <p className="text-blue-100">parking@hospital.com</p>
              </div>
              <div className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-lg px-4 py-2 backdrop-blur-sm">
                <p className="font-semibold">Phone Support</p>
                <p className="text-blue-100">+254 700 000 000</p>
              </div>
              <div className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-lg px-4 py-2 backdrop-blur-sm">
                <p className="font-semibold">Hours</p>
                <p className="text-blue-100">24/7 Available</p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}
