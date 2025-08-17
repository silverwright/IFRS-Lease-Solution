import React, { useState } from 'react';
import { Shield, BookOpen, CheckCircle, ArrowRight, FileText, Calculator } from 'lucide-react';

const Module4: React.FC = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const sections = [
    { id: 'overview', title: 'IFRS 16 Overview', icon: Shield },
    { id: 'recognition', title: 'Recognition Criteria', icon: CheckCircle },
    { id: 'measurement', title: 'Measurement Approach', icon: Calculator },
    { id: 'methodology', title: 'Our Methodology', icon: FileText }
  ];

  const recognitionSteps = [
    {
      step: 1,
      title: 'Identify the Contract',
      description: 'Determine if the contract contains a lease based on IFRS 16 definition',
      details: ['Right to control the use of an identified asset', 'For a period of time', 'In exchange for consideration']
    },
    {
      step: 2,
      title: 'Separate Lease Components',
      description: 'Identify and separate lease components from non-lease components',
      details: ['Lease components convey right to use', 'Non-lease components are services', 'Allocate consideration between components']
    },
    {
      step: 3,
      title: 'Classify the Lease',
      description: 'Determine if exemptions apply (short-term or low-value)',
      details: ['Short-term: 12 months or less', 'Low-value: USD 5,000 or less', 'No purchase options that are reasonably certain']
    }
  ];

  const measurementApproach = [
    {
      category: 'Initial Measurement',
      items: [
        { element: 'Lease Liability', formula: 'Present value of unpaid lease payments', rate: 'Discount rate (IBR or rate implicit in lease)' },
        { element: 'Right-of-Use Asset', formula: 'Lease Liability + Prepayments + Initial Direct Costs - Lease Incentives', rate: 'N/A' }
      ]
    },
    {
      category: 'Subsequent Measurement',
      items: [
        { element: 'Lease Liability', formula: 'Amortised cost using effective interest method', rate: 'Original discount rate' },
        { element: 'Right-of-Use Asset', formula: 'Cost model: Cost less accumulated depreciation and impairment', rate: 'Straight-line over lease term' }
      ]
    }
  ];

  const methodology = [
    {
      phase: 'Data Collection & Validation',
      description: 'Comprehensive gathering and validation of lease contract data',
      activities: [
        'Contract review and analysis',
        'Data extraction and standardization',
        'Validation against IFRS 16 criteria',
        'Documentation of assumptions'
      ]
    },
    {
      phase: 'Calculation & Modeling',
      description: 'Application of IFRS 16 measurement requirements',
      activities: [
        'Discount rate determination',
        'Present value calculations',
        'Amortization schedule generation',
        'Sensitivity analysis'
      ]
    },
    {
      phase: 'Accounting & Reporting',
      description: 'Generation of journal entries and disclosures',
      activities: [
        'Automated journal entry creation',
        'Disclosure note preparation',
        'Reconciliation and validation',
        'Audit trail maintenance'
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Shield className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Module 4: IFRS 16 Leases Methodology</h1>
            <p className="text-slate-600">Comprehensive methodology, assumptions, and best practices</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="border-b border-slate-200 mb-8">
        <nav className="flex space-x-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeSection === section.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{section.title}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Overview Section */}
      {activeSection === 'overview' && (
        <div className="space-y-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">IFRS 16 Leases Standard</h2>
            <div className="prose max-w-none">
              <p className="text-slate-600 mb-4">
                IFRS 16 Leases establishes principles for the recognition, measurement, presentation, and disclosure of leases. 
                The objective is to ensure that lessees and lessors provide relevant information in a manner that faithfully 
                represents those transactions.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">Key Changes from IAS 17</h3>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Single lessee accounting model</li>
                    <li>• Recognition of lease liability and right-of-use asset</li>
                    <li>• Elimination of operating lease classification</li>
                    <li>• Enhanced disclosure requirements</li>
                  </ul>
                </div>
                
                <div className="bg-emerald-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-emerald-900 mb-2">Effective Date</h3>
                  <ul className="text-sm text-emerald-700 space-y-1">
                    <li>• Annual periods beginning on or after 1 January 2019</li>
                    <li>• Earlier application permitted if IFRS 15 also applied</li>
                    <li>• Retrospective or modified retrospective approach</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Scope and Exemptions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-slate-900 mb-3">Within Scope</h4>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>Property leases (offices, warehouses, retail)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>Equipment and machinery leases</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>Vehicle leases</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>IT equipment leases</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-slate-900 mb-3">Exemptions Available</h4>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li className="flex items-start space-x-2">
                    <div className="h-4 w-4 bg-amber-500 rounded-full mt-0.5 flex-shrink-0"></div>
                    <span>Short-term leases (12 months or less)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-4 w-4 bg-amber-500 rounded-full mt-0.5 flex-shrink-0"></div>
                    <span>Low-value asset leases (USD 5,000 or less)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-4 w-4 bg-amber-500 rounded-full mt-0.5 flex-shrink-0"></div>
                    <span>Leases of intangible assets</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="h-4 w-4 bg-amber-500 rounded-full mt-0.5 flex-shrink-0"></div>
                    <span>Biological assets and mineral rights</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recognition Section */}
      {activeSection === 'recognition' && (
        <div className="space-y-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">Recognition Process</h2>
            
            <div className="space-y-6">
              {recognitionSteps.map((step, index) => (
                <div key={step.step} className="relative">
                  <div className="flex items-start space-x-4">
                    <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full font-semibold text-sm">
                      {step.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-slate-600 mb-3">{step.description}</p>
                      <ul className="space-y-1">
                        {step.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-center space-x-2 text-sm text-slate-600">
                            <ArrowRight className="h-3 w-3 text-blue-500" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {index < recognitionSteps.length - 1 && (
                    <div className="absolute left-4 top-10 w-0.5 h-12 bg-slate-200"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Measurement Section */}
      {activeSection === 'measurement' && (
        <div className="space-y-8">
          {measurementApproach.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">{category.category}</h2>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Element</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Measurement Formula</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Rate/Method</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {category.items.map((item, itemIndex) => (
                      <tr key={itemIndex} className="hover:bg-slate-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{item.element}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.formula}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{item.rate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Methodology Section */}
      {activeSection === 'methodology' && (
        <div className="space-y-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">Our IFRS 16 Implementation Methodology</h2>
            
            <div className="space-y-6">
              {methodology.map((phase, index) => (
                <div key={index} className="border border-slate-200 rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <span className="text-blue-600 font-semibold">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{phase.phase}</h3>
                      <p className="text-slate-600">{phase.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {phase.activities.map((activity, activityIndex) => (
                      <div key={activityIndex} className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                        <span className="text-slate-600">{activity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
            <h3 className="text-lg font-semibold mb-4">Key Assumptions & Principles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Discount Rate</h4>
                <ul className="text-sm text-blue-100 space-y-1">
                  <li>• Use incremental borrowing rate when rate implicit in lease is not determinable</li>
                  <li>• Consider lease term and currency when determining IBR</li>
                  <li>• Update for lease modifications only</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Lease Term</h4>
                <ul className="text-sm text-blue-100 space-y-1">
                  <li>• Include non-cancellable period plus extension/termination options</li>
                  <li>• Consider economic incentives and business rationale</li>
                  <li>• Reassess when significant events occur</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Module4;