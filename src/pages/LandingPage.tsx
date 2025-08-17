import React from "react";
import {
  FileText,
  Calculator,
  BookOpen,
  Shield,
  BarChart3,
  GraduationCap,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Users,
  Globe,
} from "lucide-react";

interface LandingPageProps {
  onNavigate: (moduleId: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const modules = [
    {
      id: "module1",
      title: "Contract Initiation & Approval",
      description:
        "Streamline lease contract creation and approval processes with comprehensive data capture and validation.",
      icon: FileText,
      features: [
        "Full lease contract management",
        "CSV import for existing contracts",
        "Approval workflows",
        "Data validation",
      ],
    },
    {
      id: "module2",
      title: "Lease Calculation Engine",
      description:
        "Advanced calculations for lease liability and right-of-use assets with automated amortization schedules.",
      icon: Calculator,
      features: [
        "Lease liability calculations",
        "Right-of-use asset valuation",
        "Amortization tables",
        "Total cost analysis",
      ],
    },
    {
      id: "module3",
      title: "Disclosures & Journal Entries",
      description:
        "Generate compliant disclosures and accounting journal entries automatically.",
      icon: BookOpen,
      features: [
        "Automated journal entries",
        "Depreciation calculations",
        "Period-end reporting",
        "Compliance disclosures",
      ],
    },
    {
      id: "module4",
      title: "IFRS 16 Methodology",
      description:
        "Comprehensive methodology guide covering assumptions, processes, and best practices.",
      icon: Shield,
      features: [
        "Methodology documentation",
        "Assumptions framework",
        "Best practices",
        "Implementation guides",
      ],
    },
    {
      id: "module5",
      title: "360° Dashboard",
      description:
        "Comprehensive analytics and insights into your lease portfolio with interactive visualizations.",
      icon: BarChart3,
      features: [
        "Portfolio analytics",
        "Interactive dashboards",
        "Trend analysis",
        "Performance metrics",
      ],
    },
    {
      id: "module6",
      title: "Learn IFRS 16",
      description:
        "Self-paced e-learning platform to master IFRS 16 lease accounting fundamentals.",
      icon: GraduationCap,
      features: [
        "Interactive courses",
        "Self-assessment tools",
        "Progress tracking",
        "Certification",
      ],
    },
  ];

  const benefits = [
    {
      icon: CheckCircle,
      title: "IFRS 16 Compliant",
      description: "Fully compliant with international standards",
    },
    {
      icon: TrendingUp,
      title: "Automated Calculations",
      description: "Eliminate manual errors with automated processing",
    },
    {
      icon: Users,
      title: "Multi-User Support",
      description: "Collaborative workflows for accounting teams",
    },
    {
      icon: Globe,
      title: "Multi-Currency",
      description: "Support for global lease portfolios",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
          IFRS 16 Leases Solutions
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
          Comprehensive lease accounting platform designed for accounting
          professionals. Streamline your IFRS 16 compliance with our integrated
          suite of tools.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm border"
              >
                <Icon className="h-5 w-5 text-emerald-600" />
                <span className="font-medium text-slate-700">
                  {benefit.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module, index) => {
          const Icon = module.icon;
          return (
            <div
              key={module.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-lg transition-all duration-300 group cursor-pointer"
              onClick={() => onNavigate(module.id)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-100 p-3 rounded-lg group-hover:bg-blue-200 transition-colors">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-slate-500">
                  Module {index + 1}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                {module.title}
              </h3>

              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                {module.description}
              </p>

              <ul className="space-y-2 mb-6">
                {module.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center text-sm text-slate-600"
                  >
                    <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex items-center text-blue-600 font-medium text-sm group-hover:text-blue-700 transition-colors">
                Access Module
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Call to Action */}
      <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">
          Ready to Streamline Your Lease Accounting?
        </h2>
        <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
          Start with Module 1 to initiate your first lease contract, or explore
          our methodology guide to understand the framework.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => onNavigate("module1")}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
          >
            Start with Contract Initiation
          </button>
          <button
            onClick={() => onNavigate("module4")}
            className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors"
          >
            View Methodology
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
