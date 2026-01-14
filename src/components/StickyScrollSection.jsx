import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import { useState, useRef } from "react"

export default function PinnedScrollSection() {
  const [activeStep, setActiveStep] = useState(0)
  const containerRef = useRef(null)

  // 1. TRACK SCROLL PROGRESS
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  // 2. UPDATE STATE BASED ON SCROLL POSITION
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.25) {
      if (activeStep !== 0) setActiveStep(0)
    } else if (latest >= 0.25 && latest < 0.60) {
      if (activeStep !== 1) setActiveStep(1)
    } else if (latest >= 0.60) {
      if (activeStep !== 2) setActiveStep(2)
    }
  })

  const textContent = [
    {
      title: "Scan & Go.",
      subtitle: "No app required. Just scan the QR code and join the queue instantly."
    },
    {
      title: "Real-time Queue Status.",
      subtitle: "Always know your position. Live updates as the queue moves."
    },
    {
      title: "Get Notified.",
      subtitle: "Walk in only when it's your turn. No more waiting around."
    }
  ]

  return (
    <section className="relative bg-black text-white">
      
      {/* SCROLL TRACK */}
      <div ref={containerRef} className="relative h-[300vh]">
        
        {/* STICKY VIEWPORT */}
        {/* FIXED: Added 'pt-24' (96px) on mobile to push content below the Navbar */}
        <div className="sticky top-0 h-screen flex flex-col md:flex-row items-center justify-center overflow-hidden pt-24 md:pt-0">
          
          <div className="w-full max-w-7xl px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16 h-full">
            
            {/* TEXT COLUMN (Order 2 on Mobile) */}
            <div className="w-full md:w-1/2 order-2 md:order-1 flex justify-center md:justify-start h-[35vh] md:h-auto items-start md:items-center">
               <div className="relative w-full max-w-lg h-full flex flex-col justify-start md:justify-center"> 
                  <AnimatePresence mode="wait">
                   <TextBlock 
                     key={activeStep} 
                     title={textContent[activeStep].title}
                     subtitle={textContent[activeStep].subtitle}
                   />
                  </AnimatePresence>
               </div>
            </div>

            {/* PHONE COLUMN (Order 1 on Mobile) */}
            {/* FIXED: Removed 'pt-16', using parent padding instead. Adjusted height to 45vh. */}
            <div className="w-full md:w-1/2 order-1 md:order-2 flex justify-center items-center md:items-center h-[95vh] md:h-auto pb-4 md:pb-0 md:pt-28">
               <PremiumPhone activeStep={activeStep} />
            </div>

          </div>
        </div>
      </div>

    </section>
  )
}

/* ================= TEXT BLOCK ================= */
function TextBlock({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="absolute inset-0 flex flex-col justify-start md:justify-center text-center md:text-left pt-4 md:pt-0"
    >
      <h3 className="text-4xl md:text-7xl font-light leading-[1.1] text-white tracking-tight">
        {title}
      </h3>
      <p className="mt-4 md:mt-6 text-base md:text-xl text-white/60 leading-relaxed font-light max-w-md mx-auto md:mx-0">
        {subtitle}
      </p>
    </motion.div>
  )
}

/* ================= PHONE COMPONENT ================= */
function PremiumPhone({ activeStep }) {
  return (
    <motion.div 
      // FIXED: Adjusted max-heights for better fit
      className="relative w-full max-w-[290px] md:max-w-[320px] aspect-[9/19] max-h-[50vh] md:max-h-[75vh]"
    >
      <div className="absolute inset-0 rounded-[2rem] md:rounded-[2.5rem] border-[6px] md:border-[8px] border-gray-800 shadow-2xl bg-gray-900 overflow-hidden ring-1 ring-white/10">
        <div className="relative w-full h-full bg-black">
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none z-30 opacity-50" />
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[30%] h-[4%] bg-black rounded-full z-40 border border-gray-800/50 shadow-inner" />
          
          <div className="relative w-full h-full bg-gradient-to-b from-gray-900 via-black to-gray-950 font-sans">
            <AnimatePresence mode="wait">
              
              {/* SCREEN 0: QR SCAN */}
              {activeStep === 0 && (
                <PhoneScreen key="scan">
                  <div className="flex flex-col items-center justify-center h-full px-6">
                    
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-xs text-white/60 mb-8 tracking-widest uppercase font-medium"
                    >
                      Camera View
                    </motion.div>
                    
                    {/* QR CODE SCAN AREA */}
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.3, type: "spring" }}
                      className="relative w-56 h-56 border-2 border-white/20 rounded-3xl overflow-hidden bg-white/5 backdrop-blur-sm"
                    >
                      {/* SCANNING LASER BEAM */}
                      <motion.div
                        animate={{ top: ["0%", "100%", "0%"] }}
                        transition={{ 
                          duration: 3, 
                          repeat: Infinity,
                          ease: "linear"
                        }}
                        className="absolute left-0 right-0 h-0.5 bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.8)] z-10"
                      />
                      
                      {/* QR CODE PATTERN */}
                      <div className="absolute inset-4 grid grid-cols-6 gap-2 opacity-50">
                        {[...Array(36)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: Math.random() > 0.5 ? 0.8 : 0.2 }}
                            transition={{ duration: 1, repeat: Infinity, repeatType: "reverse", delay: i * 0.05 }}
                            className="w-full h-full bg-white rounded-[2px]"
                          />
                        ))}
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="mt-8 px-4 py-2 bg-white/10 rounded-full border border-white/5 backdrop-blur-md"
                    >
                      <span className="text-xs text-white font-medium">Scanning...</span>
                    </motion.div>
                  </div>
                </PhoneScreen>
              )}


              {/* SCREEN 1: QUEUE STATUS */}
              {activeStep === 1 && (
                <PhoneScreen key="queue">
                  <div className="flex flex-col items-center justify-center h-full px-6 w-full">
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full bg-[#1A1A1A] border border-white/10 rounded-[2rem] p-6 shadow-2xl relative overflow-hidden"
                    >
                      {/* Abstract Background Blob */}
                      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl" />
                      
                      <div className="text-center relative z-10">
                        <div className="text-[10px] text-white/40 tracking-widest uppercase mb-4">Current Status</div>
                        
                        <div className="flex items-baseline justify-center gap-1 mb-2">
                          <span className="text-5xl font-bold text-white tracking-tighter">#3</span>
                        </div>
                        <div className="text-sm text-white/50 mb-6">in queue</div>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                            <span className="text-xs text-white/50">Barber</span>
                            <span className="text-xs font-semibold text-white">Mike</span>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                            <span className="text-xs text-white/50">Wait Time</span>
                            <span className="text-xs font-semibold text-blue-400">~15 min</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </PhoneScreen>
              )}
              {/* SCREEN 2: SUCCESS */}
              {activeStep === 2 && (
                <PhoneScreen key="success">
                  {/* GREEN FLASH */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.3, 0] }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 bg-emerald-500 pointer-events-none"
                  />
                  
                  <div className="flex flex-col items-center justify-center h-full px-6 relative z-10">
                    
                    {/* CHECKMARK */}
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                      className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.4)] mb-6"
                    >
                      <svg className="w-10 h-10 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>

                    <motion.h4 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-2xl font-bold text-white mb-2"
                    >
                      You're Next!
                    </motion.h4>
                    
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-sm text-white/50 text-center max-w-[200px]"
                    >
                      Please head to the barber chair. Mike is ready for you.
                    </motion.p>
                  </div>
                </PhoneScreen>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>
      
      {/* SHADOW FOR DEPTH */}
      <div className="absolute inset-x-10 bottom-0 h-4 bg-black blur-xl" />
    </motion.div>
  )
}

function PhoneScreen({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, filter: "blur(4px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(4px)" }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="absolute inset-0 w-full h-full"
    >
      {children}
    </motion.div>
  )
}