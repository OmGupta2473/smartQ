import StickyScrollSection from "../components/StickyScrollSection"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    // FIXED: Removed 'overflow-hidden'. This allows the sticky child to work.
    <div className="min-h-screen bg-gradient-to-b from-[#020617] to-black text-white">
      
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-4">
        
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-4">
          SmartQueue
        </h1>

        <p className="text-lg md:text-xl text-white/70 max-w-md">
          Smart way to join the queue for barber shops.
          <br />
          No waiting. No confusion.
        </p>

        <button
          onClick={() => console.log("Join Queue clicked")}
          className="mt-10 px-8 py-4 rounded-full bg-white text-black font-medium hover:bg-white/90 transition"
        >
          Join the Queue
        </button>
      </section>

      {/* THE PINNED SCROLL ANIMATION SECTION */}
      <StickyScrollSection />
    </div>
  )
}

/* ================= NAVBAR ================= */

function Navbar() {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300
        ${scrolled ? "bg-black/80" : "bg-white/10"}
        backdrop-blur-2xl border border-white/20 rounded-full`}
    >
      <nav className="flex items-center gap-8 px-6 py-3">
        <span className="text-sm font-medium tracking-wide text-white">SmartQueue</span>
        <div className="hidden md:flex items-center gap-6 text-sm text-white/70">
          <a href="#" className="hover:text-white transition cursor-pointer">Solutions</a>
          <a href="#" className="hover:text-white transition cursor-pointer">Resources</a>
          <a href="#" className="hover:text-white transition cursor-pointer">Company</a>
          <a href="#" className="hover:text-white transition cursor-pointer">Contact</a>
        </div>
        
        {/* UPDATED BUTTON: Navigates to /auth */}
        <button 
          onClick={() => navigate('/auth')}
          className="ml-2 px-4 py-1.5 rounded-full bg-white text-black text-sm font-medium hover:bg-white/90 transition"
        >
          Register Your Shop
        </button>
      </nav>
    </header>
  )
}