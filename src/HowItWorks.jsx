import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const HowItWorks = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: "🚨",
      title: "Incident Detected",
      description: "911 call or sensor alert",
      delay: 0.1,
      mapData: {
        showAlert: true,
        showDrones: false,
        showPaths: false,
        alertType: "BURGLARY ALARM",
        alertPriority: "P1",
        alertId: "23-00042883",
        alertTime: "10 SECONDS AGO"
      }
    },
    {
      icon: "🚁",
      title: "Drone Launches",
      description: "Instantly deployed from launch site",
      delay: 0.2,
      mapData: {
        showAlert: true,
        showDrones: true,
        showPaths: false,
        alertType: "BURGLARY ALARM",
        alertPriority: "P1",
        alertId: "23-00042883",
        alertTime: "15 SECONDS AGO"
      }
    },
    {
      icon: "📡",
      title: "Live Video Feed",
      description: "Real-time HD video sent to command",
      delay: 0.3,
      mapData: {
        showAlert: true,
        showDrones: true,
        showPaths: true,
        alertType: "BURGLARY ALARM",
        alertPriority: "P1",
        alertId: "23-00042883",
        alertTime: "25 SECONDS AGO"
      }
    },
    {
      icon: "👮",
      title: "Officers Respond",
      description: "Teams arrive with intel",
      delay: 0.4,
      mapData: {
        showAlert: true,
        showDrones: true,
        showPaths: true,
        showOfficers: true,
        alertType: "BURGLARY ALARM",
        alertPriority: "P1",
        alertId: "23-00042883",
        alertTime: "45 SECONDS AGO"
      }
    },
    {
      icon: "🧠",
      title: "Data Stored",
      description: "Incident logged and archived securely",
      delay: 0.5,
      mapData: {
        showAlert: true,
        showDrones: true,
        showPaths: true,
        showOfficers: true,
        showData: true,
        alertType: "BURGLARY ALARM",
        alertPriority: "P1",
        alertId: "23-00042883",
        alertTime: "2 MINUTES AGO"
      }
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const mapVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  // Map Component
  const InteractiveMap = ({ mapData, isActive }) => {
    if (!isActive) return null;

    return (
      <motion.div
        variants={mapVariants}
        initial="hidden"
        animate="visible"
        className="relative w-full h-64 bg-gray-800 rounded-lg border border-gray-700 overflow-hidden"
      >
        {/* Map Grid Background */}
        <div className="absolute inset-0 bg-gray-800">
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-20">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="absolute h-px bg-gray-600 w-full" style={{ top: `${i * 10}%` }} />
            ))}
            {[...Array(10)].map((_, i) => (
              <div key={i} className="absolute w-px bg-gray-600 h-full" style={{ left: `${i * 10}%` }} />
            ))}
          </div>
        </div>

        {/* Alert Icon */}
        {mapData.showAlert && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="absolute top-4 right-8 w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center"
          >
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
          </motion.div>
        )}

        {/* Drone Icons */}
        {mapData.showDrones && (
          <>
            <motion.div
              initial={{ scale: 0, x: -20, y: -20 }}
              animate={{ scale: 1, x: 0, y: 0 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute top-8 left-8 w-6 h-6 text-white"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </motion.div>
            <motion.div
              initial={{ scale: 0, x: -10, y: 10 }}
              animate={{ scale: 1, x: 0, y: 0 }}
              transition={{ delay: 0.7, type: "spring" }}
              className="absolute bottom-16 left-12 w-6 h-6 text-white"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </motion.div>
            <motion.div
              initial={{ scale: 0, x: 10, y: 0 }}
              animate={{ scale: 1, x: 0, y: 0 }}
              transition={{ delay: 0.9, type: "spring" }}
              className="absolute top-20 left-20 w-6 h-6 text-white"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </motion.div>
          </>
        )}

        {/* Officer Icons */}
        {mapData.showOfficers && (
          <>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.1, type: "spring" }}
              className="absolute top-12 left-4 w-8 h-8 bg-white rounded-lg flex items-center justify-center"
            >
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mb-1"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full mb-1"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
              <svg className="absolute w-6 h-6 text-gray-800" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.3, type: "spring" }}
              className="absolute bottom-8 left-8 w-8 h-8 bg-white rounded-lg flex items-center justify-center"
            >
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mb-1"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full mb-1"></div>
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              </div>
              <svg className="absolute w-6 h-6 text-gray-800" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </motion.div>
          </>
        )}

        {/* Connection Lines */}
        {mapData.showPaths && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              d="M 80 80 L 200 40"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none"
            />
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 1.7 }}
              d="M 120 160 L 200 40"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none"
            />
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 1.9 }}
              d="M 80 80 L 120 160"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none"
            />
          </svg>
        )}

        {/* Call for Service Panel */}
        {mapData.showAlert && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-4 right-4 bg-white rounded-lg border border-gray-300 p-3 shadow-lg"
          >
            <h4 className="text-xs font-bold text-black mb-2">CALL FOR SERVICE</h4>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-600">Priority:</span>
                <span className="text-red-500 font-bold">{mapData.alertPriority}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Type:</span>
                <span className="text-red-500 font-bold">{mapData.alertType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">ID:</span>
                <span className="text-black">{mapData.alertId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time:</span>
                <span className="text-black">{mapData.alertTime}</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Data Storage Indicator */}
        {mapData.showData && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2.1, type: "spring" }}
            className="absolute top-4 left-4 w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center"
          >
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </motion.div>
        )}
      </motion.div>
    );
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-transparent to-cyan-900/20"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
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

        {/* Steps Container */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* Left Column - Step Cards */}
          <div className="space-y-6">
          {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="relative group cursor-pointer"
                onClick={() => setActiveStep(index)}
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                  className={`relative transition-all duration-300 ${
                    activeStep === index 
                      ? 'bg-gradient-to-br from-blue-800/80 to-cyan-800/80 border-blue-500/50' 
                      : 'bg-gradient-to-br from-gray-800/80 to-gray-900/80 border-gray-700/50'
                  } backdrop-blur-sm border rounded-2xl p-6 shadow-2xl hover:shadow-blue-500/20`}
                >
                    {/* Icon */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={inView ? { scale: 1, rotate: 0 } : {}}
                      transition={{ 
                        duration: 0.6, 
                        delay: step.delay,
                        type: "spring",
                        stiffness: 200
                      }}
                    className="text-4xl mb-4 block"
                    >
                      {step.icon}
                    </motion.div>

                    {/* Step Number */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {index + 1}
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {step.description}
                    </p>

                  {/* Active Indicator */}
                  {activeStep === index && (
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

          {/* Right Column - Interactive Map */}
          <div className="lg:sticky lg:top-8">
            <InteractiveMap 
              mapData={steps[activeStep].mapData} 
              isActive={inView}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks; 