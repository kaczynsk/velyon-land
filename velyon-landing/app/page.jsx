'use client';

import { useState, useEffect } from 'react';

export default function VelyonLanding() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white overflow-hidden">
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: \`
            linear-gradient(to right, #1a1a1a 1px, transparent 1px),
            linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)
          \`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="fixed top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <header className="relative z-10 px-6 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight">VELYON</span>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section className="px-6 pt-20 pb-32">
          <div className="max-w-6xl mx-auto">
            <div className={\`inline-flex items-center space-x-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-8 transition-all duration-700 \${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}\`}>
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-sm text-blue-400 font-medium">Early Access • 3 Spots Remaining</span>
            </div>

            <h1 className={\`text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] mb-8 transition-all duration-700 delay-100 \${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}\`}>
              <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                Stop Chasing Clients.
              </span>
              <br />
              <span className="text-white">Let AI Hunt Them.</span>
            </h1>

            <p className={\`text-xl md:text-2xl text-gray-400 max-w-3xl mb-12 leading-relaxed transition-all duration-700 delay-200 \${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}\`}>
              VELYON finds your perfect clients, researches their business, writes personalized outreach, and hands you a ready-to-send playbook. <span className="text-white font-semibold">Every single week.</span>
            </p>

            <div className={\`transition-all duration-700 delay-300 \${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}\`}>
              <a 
                href="https://form.typeform.com/to/uIfl3XjL" 
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center space-x-3 px-8 py-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-lg font-bold hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
              >
                <span>Apply for Free Beta Access</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <p className="text-sm text-gray-500 mt-4">No credit card • 3 beta spots left • Closes Friday</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-24 bg-gradient-to-b from-transparent to-black/30">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-red-500/50 transition-all duration-300">
                <div className="text-4xl mb-4">📉</div>
                <h3 className="text-xl font-bold mb-3">Inconsistent Pipeline</h3>
                <p className="text-gray-400 leading-relaxed">Referrals dried up. Cold outreach feels like spam. Your calendar has gaps.</p>
              </div>
              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-red-500/50 transition-all duration-300">
                <div className="text-4xl mb-4">⏰</div>
                <h3 className="text-xl font-bold mb-3">10+ Hours Per Week</h3>
                <p className="text-gray-400 leading-relaxed">Manually searching LinkedIn, researching prospects, crafting personalized emails.</p>
              </div>
              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-red-500/50 transition-all duration-300">
                <div className="text-4xl mb-4">💸</div>
                <h3 className="text-xl font-bold mb-3">Agencies Charging \$2k+</h3>
                <p className="text-gray-400 leading-relaxed">Lead gen agencies want retainers. VA's need training. Tools need you to do the work.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-24">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-black mb-16 text-center">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">How VELYON Works</span>
            </h2>
            <div className="space-y-12">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8 group">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">🎯</div>
                <div className="flex-shrink-0">
                  <div className="text-sm font-mono text-blue-400 mb-2">STEP 01</div>
                  <h3 className="text-2xl font-bold mb-2">Tell Us Your Dream Client</h3>
                  <p className="text-gray-400 max-w-2xl leading-relaxed">5-minute onboarding. Industry, company size, pain points. That's it.</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8 group">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">🤖</div>
                <div className="flex-shrink-0">
                  <div className="text-sm font-mono text-blue-400 mb-2">STEP 02</div>
                  <h3 className="text-2xl font-bold mb-2">AI Hunts & Researches 50 Prospects</h3>
                  <p className="text-gray-400 max-w-2xl leading-relaxed">Our AI scours LinkedIn, company websites, news, and social media. Builds a dossier on each prospect: recent wins, pain points, decision-makers.</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8 group">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">📧</div>
                <div className="flex-shrink-0">
                  <div className="text-sm font-mono text-blue-400 mb-2">STEP 03</div>
                  <h3 className="text-2xl font-bold mb-2">Get Personalized Outreach Scripts</h3>
                  <p className="text-gray-400 max-w-2xl leading-relaxed">Every Monday, receive 50 researched leads + AI-written emails tailored to each prospect. Review, tweak if needed, send.</p>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8 group">
                <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">📈</div>
                <div className="flex-shrink-0">
                  <div className="text-sm font-mono text-blue-400 mb-2">STEP 04</div>
                  <h3 className="text-2xl font-bold mb-2">Close Deals (We Track Results)</h3>
                  <p className="text-gray-400 max-w-2xl leading-relaxed">Simple dashboard shows open rates, replies, conversions. We optimize based on what works for YOUR business.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-24 bg-white/5">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-black mb-12 text-center">Early Results</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-black/50 border border-white/10 rounded-2xl">
                <div className="text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">73%</div>
                <div className="text-xl font-bold mb-1">Open Rate</div>
                <div className="text-sm text-gray-500">vs. 21% industry avg.</div>
              </div>
              <div className="text-center p-8 bg-black/50 border border-white/10 rounded-2xl">
                <div className="text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">28%</div>
                <div className="text-xl font-bold mb-1">Reply Rate</div>
                <div className="text-sm text-gray-500">vs. 8% industry avg.</div>
              </div>
              <div className="text-center p-8 bg-black/50 border border-white/10 rounded-2xl">
                <div className="text-5xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">4.2x</div>
                <div className="text-xl font-bold mb-1">ROI</div>
                <div className="text-sm text-gray-500">Client avg. in beta</div>
              </div>
            </div>
            <p className="text-center text-gray-500 text-sm mt-8">*Based on 3 beta clients over 30 days</p>
          </div>
        </section>

        <section className="px-6 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-black mb-6">Beta Pricing</h2>
            <div className="inline-block p-12 bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-2 border-blue-500/50 rounded-3xl">
              <div className="text-6xl font-black mb-4">
                <span className="line-through text-gray-600">\$497</span>
                <span className="ml-4 text-white">\$0</span>
              </div>
              <p className="text-xl text-gray-300 mb-2">First 60 days completely free</p>
              <p className="text-sm text-gray-500">Then \$297/mo (lock in beta price forever)</p>
            </div>
            <p className="text-gray-400 mt-8 max-w-2xl mx-auto">We're validating demand. First 5 users get lifetime beta pricing + 2 months free. After that, it's \$497/mo.</p>
          </div>
        </section>

        <section className="px-6 py-32 bg-gradient-to-t from-blue-600/10 to-transparent">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-black mb-6">Ready to Stop Prospecting<br />and Start Closing?</h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">Join 3 agency owners who are already testing VELYON. Beta closes this Friday.</p>
            <a 
              href="https://form.typeform.com/to/uIfl3XjL" 
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-3 px-12 py-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-xl font-bold hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
            >
              <span>Apply for Beta Access (Free)</span>
              <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <p className="text-sm text-gray-500 mt-6">Takes 2 minutes • No credit card required</p>
          </div>
        </section>

        <footer className="px-6 py-12 border-t border-white/10">
          <div className="max-w-6xl mx-auto text-center text-gray-500 text-sm">
            <p>© 2026 VELYON. Early access product. Subject to availability.</p>
            <p className="mt-2">Questions? <a href="mailto:hello@velyon.ai" className="text-blue-400 hover:text-blue-300">hello@velyon.ai</a></p>
          </div>
        </footer>
      </main>
    </div>
  );
}
