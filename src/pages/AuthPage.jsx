import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Eye, EyeOff, Sparkles, CheckCircle, ArrowRight, Loader2, Fingerprint } from "lucide-react"
import { useNavigate } from "react-router-dom"

// --- CONFIGURATION ---
// "Apple-style" smooth easing
const TRANSITION = { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }

// Mock auth functions
const authService = {
  signUp: async (email, password, fullName) => {
    console.log("Sign up:", { email, fullName })
    await new Promise(resolve => setTimeout(resolve, 1000))
    return { success: true }
  },
  signIn: async (email, password) => {
    console.log("Sign in:", email)
    await new Promise(resolve => setTimeout(resolve, 1000))
    return { success: true }
  },
  googleSignIn: async () => {
    console.log("Google sign in")
    await new Promise(resolve => setTimeout(resolve, 1000))
    return { success: true }
  }
}

export default function AuthPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState("signin")
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [focusedInput, setFocusedInput] = useState(null)
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [fullName, setFullName] = useState("")

  const handleSubmit = async () => {
    setError("")
    if (!email || !password) return setError("Please fill in all fields")
    if (mode === "signup" && !fullName) return setError("Please enter your full name")
    
    setLoading(true)
    try {
      let result = mode === "signup" 
        ? await authService.signUp(email, password, fullName) 
        : await authService.signIn(email, password)
      
      if (result.success) navigate("/onboarding")
      else setError(result.error || "Authentication failed")
    } catch (err) {
      setError(err.message || "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError("")
    setGoogleLoading(true)
    try {
      const result = await authService.googleSignIn()
      if (result.success) navigate("/onboarding")
      else setError(result.error || "Google sign-in failed")
    } catch (err) {
      setError(err.message)
    } finally {
      setGoogleLoading(false)
    }
  }

  const handleKeyPress = (e) => { if (e.key === "Enter") handleSubmit() }
  const toggleMode = () => { setMode(mode === "signin" ? "signup" : "signin"); setError("") }

  return (
    <div className="min-h-screen bg-[#020202] flex overflow-hidden relative font-sans text-white selection:bg-blue-500/30">
      
      {/* --- BACKGROUND (Clean & Lightweight) --- */}
      <div className="absolute inset-0 z-0">
        {/* Subtle base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#020202] to-black" />
        
        {/* Single Ambient Glow (Top Right) */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-blue-900/10 rounded-full blur-[120px] mix-blend-screen" />
        
        {/* Single Ambient Glow (Bottom Left) */}
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-purple-900/10 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      {/* --- LEFT SIDE: VISUALS (Desktop) --- */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-center px-16 z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={TRANSITION}
        >
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md">
              <Sparkles className="w-5 h-5 text-blue-400" />
            </div>
            <span className="text-xl font-medium tracking-wide text-white/90">SmartQueue</span>
          </div>

          {/* Headline */}
          <h1 className="text-6xl font-medium leading-[1.1] mb-6 tracking-tight text-white">
            Simplify your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              customer flow.
            </span>
          </h1>

          <p className="text-lg text-white/50 max-w-md leading-relaxed mb-12">
            The intelligent way to manage appointments and walk-ins. Zero hardware, instant setup.
          </p>

          {/* Floating Element (Replaces the heavy tilt card) */}
          {/* Automatic float animation is much lighter than mouse tracking */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-sm bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-md"
          >
             <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 shadow-lg flex items-center justify-center">
                  <Fingerprint className="w-5 h-5 text-white/90" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Secure Access</div>
                  <div className="text-xs text-white/40">Biometric & Cloud Verified</div>
                </div>
             </div>
             <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-blue-500"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, delay: 1 }}
                />
             </div>
          </motion.div>

        </motion.div>
      </div>

      {/* --- RIGHT SIDE: FORM --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 z-10 bg-[#020202]">
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...TRANSITION, delay: 0.1 }}
          className="w-full max-w-[400px]"
        >
          {/* Layout prop enables smooth height resizing when switching modes */}
          <motion.div 
            layout
            className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl"
          >
            
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-white mb-2">
                {mode === "signin" ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-white/40 text-sm">
                {mode === "signin" ? "Enter your details to sign in." : "Start your free 30-day trial."}
              </p>
            </div>

            {/* Google Button */}
            <button
              onClick={handleGoogleSignIn}
              disabled={googleLoading || loading}
              className="w-full h-11 bg-white text-black font-medium rounded-xl flex items-center justify-center gap-2.5 transition-all hover:bg-gray-100 active:scale-[0.98] disabled:opacity-70"
            >
              {googleLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-sm">Google</span>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-medium">
                <span className="bg-[#0b0b0b] px-3 text-white/30">Or</span>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {mode === "signup" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className={`relative group rounded-xl border transition-colors ${focusedInput === 'fullname' ? 'border-blue-500/50 bg-blue-500/5' : 'border-white/10 bg-white/5'}`}>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        onFocus={() => setFocusedInput('fullname')}
                        onBlur={() => setFocusedInput(null)}
                        className="w-full px-4 py-3 bg-transparent text-white outline-none placeholder:text-white/20 text-sm"
                        placeholder="Full Name"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className={`relative group rounded-xl border transition-colors ${focusedInput === 'email' ? 'border-blue-500/50 bg-blue-500/5' : 'border-white/10 bg-white/5'}`}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedInput('email')}
                  onBlur={() => setFocusedInput(null)}
                  className="w-full px-4 py-3 bg-transparent text-white outline-none placeholder:text-white/20 text-sm"
                  placeholder="name@company.com"
                />
              </div>

              <div className={`relative group rounded-xl border transition-colors ${focusedInput === 'password' ? 'border-blue-500/50 bg-blue-500/5' : 'border-white/10 bg-white/5'}`}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  onFocus={() => setFocusedInput('password')}
                  onBlur={() => setFocusedInput(null)}
                  className="w-full px-4 py-3 bg-transparent text-white outline-none placeholder:text-white/20 text-sm pr-10"
                  placeholder="Password"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-white/30 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-2 overflow-hidden"
                >
                  <CheckCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <p className="text-xs text-red-300">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main Action Button */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full mt-6 h-11 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-blue-900/20"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>{mode === "signin" ? "Sign In" : "Create Account"}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Toggle Footer */}
            <div className="mt-6 text-center">
              <p className="text-white/40 text-xs">
                {mode === "signin" ? "No account yet?" : "Already have an account?"}
                <button
                  onClick={toggleMode}
                  className="ml-2 text-blue-400 hover:text-blue-300 transition-colors font-medium"
                >
                  {mode === "signin" ? "Sign up" : "Sign in"}
                </button>
              </p>
            </div>

          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}