import { useState } from "react"
import { Users, Plus, Trash2, Check, Copy, Download } from "lucide-react"

// Mock Supabase - Replace with your actual client
const supabase = {
  auth: {
    signUp: async ({ email }) => {
      console.log("Sign up:", email)
      return { data: { user: { id: "user123" } }, error: null }
    }
  },
  from: (table) => ({
    insert: (data) => ({
      select: () => ({
        single: async () => {
          console.log("Insert:", table, data)
          return { 
            data: { 
              id: "shop123", 
              shop_code: "ABC123",
              ...data 
            }, 
            error: null 
          }
        }
      })
    })
  })
}

export default function ShopRegister() {
  const [step, setStep] = useState(1) // 1: Info, 2: Barbers, 3: Success
  const [loading, setLoading] = useState(false)
  
  // Step 1: Shop Info
  const [shopName, setShopName] = useState("")
  const [email, setEmail] = useState("")
  
  // Step 2: Barbers
  const [barbers, setBarbers] = useState([{ name: "" }])
  
  // Step 3: Success
  const [shopCode, setShopCode] = useState("")
  const [qrCodeUrl, setQrCodeUrl] = useState("")

  const addBarber = () => {
    if (barbers.length < 10) {
      setBarbers([...barbers, { name: "" }])
    }
  }

  const removeBarber = (index) => {
    if (barbers.length > 1) {
      setBarbers(barbers.filter((_, i) => i !== index))
    }
  }

  const updateBarber = (index, name) => {
    const updated = [...barbers]
    updated[index] = { name }
    setBarbers(updated)
  }

  const handleStep1Submit = async () => {
    if (!shopName.trim() || !email.trim()) return
    
    setLoading(true)
    try {
      // Sign up user
      const { error: authError } = await supabase.auth.signUp({
        email,
        password: Math.random().toString(36) // Magic link flow would replace this
      })
      
      if (authError) throw authError
      setStep(2)
    } catch (error) {
      console.error("Error:", error)
      alert("Failed to create account. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleStep2Submit = async () => {
    const validBarbers = barbers.filter(b => b.name.trim())
    if (validBarbers.length === 0) return
    
    setLoading(true)
    try {
      // Create shop
      const { data: shop, error: shopError } = await supabase
        .from("shops")
        .insert({
          name: shopName,
          shop_code: generateShopCode(),
          owner_id: "user123" // Would come from auth
        })
        .select()
        .single()
      
      if (shopError) throw shopError
      
      // Create barbers
      for (const barber of validBarbers) {
        await supabase.from("barbers").insert({
          shop_id: shop.id,
          name: barber.name
        })
      }
      
      setShopCode(shop.shop_code)
      setQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${window.location.origin}/${shop.shop_code}`)
      setStep(3)
    } catch (error) {
      console.error("Error:", error)
      alert("Failed to create shop. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const generateShopCode = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    return Array.from({ length: 6 }, () => 
      chars[Math.floor(Math.random() * chars.length)]
    ).join("")
  }

  const copyCode = () => {
    navigator.clipboard.writeText(shopCode)
    alert("Shop code copied!")
  }

  const downloadQR = () => {
    const link = document.createElement("a")
    link.href = qrCodeUrl
    link.download = `${shopName}-QR.png`
    link.click()
  }

  const handleKeyPress = (e, action) => {
    if (e.key === "Enter") {
      e.preventDefault()
      action()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#020617] to-black text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl">

        {/* PROGRESS INDICATOR */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all ${
                  step >= s 
                    ? "bg-white text-black" 
                    : "bg-white/10 text-white/40"
                }`}>
                  {step > s ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 3 && (
                  <div className={`w-16 md:w-24 h-0.5 mx-2 transition-all ${
                    step > s ? "bg-white" : "bg-white/10"
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-white/60">
            <span>Shop Info</span>
            <span>Add Barbers</span>
            <span>Get QR Code</span>
          </div>
        </div>

        {/* STEP 1: SHOP INFO */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-light mb-2">
                Register Your Shop
              </h1>
              <p className="text-white/60">
                Start managing your queue in minutes
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-white/60 mb-2">
                  Shop Name
                </label>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  onKeyPress={(e) => handleKeyPress(e, handleStep1Submit)}
                  placeholder="Elite Barbershop"
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-white/60 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyPress={(e) => handleKeyPress(e, handleStep1Submit)}
                  placeholder="owner@barbershop.com"
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition"
                />
                <p className="mt-2 text-xs text-white/40">
                  We'll send you a magic link to access your dashboard
                </p>
              </div>
            </div>

            <button
              onClick={handleStep1Submit}
              disabled={loading || !shopName.trim() || !email.trim()}
              className="w-full py-4 rounded-xl bg-white text-black font-medium hover:bg-white/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Continue"}
            </button>
          </div>
        )}

        {/* STEP 2: ADD BARBERS */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-light mb-2">
                Add Your Barbers
              </h2>
              <p className="text-white/60">
                Add at least one barber to get started
              </p>
            </div>

            <div className="space-y-3">
              {barbers.map((barber, index) => (
                <div key={index} className="flex gap-3">
                  <input
                    type="text"
                    value={barber.name}
                    onChange={(e) => updateBarber(index, e.target.value)}
                    placeholder={`Barber ${index + 1} name`}
                    className="flex-1 px-4 py-3 rounded-xl bg-black/40 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition"
                  />
                  {barbers.length > 1 && (
                    <button
                      onClick={() => removeBarber(index)}
                      className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition flex items-center justify-center"
                    >
                      <Trash2 className="w-5 h-5 text-red-400" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {barbers.length < 10 && (
              <button
                onClick={addBarber}
                className="w-full py-3 rounded-xl bg-white/5 border border-white/20 hover:bg-white/10 transition flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Another Barber
              </button>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-4 rounded-xl bg-white/5 border border-white/20 hover:bg-white/10 transition"
              >
                Back
              </button>
              <button
                onClick={handleStep2Submit}
                disabled={loading || !barbers.some(b => b.name.trim())}
                className="flex-1 py-4 rounded-xl bg-white text-black font-medium hover:bg-white/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Creating Shop..." : "Create Shop"}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SUCCESS */}
        {step === 3 && (
          <div className="text-center space-y-8">
            <div>
              <div className="w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-3xl md:text-4xl font-light mb-2">
                You're All Set! 🎉
              </h2>
              <p className="text-white/60">
                Your shop is ready to accept customers
              </p>
            </div>

            {/* QR CODE */}
            <div className="bg-white rounded-2xl p-8 inline-block">
              <img 
                src={qrCodeUrl} 
                alt="Shop QR Code"
                className="w-64 h-64"
              />
            </div>

            {/* SHOP CODE */}
            <div className="bg-white/5 border border-white/20 rounded-xl p-6">
              <p className="text-sm text-white/60 mb-2">Your Shop Code</p>
              <div className="flex items-center justify-center gap-4">
                <span className="text-4xl font-bold tracking-widest">
                  {shopCode}
                </span>
                <button
                  onClick={copyCode}
                  className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition"
                  title="Copy code"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="space-y-3">
              <button
                onClick={downloadQR}
                className="w-full py-4 rounded-xl bg-white text-black font-medium hover:bg-white/90 transition flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download QR Code
              </button>
              
              <button
                onClick={() => window.location.href = `/barber/${shopCode}`}
                className="w-full py-4 rounded-xl bg-white/5 border border-white/20 hover:bg-white/10 transition"
              >
                Go to Barber Dashboard
              </button>
            </div>

            <div className="pt-8 border-t border-white/10">
              <p className="text-sm text-white/60 mb-4">Next Steps:</p>
              <ul className="text-sm text-white/80 space-y-2 text-left max-w-md mx-auto">
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  Print the QR code and display it in your shop
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  Check your email for dashboard access link
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  Share the shop code with your barbers
                </li>
              </ul>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}