import React from 'react';

const BenefitsSection = () => {
  const benefits = [
    {
      title: "Emergency Communications",
      description: "Stay connected during natural disasters, network outages, or in remote areas where traditional infrastructure fails.",
      visual: {
        type: "emergency",
        color: "from-red-500 to-orange-500"
      }
    },
    {
      title: "Privacy Protection",
      description: "Your messages never touch corporate servers. Direct device-to-device communication keeps your data truly private.",
      visual: {
        type: "privacy",
        color: "from-blue-500 to-indigo-600"
      }
    },
    {
      title: "Global Accessibility",
      description: "Bridge communication gaps in developing regions and provide connectivity where internet access is limited or censored.",
      visual: {
        type: "global",
        color: "from-green-500 to-teal-600"
      }
    }
  ];

  const renderVisual = (benefit, index) => {
    if (benefit.visual.type === "emergency") {
      return (
        <div className="relative">
          {/* Emergency Scene */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl p-8 shadow-2xl border border-red-100">
            <div className="space-y-6">
              {/* Emergency Icon */}
              <div className="flex justify-center">
                <div className={`w-20 h-20 bg-gradient-to-br ${benefit.visual.color} rounded-full flex items-center justify-center shadow-lg animate-pulse`}>
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
              </div>
              
              {/* Connection Status */}
              <div className="text-center space-y-2">
                <div className="text-sm font-medium text-red-700">Emergency Mode Active</div>
                <div className="flex justify-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse delay-300"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse delay-600"></div>
                </div>
                <div className="text-xs text-gray-600">Connecting nearby devices...</div>
              </div>
              
              {/* Network Nodes */}
              <div className="relative h-24">
                <svg className="w-full h-full" viewBox="0 0 200 100">
                  <defs>
                    <linearGradient id="emergencyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#f97316" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>
                  <line x1="50" y1="50" x2="100" y2="30" stroke="url(#emergencyGradient)" strokeWidth="2" className="animate-pulse" />
                  <line x1="50" y1="50" x2="100" y2="70" stroke="url(#emergencyGradient)" strokeWidth="2" className="animate-pulse delay-300" />
                  <line x1="100" y1="30" x2="150" y2="50" stroke="url(#emergencyGradient)" strokeWidth="2" className="animate-pulse delay-600" />
                  <line x1="100" y1="70" x2="150" y2="50" stroke="url(#emergencyGradient)" strokeWidth="2" className="animate-pulse delay-900" />
                </svg>
                <div className="absolute top-8 left-10 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                <div className="absolute top-4 left-20 w-4 h-4 bg-orange-500 rounded-full animate-pulse delay-300"></div>
                <div className="absolute bottom-4 left-20 w-4 h-4 bg-yellow-500 rounded-full animate-pulse delay-600"></div>
                <div className="absolute top-8 right-12 w-4 h-4 bg-green-500 rounded-full animate-pulse delay-900"></div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    
    if (benefit.visual.type === "privacy") {
      return (
        <div className="relative">
          {/* Privacy Shield */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 shadow-2xl border border-blue-100">
            <div className="space-y-6">
              {/* Shield Icon */}
              <div className="flex justify-center">
                <div className={`w-20 h-20 bg-gradient-to-br ${benefit.visual.color} rounded-full flex items-center justify-center shadow-lg`}>
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
              
              {/* Encryption Visualization */}
              <div className="text-center space-y-3">
                <div className="text-sm font-medium text-blue-700">256-bit Encryption Active</div>
                <div className="bg-white/80 rounded-lg p-3 font-mono text-xs text-gray-600 border">
                  <div className="flex items-center justify-between mb-1">
                    <span>Message:</span>
                    <span className="text-green-600">✓ Encrypted</span>
                  </div>
                  <div className="text-blue-600">A7F2E9B4C1D8...</div>
                </div>
                <div className="flex justify-center space-x-1">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className={`w-2 h-2 bg-blue-500 rounded-full animate-pulse`} style={{animationDelay: `${i * 200}ms`}}></div>
                  ))}
                </div>
              </div>
              
              {/* Direct Connection */}
              <div className="flex justify-center items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 animate-pulse"></div>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    
    if (benefit.visual.type === "global") {
      return (
        <div className="relative">
          {/* Global Network */}
          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl p-8 shadow-2xl border border-green-100">
            <div className="space-y-6">
              {/* Globe Icon */}
              <div className="flex justify-center">
                <div className={`w-20 h-20 bg-gradient-to-br ${benefit.visual.color} rounded-full flex items-center justify-center shadow-lg animate-spin-slow`}>
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                  </svg>
                </div>
              </div>
              
              {/* Global Stats */}
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white/80 rounded-lg p-3 border border-green-200">
                  <div className="text-lg font-bold text-green-700">195+</div>
                  <div className="text-xs text-gray-600">Countries</div>
                </div>
                <div className="bg-white/80 rounded-lg p-3 border border-teal-200">
                  <div className="text-lg font-bold text-teal-700">24/7</div>
                  <div className="text-xs text-gray-600">Coverage</div>
                </div>
              </div>
              
              {/* Connection Map */}
              <div className="relative h-24">
                <svg className="w-full h-full" viewBox="0 0 200 100">
                  <defs>
                    <linearGradient id="globalGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#0d9488" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>
                  {/* Connection lines representing global network */}
                  <path d="M20,50 Q60,20 100,50 T180,50" stroke="url(#globalGradient)" strokeWidth="2" fill="none" className="animate-pulse" />
                  <path d="M20,70 Q60,40 100,70 T180,70" stroke="url(#globalGradient)" strokeWidth="2" fill="none" className="animate-pulse delay-500" />
                  <path d="M20,30 Q60,60 100,30 T180,30" stroke="url(#globalGradient)" strokeWidth="2" fill="none" className="animate-pulse delay-1000" />
                </svg>
                {/* Global connection points */}
                <div className="absolute top-8 left-4 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div className="absolute top-4 left-20 w-3 h-3 bg-teal-500 rounded-full animate-pulse delay-300"></div>
                <div className="absolute bottom-6 left-20 w-3 h-3 bg-emerald-500 rounded-full animate-pulse delay-600"></div>
                <div className="absolute top-8 right-16 w-3 h-3 bg-green-600 rounded-full animate-pulse delay-900"></div>
                <div className="absolute top-4 right-4 w-3 h-3 bg-teal-600 rounded-full animate-pulse delay-1200"></div>
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.03)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.03)_0%,transparent_50%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200/50 shadow-lg mb-6">
            <span className="text-sm font-medium bg-gradient-to-r from-blue-700 to-purple-700 bg-clip-text text-transparent">Real-World Impact</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            When Connection
            <span className="bg-blue-600 bg-clip-text text-transparent"> Matters Most</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            HopLink isn't just another messaging app—it's a lifeline when traditional networks fail, 
            a privacy shield in an connected world, and a bridge across digital divides.
          </p>
        </div>

        {/* Benefits */}
        <div className="space-y-24">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Content */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900">
                  {benefit.title}
                </h3>
                
                <p className="text-xl text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
                
                <div className="flex items-center space-x-4 pt-4">
                  <div className="flex -space-x-2">
                    {[...Array(3)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-10 h-10 bg-gradient-to-br ${benefit.visual.color} rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-bold shadow-lg`}
                      >
                        {String.fromCharCode(65 + i)}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">Trusted by thousands worldwide</span>
                </div>
              </div>

              {/* Visual */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                {renderVisual(benefit, index)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;