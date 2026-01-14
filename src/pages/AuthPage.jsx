import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Eye, EyeOff, Sparkles, CheckCircle } from "lucide-react"

// Mock auth functions - replace with your actual implementation
const authService = {
  signUp: async (email, password, fullName) => {
    console.log("Sign up:", { email, fullName })
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    return { success: true, user: { id: "123", email } }
  },
  signIn: async (email, password) => {
    console.log("Sign in:", email)
    await new Promise(resolve => setTimeout(resolve, 1000))
    return { success: true, user: { id: "123", email } }
  }
}

export default function AuthPage() {
  const [mode, setMode] = useState("signin") // 'signin' or 'signup'
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  
  // Form state
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [fullName, setFullName] = useState("")

  const handleSubmit = async () => {
    setError("")
    
    // Validation
    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }
    
    if (mode === "signup" && !fullName) {
      setError("Please enter your full name")
      return
    }
    
    setLoading(true)
    
    try {
      let result
      if (mode === "signup") {
        result = await authService.signUp(email, password, fullName)
      } else {
        result = await authService.signIn(email, password)
      }
      
      if (result.success) {
        // Redirect to onboarding or dashboard
        window.location.href = "/onboarding"
      } else {
        setError(result.error || "Authentication failed")
      }
    } catch (err) {
      setError(err.message || "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit()
    }
  }

  const toggleMode = () => {
    setMode(mode === "signin" ? "signup" : "signin")
    setError("")
  }

  return (
    <div className="min-h-screen bg-black flex">
      
      {/* LEFT SIDE: CINEMATIC BACKGROUND */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-purple-900/20" />
        
        {/* Animated Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
        />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-light tracking-wide">SmartQueue</span>
            </div>
            
            <h1 className="text-5xl font-light leading-tight mb-6">
              Revolutionize Your<br />Queue Management
            </h1>
            
            <p className="text-xl text-white/60 mb-12 max-w-md font-light">
              Join thousands of businesses that eliminated waiting times and delighted their customers.
            </p>
            
            {/* Testimonial */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl max-w-md">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-white/80 mb-4 leading-relaxed">
                "SmartQueue transformed our barbershop. We've seen a 40% increase in daily customers and zero walkouts."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500" />
                <div>
                  <div className="font-medium">Marcus Chen</div>
                  <div className="text-sm text-white/50">Elite Cuts, San Francisco</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* RIGHT SIDE: AUTH FORM */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          
          {/* Glass Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
            
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-light text-white mb-2">
                {mode === "signin" ? "Welcome Back" : "Get Started"}
              </h2>
              <p className="text-white/60">
                {mode === "signin" 
                  ? "Sign in to manage your queue" 
                  : "Create your account to get started"
                }
              </p>
            </div>
            
            {/* Error Message */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20"
                >
                  <p className="text-sm text-red-400">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Form */}
            <div className="space-y-5">
              
              <AnimatePresence mode="wait">
                {mode === "signup" && (
                  <motion.div
                    key="fullname"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <label className="block text-sm text-white/60 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div>
                <label className="block text-sm text-white/60 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition"
                />
              </div>
              
              <div>
                <label className="block text-sm text-white/60 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-12 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
              
              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-medium rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 mt-6"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  mode === "signin" ? "Sign In" : "Create Account"
                )}
              </button>
              
              {/* Toggle Mode */}
              <div className="text-center pt-6 border-t border-white/10">
                <p className="text-white/60 text-sm">
                  {mode === "signin" 
                    ? "Don't have an account? " 
                    : "Already have an account? "
                  }
                  <button
                    onClick={toggleMode}
                    className="text-blue-400 hover:text-blue-300 transition font-medium"
                  >
                    {mode === "signin" ? "Sign Up" : "Sign In"}
                  </button>
                </p>
              </div>
            </div>
          </div>
          
          {/* Features */}
          <div className="mt-8 space-y-3">
            {[
              "No credit card required",
              "Free for your first 100 customers",
              "24/7 customer support"
            ].map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="flex items-center gap-3 text-white/60 text-sm"
              >
                <CheckCircle className="w-5 h-5 text-green-400" />
                {feature}
              </motion.div>
            ))}
          </div>
          
        </motion.div>
      </div>
    </div>
  )
}