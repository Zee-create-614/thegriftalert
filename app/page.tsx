"use client";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Load Twitter widget script
    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/95 backdrop-blur border-b border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl receipt-pulse">🧾</div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white">
                THE GRIFT ALERT
              </h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#cc0000] font-semibold -mt-0.5">
                We Keep Receipts
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="receipt-pulse w-2 h-2 rounded-full bg-[#cc0000] inline-block"></span>
              <span className="text-xs font-semibold text-[#cc0000] uppercase tracking-wider">Exposing</span>
            </div>
            <a href="#alerts" className="hidden sm:inline-block border border-[#cc0000] text-[#cc0000] hover:bg-[#cc0000] hover:text-white text-sm font-bold px-4 py-2 rounded transition-colors">
              Get Alerts
            </a>
            <a
              href="https://x.com/TheGriftAlert"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0044cc] hover:bg-[#0033aa] text-white text-sm font-bold px-4 py-2 rounded transition-colors"
            >
              Follow on 𝕏
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-[#cc0000]/10 border border-[#cc0000]/30 rounded-full px-4 py-1.5 mb-8">
            <span className="text-2xl">🧾</span>
            <span className="text-sm font-semibold text-[#cc0000]">KEEPING RECEIPTS</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.05] mb-6">
            No Grift.<br />No Escape.<br />
            <span className="text-[#cc0000]">Just Receipts.</span>
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Investigative, snarky, bipartisan exposés. Politicians, CEOs, influencers — 
            anyone grifting gets exposed. We keep the receipts. 🧾
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://x.com/TheGriftAlert"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#cc0000] hover:bg-[#aa0000] text-white font-bold text-lg px-8 py-4 rounded-lg transition-colors shadow-lg shadow-[#cc0000]/20"
            >
              Follow @TheGriftAlert →
            </a>
            <a
              href="#alerts"
              className="border border-neutral-700 hover:border-[#0044cc] text-white font-bold text-lg px-8 py-4 rounded-lg transition-colors"
            >
              Get Grift Alerts
            </a>
          </div>
        </div>
      </section>

      {/* What We Expose */}
      <section className="py-20 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            What We Expose
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🏛️",
                title: "Politicians",
                desc: "Campaign lies, broken promises, and backroom deals. Left or right — we expose them all.",
              },
              {
                icon: "💼", 
                title: "Corporate Executives",
                desc: "CEO grift, shareholder scams, and executive bonuses while laying off workers.",
              },
              {
                icon: "📱",
                title: "Influencers",
                desc: "Fake lifestyles, pump and dump schemes, and selling courses on things they've never done.",
              },
              {
                icon: "❤️",
                title: "Nonprofits",
                desc: "Charity scams, executive salaries, and 'fundraising' that goes nowhere but pockets.",
              },
              {
                icon: "💊",
                title: "Pharma",
                desc: "Price gouging, regulatory capture, and miracle cures that somehow never work.",
              },
              {
                icon: "🎯",
                title: "Anyone Grifting",
                desc: "If you're running a scam, we'll find you. No one is safe from the receipts.",
              },
            ].map((item, i) => (
              <div key={i} className="grift-card rounded-xl p-6">
                <span className="text-3xl mb-4 block">{item.icon}</span>
                <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                <p className="text-neutral-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Feed */}
      <section className="py-16 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-2xl receipt-pulse">🧾</span>
            <h3 className="text-2xl font-bold text-white">Live Receipts</h3>
            <span className="text-sm text-neutral-500">— Latest exposés from @TheGriftAlert</span>
          </div>
          <div className="rounded-xl overflow-hidden border border-[#1a1a1a] bg-[#0a0a0a]">
            <a
              className="twitter-timeline"
              data-theme="dark"
              data-chrome="noheader nofooter noborders transparent"
              data-height="800"
              data-link-color="#cc0000"
              href="https://twitter.com/TheGriftAlert"
            >
              Loading live receipts...
            </a>
          </div>
        </div>
      </section>

      {/* Email Signup */}
      <section id="alerts" className="py-20 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-gradient-to-br from-[#111111] to-[#0a0a0a] border-2 border-transparent rounded-2xl p-8 md:p-12 text-center receipt-bg">
            <div className="inline-flex items-center gap-2 bg-[#cc0000]/10 border border-[#cc0000]/30 rounded-full px-3 py-1 mb-6">
              <span className="text-lg">🧾</span>
              <span className="text-xs font-semibold text-[#cc0000]">GRIFT ALERTS</span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-3">
              Get the Receipts First
            </h3>
            <p className="text-neutral-400 mb-8">
              Be first to see the receipts. When we expose a grift, you'll know before anyone else. No spam. Just receipts. 🧾
            </p>
            <EmailSignup />
          </div>
        </div>
      </section>

      {/* Tip Line */}
      <section className="py-20 px-4 border-t border-[#1a1a1a]">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            🧾 Got a Grift? Send Us the Receipts.
          </h3>
          <p className="text-neutral-400 mb-6">
            If you have evidence of grift — screenshots, documents, insider info — we want to see it.
            Help us expose the scammers.
          </p>
          <a
            href="mailto:tips@thegriftalert.com"
            className="inline-block border-2 border-transparent bg-gradient-to-r from-[#cc0000] to-[#0044cc] text-white font-semibold px-6 py-3 rounded-lg transition-all hover:shadow-lg"
          >
            tips@thegriftalert.com
          </a>
          <p className="text-xs text-neutral-600 mt-3">All tips reviewed. Sources protected. Receipts verified.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1a1a1a] py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧾</span>
            <span className="text-sm font-bold text-neutral-500">THE GRIFT ALERT</span>
          </div>
          <p className="text-xs text-neutral-600">
            © 2026 The Grift Alert. All rights reserved. We keep receipts.
          </p>
          <a
            href="https://x.com/TheGriftAlert"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-500 hover:text-[#cc0000] transition-colors"
          >
            @TheGriftAlert
          </a>
        </div>
      </footer>
    </div>
  );
}

function EmailSignup() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const btn = form.querySelector("button") as HTMLButtonElement;
    const msg = document.getElementById("signup-msg");
    
    btn.disabled = true;
    btn.textContent = "Subscribing...";
    
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (msg) {
        msg.textContent = data.ok ? "✅ You're in. Watch for the receipts. 🧾" : data.error || "Something went wrong.";
        msg.className = data.ok ? "text-sm mt-3 text-green-500" : "text-sm mt-3 text-red-500";
      }
      if (data.ok) form.reset();
    } catch {
      if (msg) {
        msg.textContent = "Something went wrong. Try again.";
        msg.className = "text-sm mt-3 text-red-500";
      }
    }
    btn.disabled = false;
    btn.textContent = "Subscribe";
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input
          type="email"
          name="email"
          required
          placeholder="your@email.com"
          className="flex-1 bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-[#cc0000] transition-colors"
        />
        <button
          type="submit"
          className="bg-[#cc0000] hover:bg-[#aa0000] text-white font-bold px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
        >
          Subscribe
        </button>
      </form>
      <p id="signup-msg" className="text-sm mt-3 text-center"></p>
    </div>
  );
}