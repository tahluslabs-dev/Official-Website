import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HowItWorks = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [droneAnimationKey, setDroneAnimationKey] = useState(0);

  const steps = [
    {
      id: 1,
      title: "911 Call or Sensor Trigger",
      description: "System determines if call warrants drone response",
      icon: "🚨"
    },
    {
      id: 2,
      title: "Drone Launches",
      description: "Autonomous drone deployment and control",
      icon: "🚁"
    },
    {
      id: 3,
      title: "Live Feed to Command",
      description: "Real-time HD video feed to command center",
      icon: "📡"
    },
    {
      id: 4,
      title: "Officers Respond",
      description: "Emergency personnel arrive with intel",
      icon: "👮"
    },
    {
      id: 5,
      title: "Incident Logged",
      description: "Data stored and archived securely",
      icon: "🧠"
    }
  ];

  // Restart drone animation when step changes
  useEffect(() => {
    setDroneAnimationKey(prev => prev + 1);
  }, [currentStep]);

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-transparent to-cyan-900/20"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Our autonomous response system in action
          </p>
        </motion.div>

        {/* Interactive Demo Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {/* Left Panel - Step Cards */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative group cursor-pointer transition-all duration-300 ${
                  currentStep === step.id 
                    ? 'bg-gradient-to-br from-blue-800/80 to-cyan-800/80 border-blue-500/50' 
                    : 'bg-gradient-to-br from-gray-800/80 to-gray-900/80 border-gray-700/50'
                } backdrop-blur-sm border rounded-2xl p-6 shadow-2xl hover:shadow-blue-500/20`}
                onClick={() => setCurrentStep(step.id)}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start gap-4"
                >
                  {/* Step Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className="text-4xl flex-shrink-0"
                  >
                    {step.icon}
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {step.id}
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Active Indicator */}
                  {currentStep === step.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full"
                    />
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Right Panel - Interactive Map */}
          <div className="lg:sticky lg:top-8">
            <div className="relative w-full h-96 bg-[#0f0f0f] rounded-lg border border-gray-700 overflow-hidden">
              {/* Map Grid Background */}
              <div className="absolute inset-0">
                {/* Street Grid Lines */}
                <div className="absolute inset-0 opacity-10">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="absolute h-px bg-gray-400 w-full" style={{ top: `${(i + 1) * 12.5}%` }} />
                  ))}
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="absolute w-px bg-gray-400 h-full" style={{ left: `${(i + 1) * 12.5}%` }} />
                  ))}
                </div>
              </div>

              {/* Drone Station 1 (Lower Left) */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-8 left-8 w-12 h-12 bg-gray-700 rounded-lg border-2 border-gray-600 flex items-center justify-center"
              >
                <svg className="w-8 h-8 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </motion.div>

              {/* Drone Station 2 (Bottom Center) */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gray-700 rounded-lg border-2 border-gray-600 flex items-center justify-center"
              >
                <svg className="w-8 h-8 text-gray-300" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </motion.div>

              {/* Emergency Call Icon (Top Right) */}
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  boxShadow: [
                    "0 0 0 rgba(255, 77, 77, 0.4)",
                    "0 0 20px rgba(255, 77, 77, 0.8)",
                    "0 0 0 rgba(255, 77, 77, 0.4)"
                  ]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-8 right-8 w-12 h-12 bg-[#FF4D4D] rounded-lg flex items-center justify-center"
              >
                <svg className="w-8 h-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </motion.div>

              {/* Drone 1 Animation */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`drone1-${droneAnimationKey}`}
                  initial={{ 
                    x: 32, 
                    y: 320,
                    opacity: 0,
                    scale: 0
                  }}
                  animate={{ 
                    x: 200, 
                    y: 120,
                    opacity: 1,
                    scale: 1
                  }}
                  exit={{ 
                    opacity: 0,
                    scale: 0
                  }}
                  transition={{ 
                    duration: 3,
                    ease: "easeInOut"
                  }}
                  className="absolute w-8 h-8 text-white z-10"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </motion.div>
              </AnimatePresence>

              {/* Drone 2 Animation */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`drone2-${droneAnimationKey}`}
                  initial={{ 
                    x: 144, 
                    y: 320,
                    opacity: 0,
                    scale: 0
                  }}
                  animate={{ 
                    x: 280, 
                    y: 80,
                    opacity: 1,
                    scale: 1
                  }}
                  exit={{ 
                    opacity: 0,
                    scale: 0
                  }}
                  transition={{ 
                    duration: 2.5,
                    delay: 0.5,
                    ease: "easeInOut"
                  }}
                  className="absolute w-8 h-8 text-white z-10"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </motion.div>
              </AnimatePresence>

              {/* Drone Path Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Path from Station 1 to Emergency */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
                  d="M 32 320 L 200 120"
                  stroke="#086DFF"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  fill="none"
                  opacity="0.6"
                />
                
                {/* Path from Station 2 to Emergency */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.5, delay: 0.5, repeat: Infinity, repeatDelay: 1.5 }}
                  d="M 144 320 L 280 80"
                  stroke="#086DFF"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  fill="none"
                  opacity="0.6"
                />
              </svg>

              {/* Call for Service Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-4 right-4 bg-white rounded-lg border border-gray-300 p-4 shadow-lg min-w-[220px]"
              >
                <h4 className="text-sm font-bold text-black mb-3 uppercase tracking-wide">
                  Call for Service
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Priority:</span>
                    <span className="text-[#FF4D4D] font-bold">P1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="text-[#FF4D4D] font-bold">BURGLARY ALARM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">ID:</span>
                    <span className="text-black font-mono">23-00042883</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="text-black">10 SECONDS AGO</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks; 