import React from 'react';

const AppMockup = () => {
  return (
    <div className="relative mx-auto w-64 h-[520px] group">
      {/* Phone Frame */}
      <div className="relative w-full h-full bg-gradient-to-b from-gray-900 to-black rounded-[3rem] p-2 shadow-2xl transform transition-all duration-700 group-hover:scale-105">
        {/* Screen */}
        <div className="w-full h-full bg-gradient-to-b from-gray-100 to-white rounded-[2.5rem] overflow-hidden relative">
          {/* Status Bar */}
          <div className="flex justify-between items-center px-6 py-2 text-xs font-medium text-gray-900">
            <span>9:41</span>
            <div className="flex space-x-1">
              <div className="w-4 h-2 bg-gray-900 rounded-sm"></div>
              <div className="w-4 h-2 bg-gray-900 rounded-sm"></div>
              <div className="w-6 h-2 bg-gray-900 rounded-sm"></div>
            </div>
          </div>
          
          {/* App Content */}
          <div className="px-6 py-4 h-full">
            {/* App Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-gray-900 rounded-full"></div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900">HopLink</h3>
              <p className="text-sm text-gray-600">Connected: 3 devices</p>
            </div>

            {/* Connection Nodes */}
            <div className="relative mb-8">
              <div className="flex justify-center items-center space-x-8">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-6 h-6 bg-white rounded-full"></div>
                </div>
                <div className="w-2 h-0.5 bg-green-500"></div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-white rounded-full"></div>
                </div>
                <div className="w-2 h-0.5 bg-blue-500"></div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Message Interface */}
            <div className="space-y-3">
              <div className="bg-gray-100 rounded-2xl p-3 max-w-[80%]">
                <p className="text-sm text-gray-800">Hey, are you getting this?</p>
                <span className="text-xs text-gray-500">via mesh • now</span>
              </div>
              <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl p-3 max-w-[80%] ml-auto text-right">
                <p className="text-sm text-white">Yes! No internet needed 🚀</p>
                <span className="text-xs text-gray-300">delivered • now</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-800 rounded-full"></div>
      </div>
      
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-purple-500/20 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"></div>
    </div>
  );
};

export default AppMockup;