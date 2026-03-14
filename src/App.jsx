import React from 'react';
import { 
  Star, Shield, Target, Megaphone, FileText, Briefcase, 
  Mic, Handshake, Calculator, LineChart, Database, Zap, 
  Clock, Repeat, ArrowRight, CheckCircle, TrendingUp, Layers
} from 'lucide-react';

const App = () => {
  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER */}
        <div className="text-center space-y-2 mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            THE RETIREMENT AUTHORITY
          </h1>
          <p className="text-xl text-blue-600 font-semibold tracking-widest uppercase">Business Operating System</p>
        </div>

        {/* LAYER 1: THE NORTH STAR */}
        <section className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 text-slate-800">
            <Star size={300} />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full text-blue-200 text-sm font-medium border border-slate-700">
                <Star size={16} /> LAYER 1 — THE NORTH STAR
              </div>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                The Retirement Intelligence Authority for Indian Tech Professionals
              </h2>
              <p className="text-lg text-slate-300 max-w-2xl">
                <strong className="text-white">Mission:</strong> Help Indian tech professionals build a ₹5+ crore retirement system that survives AI disruption, market crashes and inflation.
              </p>
            </div>
            
            <div className="flex-1 w-full bg-slate-800 rounded-2xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-300">
                <Shield size={24} /> Triple-Proof System
              </h3>
              <ul className="space-y-3 mb-6 font-medium text-lg">
                <li className="flex items-center gap-3"><CheckCircle className="text-emerald-400" size={20} /> AI-proof</li>
                <li className="flex items-center gap-3"><CheckCircle className="text-emerald-400" size={20} /> Market-proof</li>
                <li className="flex items-center gap-3"><CheckCircle className="text-emerald-400" size={20} /> Inflation-proof</li>
              </ul>
              
              <div className="pt-4 border-t border-slate-600">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Target ICP</h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-slate-200">
                  <div className="bg-slate-700 p-2 rounded">Indian IT in GCCs</div>
                  <div className="bg-slate-700 p-2 rounded">Age 28–45</div>
                  <div className="bg-slate-700 p-2 rounded">Income ₹25–60L</div>
                  <div className="bg-slate-700 p-2 rounded">High Responsibility</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LAYER 2: KPI ENGINE */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg"><Layers size={20} /></div>
            <h2 className="text-2xl font-bold text-slate-900">LAYER 2 — Key Person of Influence Engine</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* PITCH */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
              <div className="text-blue-600 mb-3"><Megaphone size={32} /></div>
              <h3 className="font-bold text-lg mb-2">1. PITCH</h3>
              <p className="text-sm font-semibold text-slate-700 italic mb-4">"The Triple-Proof Retirement Blueprint"</p>
              <ul className="text-xs text-slate-600 space-y-2">
                <li>• AI layoffs vs resilience</li>
                <li>• FIRE myths in India</li>
                <li>• Salary traps in GCCs</li>
                <li>• EMI slavery</li>
                <li>• Misunderstood math</li>
              </ul>
            </div>

            {/* PUBLISH */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
              <div className="text-blue-600 mb-3"><FileText size={32} /></div>
              <h3 className="font-bold text-lg mb-2">2. PUBLISH</h3>
              <div className="mb-3">
                <span className="text-xs font-bold text-slate-500 uppercase">Channels</span>
                <p className="text-xs text-slate-600">LinkedIn, YouTube, Blog, Newsletter, Podcasts</p>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase">Target</span>
                <p className="text-xs font-semibold text-blue-600 bg-blue-50 p-2 rounded mt-1">3-5 posts/wk → 150+ posts/yr</p>
              </div>
            </div>

            {/* PRODUCT */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
              <div className="text-blue-600 mb-3"><Briefcase size={32} /></div>
              <h3 className="font-bold text-lg mb-2">3. PRODUCT</h3>
              <div className="space-y-2">
                <div className="text-xs flex justify-between border-b border-slate-100 pb-1"><span className="text-slate-500">Free</span> <span className="font-medium text-slate-800">Scorecard</span></div>
                <div className="text-xs flex justify-between border-b border-slate-100 pb-1"><span className="text-slate-500">Low</span> <span className="font-medium text-slate-800">Workshop</span></div>
                <div className="text-xs flex justify-between border-b border-slate-100 pb-1"><span className="text-slate-500">Mid</span> <span className="font-medium text-slate-800">DIY System</span></div>
                <div className="text-xs flex justify-between border-b border-slate-100 pb-1"><span className="text-slate-500">High</span> <span className="font-medium text-slate-800">Advisory</span></div>
                <div className="text-xs flex justify-between"><span className="text-slate-500">Prem</span> <span className="font-medium text-slate-800">Mastermind</span></div>
              </div>
            </div>

            {/* PROFILE */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
              <div className="text-blue-600 mb-3"><Mic size={32} /></div>
              <h3 className="font-bold text-lg mb-2">4. PROFILE</h3>
              <p className="text-xs text-slate-600 mb-3">Become the visible retirement authority.</p>
              <ul className="text-xs text-slate-600 space-y-2">
                <li>• Podcast interviews</li>
                <li>• Guest articles</li>
                <li>• Conference talks</li>
                <li>• Financial media</li>
                <li>• Tech events</li>
              </ul>
            </div>

            {/* PARTNERSHIPS */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
              <div className="text-blue-600 mb-3"><Handshake size={32} /></div>
              <h3 className="font-bold text-lg mb-2">5. PARTNERS</h3>
              <p className="text-xs text-slate-600 mb-3">Strategic alliances.</p>
              <ul className="text-xs text-slate-600 space-y-2">
                <li>• Tech communities</li>
                <li>• Startup founders</li>
                <li>• GCC HR leaders</li>
                <li>• Tax consultants</li>
                <li>• Fintech platforms</li>
              </ul>
            </div>
          </div>
        </section>

        {/* LAYER 3 & 4: ENGINES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LAYER 3: LEAD ENGINE */}
          <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-600 text-white p-2 rounded-lg"><Target size={20} /></div>
              <h2 className="text-xl font-bold text-slate-900">LAYER 3 — The Lead Engine</h2>
            </div>
            
            <div className="bg-indigo-50 rounded-xl p-5 border border-indigo-100">
              <h3 className="text-lg font-bold text-indigo-900 mb-2">Sovereign Retirement Reality Check</h3>
              <p className="text-sm text-indigo-700 mb-4">Engineers love diagnostics. This generates leads, educates, and creates data.</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Inputs</h4>
                  <ul className="text-xs space-y-1 text-slate-600 font-mono">
                    <li>→ Age & Salary</li>
                    <li>→ RSUs & Investments</li>
                    <li>→ EMIs & Expenses</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-emerald-500 uppercase tracking-wider mb-2">Outputs</h4>
                  <ul className="text-xs space-y-1 text-slate-700 font-semibold">
                    <li>★ Sovereignty Score</li>
                    <li>★ Fragility Index</li>
                    <li>★ AI Career Risk Score</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* LAYER 4: DEMAND ENGINE */}
          <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-orange-500 text-white p-2 rounded-lg"><TrendingUp size={20} /></div>
              <h2 className="text-xl font-bold text-slate-900">LAYER 4 — Demand Engine</h2>
            </div>
            
            <p className="text-sm text-slate-600 mb-4 font-medium">Campaign Structure: <span className="text-orange-600">Education → Insight → Offer</span></p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="font-bold text-slate-400 text-sm w-16">Month 1</div>
                <div className="flex-1 text-sm font-medium text-slate-700">Content + Insights</div>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="font-bold text-slate-400 text-sm w-16">Month 2</div>
                <div className="flex-1 text-sm font-medium text-slate-700">Workshop + Report</div>
              </div>
              <div className="flex items-center gap-3 bg-orange-50 p-3 rounded-lg border border-orange-200">
                <div className="font-bold text-orange-500 text-sm w-16">Month 3</div>
                <div className="flex-1 text-sm font-bold text-orange-700">Advisory Offers</div>
              </div>
            </div>
          </section>
        </div>

        {/* LAYER 5: THE INTELLIGENCE PLATFORM */}
        <section className="bg-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-xl border border-slate-800">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="md:w-1/3">
              <div className="inline-flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full text-slate-300 text-sm font-medium border border-slate-700 mb-4">
                <Database size={16} /> LAYER 5
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">The Intelligence Platform</h2>
              <p className="text-slate-400 text-sm">Long-term platform assets where the <strong className="text-blue-400">real moat forms.</strong></p>
            </div>
            
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <h3 className="text-blue-400 font-bold mb-3 flex items-center gap-2"><Calculator size={18} /> Digital Tools</h3>
                <ul className="text-sm text-slate-300 space-y-2">
                  <li>• Retirement corpus simulator</li>
                  <li>• AI job risk financial model</li>
                  <li>• FIRE probability calculator</li>
                  <li>• Lifestyle inflation simulator</li>
                </ul>
              </div>
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <h3 className="text-emerald-400 font-bold mb-3 flex items-center gap-2"><LineChart size={18} /> Data Assets</h3>
                <ul className="text-sm text-slate-300 space-y-2">
                  <li>• Tech retirement gap averages</li>
                  <li>• Salary growth patterns</li>
                  <li>• Investment behavior insights</li>
                  <li>• Salary vs retirement datasets</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* LAYER 6: THE 24 BUSINESS ASSETS */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-emerald-500 text-white p-2 rounded-lg"><Layers size={20} /></div>
            <h2 className="text-xl font-bold text-slate-900">LAYER 6 — Compounding Assets</h2>
            <span className="text-sm text-slate-500 hidden md:inline ml-2">(Income follows assets)</span>
          </div>
          
          <div className="flex flex-wrap gap-2 md:gap-3">
            {['Content library', 'Retirement methodology', 'Signature framework', 'Personal brand', 'Audience list', 'Lead scorecard', 'Workshops', 'Courses', 'Advisory service', 'Community', 'Research reports', 'Automation systems'].map((asset, i) => (
              <span key={i} className="bg-white border border-slate-200 text-slate-700 px-3 py-2 rounded-full text-sm font-medium shadow-sm">
                {asset}
              </span>
            ))}
          </div>
        </section>

        {/* LAYER 7: DAILY EXECUTION LOOP */}
        <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-900 text-white p-2 rounded-lg"><Clock size={20} /></div>
              <h2 className="text-xl font-bold text-slate-900">LAYER 7 — Daily Execution Loop</h2>
            </div>
            <div className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">3 Hours / Day</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-2 border-slate-100 p-5 rounded-xl text-center">
              <div className="text-2xl font-black text-slate-200 mb-2">01</div>
              <h3 className="font-bold text-slate-800 mb-2">Authority Creation</h3>
              <p className="text-xs text-slate-500 mb-3">Create 1 idea (Post, Video, Newsletter)</p>
              <div className="text-xs font-bold text-blue-600 bg-blue-50 py-1 rounded">Target: 365 ideas/yr</div>
            </div>
            
            <div className="border-2 border-slate-100 p-5 rounded-xl text-center">
              <div className="text-2xl font-black text-slate-200 mb-2">02</div>
              <h3 className="font-bold text-slate-800 mb-2">Asset Building</h3>
              <p className="text-xs text-slate-500 mb-3">Work on 1 platform asset (Tool, Report)</p>
              <div className="text-xs font-bold text-blue-600 bg-blue-50 py-1 rounded">Focus: Compounding value</div>
            </div>
            
            <div className="border-2 border-slate-100 p-5 rounded-xl text-center">
              <div className="text-2xl font-black text-slate-200 mb-2">03</div>
              <h3 className="font-bold text-slate-800 mb-2">Distribution</h3>
              <p className="text-xs text-slate-500 mb-3">Engage market (Comments, DMs, Communities)</p>
              <div className="text-xs font-bold text-blue-600 bg-blue-50 py-1 rounded">Focus: Build attention</div>
            </div>
          </div>
        </section>

        {/* BOTTOM DASHBOARD: TIMELINE, FEEDBACK, TRACKER */}
        <div className="space-y-8 bg-slate-50 border-t-2 border-slate-200 pt-8 mt-8">
          
          {/* THE GROWTH TIMELINE */}
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">The Growth Timeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 border-2 border-blue-500 rounded-lg shadow-sm">
                <div className="font-bold text-blue-600 text-sm">Year 1</div>
                <div className="font-bold text-slate-800">Authority Building</div>
                <div className="text-xs text-slate-500 mt-1">Content, Scorecard, Workshops</div>
              </div>
              <div className="bg-white p-4 border-2 border-indigo-500 rounded-lg shadow-sm">
                <div className="font-bold text-indigo-600 text-sm">Year 2</div>
                <div className="font-bold text-slate-800">Market Recognition</div>
                <div className="text-xs text-slate-500 mt-1">Podcasts, Speaking, Community</div>
              </div>
              <div className="bg-white p-4 border-2 border-purple-500 rounded-lg shadow-sm">
                <div className="font-bold text-purple-600 text-sm">Year 3</div>
                <div className="font-bold text-slate-800">Platform Dominance</div>
                <div className="text-xs text-slate-500 mt-1">Tools, Data, Research</div>
              </div>
              <div className="bg-slate-900 p-4 border-2 border-emerald-400 rounded-lg shadow-sm text-white">
                <div className="font-bold text-emerald-400 text-sm">Year 5</div>
                <div className="font-bold">Industry Authority</div>
                <div className="text-xs text-slate-400 mt-1">Retirement Intelligence Platform</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* THE FEEDBACK LOOP */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <Repeat size={16} /> Compounding Feedback Loop
              </h3>
              <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-700">
                <span className="bg-slate-100 px-3 py-2 rounded-md">Content</span>
                <ArrowRight size={14} className="text-blue-500" />
                <span className="bg-slate-100 px-3 py-2 rounded-md">Scorecard</span>
                <ArrowRight size={14} className="text-blue-500" />
                <span className="bg-slate-100 px-3 py-2 rounded-md">Data</span>
                <ArrowRight size={14} className="text-blue-500" />
                <span className="bg-slate-100 px-3 py-2 rounded-md">Insights</span>
                <ArrowRight size={14} className="text-blue-500" />
                <span className="bg-slate-100 px-3 py-2 rounded-md">Authority</span>
                <ArrowRight size={14} className="text-blue-500" />
                <span className="bg-slate-100 px-3 py-2 rounded-md">Clients</span>
                <ArrowRight size={14} className="text-blue-500" />
                <span className="bg-slate-100 px-3 py-2 rounded-md">Case Studies</span>
                <ArrowRight size={14} className="text-blue-500" />
                <span className="bg-blue-600 text-white px-3 py-2 rounded-md">More Content</span>
              </div>
            </div>

            {/* PROGRESS TRACKER */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <Zap size={16} /> Progress Tracker
              </h3>
              <div className="relative">
                <div className="absolute top-4 left-0 w-full h-1 bg-slate-200"></div>
                <div className="relative flex justify-between z-10">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-blue-100 border-4 border-white shadow flex items-center justify-center text-blue-600">
                      <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                    </div>
                    <div className="mt-2 text-center">
                      <div className="font-bold text-sm text-slate-800">Explorer</div>
                      <div className="text-xs text-slate-500">0-50 posts<br />No tools</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-slate-100 border-4 border-white shadow flex items-center justify-center text-slate-400">
                    </div>
                    <div className="mt-2 text-center">
                      <div className="font-bold text-sm text-slate-600">Builder</div>
                      <div className="text-xs text-slate-400">100+ posts<br />Lead engine</div>
                    </div>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-slate-100 border-4 border-white shadow flex items-center justify-center text-slate-400">
                    </div>
                    <div className="mt-2 text-center">
                      <div className="font-bold text-sm text-slate-600">Authority</div>
                      <div className="text-xs text-slate-400">Platform & Data<br />Oversubscribed</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;