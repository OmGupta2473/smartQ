import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function JoinPage() {
  const navigate = useNavigate()
  const [shopCode, setShopCode] = useState("")

  const handleSubmit = () => {
    if (!shopCode.trim()) return
    navigate(`/${shopCode.trim().toUpperCase()}`)
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#020617] to-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md space-y-8 text-center">

        {/* HEADER */}
        <div>
          <h1 className="text-4xl font-light mb-2">
            Join the Queue
          </h1>
          <p className="text-white/60">
            Enter your shop code to get started
          </p>
        </div>

        {/* INPUT */}
        <div className="space-y-4">
          <input
            value={shopCode}
            onChange={(e) => setShopCode(e.target.value.toUpperCase())}
            onKeyPress={handleKeyPress}
            placeholder="Enter 6-digit shop code"
            maxLength={6}
            className="w-full px-6 py-4 text-center text-2xl tracking-widest rounded-xl bg-black/40 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition uppercase"
          />

          <button
            onClick={handleSubmit}
            disabled={shopCode.length !== 6}
            className={`w-full py-4 rounded-xl font-medium transition ${
              shopCode.length === 6
                ? "bg-white text-black hover:bg-white/90"
                : "bg-white/20 text-white/40 cursor-not-allowed"
            }`}
          >
            Continue
          </button>
        </div>

        {/* HELPER TEXT */}
        <p className="text-sm text-white/40">
          You can find the shop code displayed at the shop entrance
        </p>
      </div>
    </div>
  )
}